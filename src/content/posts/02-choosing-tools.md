---
series: money
title: 로그인은 Spring, 조회는 Go, 예측은 Python으로 나눴습니다
description: Java 개발자가 서버를 나눈 기준과 인증, 데이터 접근을 만든 방법입니다.
order: 2
date: 2026-12-24
period: 2026년 1월 ~ 8월
tags: [Spring, Go, XGBoost]
sub:
  - 개인 프로젝트 stock-ai의 서버 구조와 툴 선택
cover: /posts/02-choosing-tools/cover.webp
coverAlt: Spring Gateway는 로그인과 보안, Go API는 조회, Python은 수집과 예측을 맡는다고 적은 그림
og: /posts/02-choosing-tools/og.png
---

<p>stock-ai에는 Java, Go, Python, TypeScript가 모두 들어갑니다. Java와 Spring만 쓰던 사람이 혼자 만들기에는 많은 편입니다.</p>
<p>고를 때 바란 것은 세 가지였습니다. 요즘 많이 쓰는 기술일 것, 공부가 될 것, 그리고 <strong>무료일 것</strong>입니다.</p>
<p>끝까지 남은 툴은 대부분 <strong>이미 쓰던 것과 비슷한 툴</strong>이었습니다. 화면 툴은 세 번 바꿨습니다.</p>
<figure><div class="fig"><p class="ft">남은 툴은 쓰던 것과 비슷했습니다</p>
<div class="pair"><div class="h">알고 있던 것</div><div class="h">새로 고른 것</div><div class="h">닮은 점</div>
<div>Oracle</div><div><b>PostgreSQL</b></div><div>SQL 감각을 그대로 사용</div>
<div>MyBatis</div><div><b>sqlc</b></div><div>SQL을 직접 쓰고 코드는 연결만</div>
<div>Spring MVC</div><div><b>Spring Cloud Gateway</b></div><div>같은 Spring, 역할만 입구로 이동</div>
</div></div><figcaption>그림 1. 알던 기술과 고른 기술을 짝지었습니다.</figcaption></figure>

<h2 id="gateway">입구는 익숙한 Spring으로</h2>
<p>모든 요청은 Spring Cloud Gateway를 먼저 지납니다. 로그인과 요청 제한을 여기서 맡고, 뒤에 있는 Go API는 토큰의 서명을 한 번 더 확인하고 데이터를 조회합니다. 보안을 가장 중요하게 봤기 때문에 입구만큼은 Spring을 골랐습니다.</p>
<p>요청 하나가 화면에 보일 종목 정보로 돌아오기까지 다섯 곳을 지납니다.</p>
<figure><div class="fig"><p class="ft">Go API도 토큰의 서명을 확인합니다</p>
<div class="vt">
<div class="on"><b>토큰 확인</b><span>서명과 만료 시간을 확인합니다. 틀리면 401로 돌려보냅니다</span></div>
<div class="on"><b>헤더 정리</b><span>사용자가 보낸 번호와 권한은 버리고 확인한 값을 넣습니다</span></div>
<div class="on"><b>횟수 제한</b><span>1분에 100번까지 받습니다. 로그인 전에는 IP로 셉니다</span></div>
<div><b>Go API</b><span>토큰의 서명을 다시 확인하고, 필요한 데이터만 조회해 돌려줍니다</span></div>
<div><b>PostgreSQL</b><span>주가, 뉴스, 재무제표가 있습니다</span></div>
</div></div><figcaption>그림 2. Gateway가 앞의 세 단계를 맡고, Go API가 토큰을 다시 확인합니다.</figcaption></figure>
<p>Gateway에는 두 가지 방식이 있습니다. 많이 알려진 것은 WebFlux지만 저는 WebMVC와 가상 스레드를 골랐습니다.</p>
<figure><div class="fig"><p class="ft">빠른 방식보다 고칠 수 있는 방식을 골랐습니다</p>
<div class="two"><div class="card"><h4>WebFlux</h4><p class="big">버림</p><p class="sp">오류가 났을 때 호출 순서를 따라가기 어렵습니다. 코드 한 줄이 스레드를 막으면 전체가 멈출 수 있습니다.</p></div>
<div class="card"><h4>WebMVC와 가상 스레드</h4><p class="big">고름</p><p class="sp">평소 쓰던 방식 그대로 코드를 쓰고, 많은 요청을 기다리는 일은 Java 21이 맡습니다.</p></div></div></div>
<figcaption>그림 3. 요청을 넘겨주기만 하는 서버라서 WebFlux의 이점이 크지 않다고 판단했습니다.</figcaption></figure>
<p>가상 스레드를 켜는 방법은 설정 세 줄이 전부입니다.</p>
<div class="term">spring:
  threads:
    virtual:
      enabled: true</div>

<p style="margin-top:28px">입구에서 하는 일 하나를 코드로 보면 이렇습니다. 사용자가 보낸 사용자 번호와 권한 헤더는 지우고, 서버가 확인한 값만 다시 넣습니다. 헤더를 꾸며서 다른 사람인 척하는 것을 막습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(850px,100%)"><img src="/posts/02-choosing-tools/header.webp" width="850" height="498" alt="VS Code에서 연 UserHeaderFilter.java의 getHeaderNames 메서드"></div><figcaption>그림 4. Gateway 소스입니다. 사용자가 꾸며 보낸 헤더는 여기서 지워집니다.</figcaption></figure>
<p>Go API는 이 헤더를 믿고 넘어가지 않습니다. 함께 넘어온 토큰의 서명을 공개키로 직접 확인합니다. Gateway를 거치지 않고 바로 들어온 요청도 토큰이 없으면 401로 돌려보냅니다. 메뉴 조회는 토큰 없이도 되고, 토큰이 있으면 서명을 확인합니다.</p>

<h3 id="token">로그아웃이 되는 토큰을 만들었다</h3>
<p>JWT는 서버가 기억하지 않아도 확인할 수 있어 편합니다. 대신 한번 내주면 만료될 때까지 취소할 수 없습니다. 로그아웃을 눌러도 토큰은 살아 있습니다. 그래서 수명이 다른 토큰 두 개로 나눴습니다.</p>
<figure><div class="fig"><p class="ft">짧은 것은 확인만 하고, 긴 것은 취소할 수 있게</p>
<div class="two"><div class="card"><h4>Access 토큰</h4><p class="big">30분</p><p class="sp">요청마다 함께 보냅니다. 서버에 저장하지 않고 서명만 확인합니다.</p></div>
<div class="card"><h4>Refresh 토큰</h4><p class="big">14일</p><p class="sp">Access 토큰을 새로 받을 때만 씁니다. Redis에 있으므로 지우면 바로 끝납니다. 한 번 쓰면 버리고 새로 줍니다.</p></div></div></div>
<figcaption>그림 5. 권한을 바꾼 경우에도 토큰을 새로 받을 때 DB를 다시 읽어 반영합니다.</figcaption></figure>
<p>Redis에는 토큰 원본 대신 SHA-256으로 줄인 값만 넣습니다. 저장소가 새어 나가도 그 값으로는 로그인할 수 없습니다. 비밀번호에 쓰는 BCrypt까지는 필요 없다고 판단했습니다. 사람이 정한 비밀번호와 달리 32바이트 난수는 추측해서 맞힐 수 없기 때문입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(890px,100%)"><img src="/posts/02-choosing-tools/refresh.webp" width="890" height="435" alt="VS Code에서 연 RefreshTokenStore.java의 issue 메서드"></div><figcaption>그림 6. Refresh 토큰을 만드는 소스입니다. 55번 줄에서 줄인 값을 58번 줄에서 저장합니다.</figcaption></figure>
<p>한계도 있습니다. 로그아웃한 뒤에도 이미 내준 Access 토큰은 최대 30분 동안 쓸 수 있습니다. 이 시간을 줄이면 안전해지지만 토큰을 더 자주 새로 받아야 합니다.</p>

<h2 id="go">Go에서도 SQL은 직접 쓴다</h2>
<p>화면에 데이터를 내주는 API는 Go로 만들었습니다. DB 접근에는 sqlc를 골랐습니다. SQL을 파일에 쓰면 Go 코드를 만들어 주는 도구입니다. MyBatis의 매퍼 XML을 쓰던 방식과 거의 같습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(860px,100%)"><img src="/posts/02-choosing-tools/sql.webp" width="860" height="335" alt="VS Code에서 연 invest_stock.sql의 종목 단건 조회 쿼리"></div><div class="scr" tabindex="0" style="max-width:min(1000px,100%)"><img src="/posts/02-choosing-tools/go.webp" width="1000" height="475" alt="VS Code에서 연 invest_stock.sql.go의 GetStockBySymbolRow 구조체"></div><figcaption>그림 7. 위의 SQL을 쓰면 아래의 Go 코드가 자동으로 생깁니다. stock-ai의 종목 조회 소스입니다.</figcaption></figure>
<p>컬럼 이름을 잘못 쓰면 코드를 만드는 단계에서 알려 줍니다. 실행해 봐야 오타를 알 수 있는 매퍼 XML과 다른 점입니다.</p>

<h2 id="xgboost">빈칸이 많아서 XGBoost</h2>
<p>주식 데이터에는 빈칸이 많습니다. 재무제표가 없는 종목도 있고, 뉴스는 대부분의 종목에 매일 나오지 않습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(760px,100%)"><img src="/posts/02-choosing-tools/miss.webp" width="760" height="341" alt="터미널에서 본 학습 로그. 수급 4.6%, 업종 7.2%, 재무 56.6%의 결측률"></div><figcaption>그림 8. 모델을 학습할 때 남은 로그입니다. 데이터마다 빈칸의 비율(결측률)이 찍혀 있습니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">뉴스는 100행 가운데 94행이 비어 있었습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>뉴스 감성</span><b>94.3%</b></div><div class="bar"><i class="m" style="width:94.3%"></i></div></div>
<div class="row"><div class="l"><span>재무제표</span><b>56.6%</b></div><div class="bar"><i class="m" style="width:56.6%"></i></div></div>
<div class="row"><div class="l"><span>업종 지수</span><b>7.2%</b></div><div class="bar"><i class="m" style="width:7.2%"></i></div></div>
<div class="row"><div class="l"><span>외국인, 기관 매매</span><b>4.6%</b></div><div class="bar"><i class="m" style="width:4.6%"></i></div></div></div>
<figcaption>그림 9. 실제 학습 기록에 남은 항목별 빈칸 비율입니다. 전체는 약 297만 행입니다.</figcaption></figure>
<p>XGBoost는 빈칸을 억지로 채우지 않아도 됩니다. 값이 없을 때 어느 쪽으로 보낼지까지 함께 배웁니다. 가짜 숫자로 채운 데이터를 믿는 것보다 낫다고 봤습니다.</p>

<h2 id="dropped">비교하고 뺀 것들</h2>
<table><thead><tr><th>버린 것</th><th>이유</th></tr></thead><tbody>
<tr><td>shadcn/ui, MUI, PrimeReact</td><td>화면 라이브러리를 세 번 바꾼 뒤 Mantine으로 정했습니다.</td></tr>
<tr><td>비슷한 과거 패턴 검색</td><td>값의 크기를 맞추지 않으면 모든 종목이 거의 똑같다고 나왔습니다.</td></tr>
<tr><td>뉴스로 살 종목 고르기</td><td>뉴스가 좋은 종목도 시장 평균보다 못했습니다.</td></tr>
<tr><td>AI에게 매매 결정 맡기기</td><td>AI는 정보를 뽑는 일까지만 맡기기로 했습니다.</td></tr></tbody></table>
<p style="margin-top:24px">화면은 Mantine으로 메뉴와 종목 목록까지 만들었습니다.</p>

<h2 id="next">다음 프로젝트에서 바꾼 것</h2>
<p><span class="nb">Q-Engine</span>에서는 서버를 세 개로 줄였습니다. 로그인은 Spring, 화면 조회는 Go, 계산은 Python이 맡습니다. Redis는 뺐습니다. 혼자 쓰는 시스템의 로그인 정보는 PostgreSQL에 저장해도 충분하기 때문입니다.</p>
<p>브라우저가 토큰을 들고 있는 방식도 바꿉니다. 브라우저에는 화면의 스크립트가 읽을 수 없는 HttpOnly 쿠키만 두고, 토큰은 서버끼리만 주고받도록 설계했습니다.</p>
<p>다음 글에서는 이 구조 위에 만든 예측 모델과 검증 과정을 적겠습니다.</p>
