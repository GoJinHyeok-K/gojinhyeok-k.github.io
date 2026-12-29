---
series: money
title: 주가 297만 행으로 예측 모델을 만들고 검증했습니다
description: 데이터 오류를 찾아 고치고, 채점 기준을 바꾸고, 실제로 살 수 있는 조건에서 확인한 기록입니다.
order: 3
date: 2026-12-24
period: 2026년 6월 ~ 11월
tags: [Python, XGBoost, 검증]
sub:
  - 개인 프로젝트 stock-ai를 만들고 채점한 기록
  - 그래프는 백테스트로 계산한 연 환산 수익률입니다
cover: /posts/03-stock-ai-retrospective/cover.webp
coverAlt: 모델이 고른 10종목의 적중률 41.4퍼센트와 무작위 25.1퍼센트를 비교한 막대그래프
og: /posts/03-stock-ai-retrospective/og.png
---

<p>주가 297만 행을 모아 219만 행으로 학습하고 55만 행으로 시험한 예측 모델을 만들었습니다. 모델이 고른 10종목 가운데 <strong>41.4%</strong>가 그날 상위 25% 안에 들었습니다. 무작위로 고르면 25.1%입니다.</p>
<p>수익률은 코스피에 못 미쳤습니다. 같은 기간 연 환산으로 57.9% 대 98.4%였습니다. 이 글에는 시스템의 구조와 데이터 오류를 찾아 고친 과정을 적었습니다. 수익률은 모두 과거 데이터로 계산한 백테스트 결과입니다.</p>

<figure><div class="fig"><div class="two">
<div class="card"><h4>만든 결과</h4>
<div class="k"><b>41.4%</b><span>상위 10종목 적중률, 무작위는 25.1%</span></div>
<div class="k"><b>-47.3%에서 -29.5%</b><span>폭락 방어 규칙을 쓴 최대 낙폭, 2015년부터 2025년까지 따로 한 시험</span></div>
<div class="k"><b>9개</b><span>컨테이너로 나눠 연결한 시스템</span></div></div>
<div class="card"><h4>찾아서 고친 문제</h4>
<div class="k"><b>0.669</b><span>날짜 효과로 부풀어 있던 예측 점수</span></div>
<div class="k"><b>+3,238%</b><span>액면병합이 반영되지 않은 주가</span></div>
<div class="k"><b>85일</b><span>지수 데이터에서 빠져 있던 거래일</span></div></div>
</div></div><figcaption>그림 1. 숫자로 본 stock-ai의 결과입니다.</figcaption></figure>

<h2 id="system">무엇으로 만들었나</h2>
<p>데이터를 모으고, 저장하고, 예측하고, 화면으로 보내는 네 단계입니다. 수집과 예측은 Python으로, 웹에서 쓰는 조회 API는 Go로, 로그인과 보안은 Spring으로 나눴습니다.</p>
<figure><div class="fig"><p class="ft">데이터는 위에서 아래로 흐릅니다</p>
<div class="stage" style="margin-top:0"><b>모으기<small>Python</small></b><div class="chips"><span>주가</span><span>재무제표</span><span>공시</span><span>뉴스</span><span>외국인, 기관 매매</span><span>공매도</span><span>환율, 금리</span></div></div>
<div class="stage"><b>저장하기<small>Docker</small></b><div class="chips"><span>PostgreSQL</span><span>TimescaleDB</span><span>pgvector</span><span>Elasticsearch</span><span>Redis</span></div></div>
<div class="stage"><b>예측하기<small>Python</small></b><div class="chips"><span>XGBoost, 피처 40개</span><span>뉴스 감성 분석(GPT)</span><span>유사 패턴 검색</span></div></div>
<div class="stage"><b>보여주기<small>Java, Go, TS</small></b><div class="chips"><span>Spring Cloud Gateway</span><span>JWT 인증</span><span>Go API(Gin, sqlc)</span><span>React 19, Mantine</span></div></div>
</div><figcaption>그림 2. 시스템 구성입니다. 화면은 메뉴와 종목 목록까지 만들었습니다.</figcaption></figure>

<h3 id="split">시험 문제를 미리 보지 않게 했다</h3>
<p>과거로 학습하고 그 뒤의 기간으로 채점했습니다. 날짜를 섞어서 나누면 모델이 미래를 미리 보게 됩니다. 정답이 3거래일 뒤의 수익률이므로, 두 기간 사이도 3거래일을 비웠습니다. 비우지 않으면 학습 마지막 날의 정답에 시험 기간의 주가가 들어갑니다.</p>
<figure><div class="fig"><p class="ft">학습과 시험 사이를 3거래일 비웠습니다</p>
<div class="spl"><div class="a"><b>학습</b><span>2,186,324행</span></div><div class="g"></div><div class="b"><b>시험</b><span>551,018행</span></div></div>
<div class="splx"><span>2021년 1월부터</span><span>비운 기간<br>3거래일</span><span>2025년 7월 31일부터</span></div></div>
<figcaption>그림 3. 적중률 41.4%가 나온 학습 로그의 숫자입니다. 모은 297만 행에서 거래정지 종목과 값이 빈 행을 뺐습니다. 비운 칸은 알아보기 쉽게 넓게 그렸습니다.</figcaption></figure>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(990px,100%)"><img src="/posts/03-stock-ai-retrospective/split.webp" width="990" height="386" alt="VS Code에서 연 pattern.py의 기간 분할 코드"></div><figcaption>그림 4. 기간을 나누는 소스입니다. 232번 줄이 경계에서 3거래일을 뺍니다.</figcaption></figure>

<h2 id="failed">검증하면서 찾은 문제</h2>
<h3 id="auc">예측 점수 0.669를 다시 채점했다</h3>
<p>처음 점수는 0.669였습니다. 0.5가 동전 던지기 수준이니 꽤 좋아 보였습니다. 그런데 같은 날의 종목끼리만 비교해 다시 채점하자 0.527로 떨어졌습니다.</p>
<figure><div class="fig"><p class="ft">날짜 효과를 빼자 실력이 거의 남지 않았습니다</p>
<div class="row"><div class="l"><span>전체를 한꺼번에 채점</span><b>0.669</b></div><div class="bar"><i style="width:84.5%"></i></div></div>
<div class="row"><div class="l"><span>같은 날 종목끼리 채점</span><b>0.527</b></div><div class="bar"><i class="m" style="width:13.5%"></i></div></div>
<div class="ax"><span>0.5 동전 던지기</span><span>0.7</span></div></div>
<figcaption>그림 5. 예측 점수(AUC)입니다. 막대는 0.5에서 시작합니다.</figcaption></figure>
<p>시장 전체가 오른 날에는 어떤 종목을 골라도 대부분 오릅니다. 모델이 맞힌 것은 대부분 <strong>시장이 오르는 날</strong>이었습니다.</p>
<p>그래서 가장 좋은 모델을 고르는 기준부터 바꿨습니다. 전체 점수 대신 날짜별 점수로 고르게 한 커밋입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(1004px,100%)"><img src="/posts/03-stock-ai-retrospective/diffauc.webp" width="1004" height="418" alt="pattern.py의 변경 전후. 전체 AUC 기준이 날짜별 AUC 기준으로 바뀜"></div><figcaption>그림 6. pattern.py의 2026년 8월 4일 커밋입니다. 빨간 줄이 지운 코드, 초록 줄이 새로 넣은 코드입니다.</figcaption></figure>

<h3 id="price">하루에 3,238% 오른 종목이 있었다</h3>
<p>주가 데이터에 하루 만에 33배가 된 종목이 있었습니다. 원인은 액면병합이었습니다. 여러 주를 한 주로 합치면 한 주의 가격은 뛰지만 가진 돈은 그대로입니다. 수집한 가격에는 이 조정이 빠져 있었습니다.</p>
<figure><div class="fig"><p class="ft">가진 돈은 그대로인데 데이터에는 급등으로 남습니다</p>
<div class="two keep"><div class="card"><div class="shares"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><p class="sp"><b>합치기 전</b><br>1,000원짜리 10주<br>합계 10,000원</p></div>
<div class="card"><div class="shares one"><i></i></div><p class="sp"><b>합친 뒤</b><br>10,000원짜리 1주<br>합계 10,000원</p></div></div>
<div class="res"><div><b>0%</b>실제로 번 돈</div><div><b>+900%</b>데이터에 남은 상승률</div></div></div>
<figcaption>그림 7. 10주를 1주로 합칠 때의 계산입니다.</figcaption></figure>
<p>수집기에도 원인이 있었습니다. 최근 데이터가 있는 종목은 건너뛰기 때문에, 나중에 과거 가격이 바뀌어도 다시 받지 않았습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(1090px,100%)"><img src="/posts/03-stock-ai-retrospective/skip.webp" width="1090" height="396" alt="VS Code에서 연 옛 price.py. 이미 수집한 종목을 건너뜀"></div><figcaption>그림 8. 처음 만든 주가 수집기입니다. 117번 줄에서 최근 데이터가 있는 종목을 골라 두고, 뒤에서 건너뜁니다.</figcaption></figure>
<p>학습 데이터에 이런 가짜 급등이 섞여 있었습니다. 수정주가를 주는 출처로 바꿔 전 종목 주가를 처음부터 다시 받았습니다.</p>

<h3 id="missing">빠진 거래일 85일을 찾았다</h3>
<p>수집기는 저장된 마지막 날짜를 보고 그다음 날부터 받았습니다. 중간이 비어 있어도 마지막 날짜만 최신이면 정상으로 판단했습니다. 코스피 지수에서만 85거래일이 비어 있었고, 같은 실수가 수집기 세 곳에서 나왔습니다.</p>
<figure><div class="fig"><p class="ft">마지막 칸만 확인하면 가운데 구멍은 보이지 않습니다</p><div class="days" role="img" aria-label="거래일 250칸 가운데 85칸이 비어 있는 그림"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i class="x"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<div class="key"><span><i></i>저장된 거래일</span><span><i class="x"></i>빠진 거래일 85일</span></div></div>
<figcaption>그림 9. 빈칸의 수는 실제와 같고, 위치는 단순하게 그렸습니다.</figcaption></figure>
<p>코스피 지수를 받는 수집기에는 마지막 날짜를 무시하고 처음부터 다시 받는 길을 만들었습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(1004px,100%)"><img src="/posts/03-stock-ai-retrospective/diffmax.webp" width="1004" height="330" alt="macro.py의 변경 전후. force_start 조건이 추가됨"></div><figcaption>그림 10. macro.py의 2026년 8월 13일 커밋입니다. 빠진 구간을 다시 받도록 고쳤습니다.</figcaption></figure>
<p>지금은 거래일 달력과 하루씩 대조해 빠진 날을 모두 채우는 방식을 기준으로 삼습니다.</p>

<h3 id="more-data">데이터를 더 넣으면 나아질까</h3>
<p>과거 데이터를 늘리면 점수가 오르는지 시험했습니다. 시험 기간은 그대로 두고 학습 시작만 2021년에서 2019년으로 앞당겼습니다. 학습 데이터는 41% 늘었지만 결과는 조금 나빠졌습니다.</p>
<figure><div class="fig"><p class="ft">데이터가 많은 쪽이 더 나쁜 결과를 냈습니다</p>
<div class="two keep"><div class="card"><h4>2021년부터</h4><div class="k"><b>215만 행</b><span>학습 데이터</span></div><div class="k"><b>+1.49%p</b><span>시장 평균보다 더 번 폭</span></div><div class="k"><b>0.5835</b><span>같은 날 점수</span></div></div>
<div class="card"><h4>2019년부터</h4><div class="k"><b>303만 행</b><span>학습 데이터</span></div><div class="k"><b>+1.38%p</b><span>시장 평균보다 더 번 폭</span></div><div class="k"><b>0.5817</b><span>같은 날 점수</span></div></div></div></div>
<figcaption>그림 11. 매일 상위 20종목을 골랐을 때 3거래일 수익률의 평균 차이입니다. 매매 비용은 빼지 않았습니다.</figcaption></figure>
<p>코로나 시기의 시장은 지금과 많이 달랐고, 2019년에는 아직 없는 데이터도 있었습니다. 원인을 하나로 증명하지는 못했지만, 과거를 길게 넣는다고 좋아지지는 않았습니다.</p>
<p>뉴스는 반대로 너무 짧았습니다. 학습은 2021년부터인데 뉴스는 2025년 4월부터 있었습니다. 최종 모델에서 뉴스 피처 세 개의 중요도는 모두 0.00%였습니다. 뉴스가 있는 기간만 따로 학습하자 데이터가 70만 행으로 줄어 같은 날 점수가 0.509까지 떨어졌습니다.</p>

<h3 id="real">실제로 살 수 있는 조건에서는 어땠나</h3>
<p>마지막으로 조건을 현실에 맞췄습니다. 신호가 나온 다음 날 시가에 사고, 세금과 수수료를 빼고, 거래정지 종목은 제외했습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(990px,100%)"><img src="/posts/03-stock-ai-retrospective/cost.webp" width="990" height="401" alt="VS Code에서 연 realistic_check.py의 순수익 계산"></div><figcaption>그림 12. 다시 채점한 코드입니다. 243번 줄에서 살 때와 팔 때의 수수료, 세금, 체결 오차를 모두 뺍니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">대표 구성 네 가지 모두 코스피보다 수익이 낮았습니다</p>
<div class="cmp"><div class="h">구성</div><div class="h">연 환산 수익률</div><div class="h">최대 낙폭</div><div class="n top1">코스피 보유</div><div class="v top1"><i style="width:49.2%"></i>98.4%</div><div class="v top1">-39%</div><div class="n">10일 보유, 전체 종목</div><div class="v"><i style="width:28.9%"></i>57.9%</div><div class="v">-36%</div><div class="n">10일 보유, 거래 많은 종목</div><div class="v"><i style="width:15.2%"></i>30.3%</div><div class="v">-51%</div><div class="n">10일 보유, 하락장에 쉼</div><div class="v"><i style="width:12.7%"></i>25.4%</div><div class="v">-20%</div><div class="n">3일 보유</div><div class="v"><i style="width:1.0%"></i>1.0%</div><div class="v">-54%</div></div></div>
<figcaption>그림 13. 2025년 7월 25일부터 2026년 9월 4일까지 272거래일 백테스트입니다. 종목을 2,325개로 줄여 다시 학습한 모델을 썼고, 이 모델의 상위 10종목 적중률은 41.3%입니다. 최대 낙폭은 고점에서 가장 많이 떨어진 폭입니다.</figcaption></figure>
<p>이 비교는 서버, 인증, API를 만든 뒤에 했습니다. 다음 프로젝트에서는 가장 먼저 하도록 순서를 바꿨습니다.</p>

<h2 id="worked">고친 뒤 나아진 것</h2>
<h3 id="label">정답 기준을 바꾸고 다시 채점했다</h3>
<p>정답의 기준을 "올랐는가"에서 "그날 상위 25% 안에 들었는가"로 바꿨습니다. 시장이 오른 날이든 내린 날이든 정답의 비율이 같아져서 날짜로 점수를 벌 수 없습니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(1030px,100%)"><img src="/posts/03-stock-ai-retrospective/label.webp" width="1030" height="367" alt="VS Code에서 연 pattern.py의 정답 생성 코드"></div><figcaption>그림 14. 정답을 만드는 소스입니다. 203번과 204번 줄이 바꾼 기준이고, LABEL_TOP_PCT는 0.25입니다.</figcaption></figure>
<p style="margin-top:20px">주가를 다시 받고 정답 기준까지 바꾸자 같은 날 점수는 0.527에서 0.583으로 올랐습니다. 두 채점 방식의 차이도 0.142에서 0.002로 줄었습니다. 아래는 그때 남은 실제 학습 기록입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(760px,100%)"><img src="/posts/03-stock-ai-retrospective/train.webp" width="760" height="575" alt="터미널에서 본 학습 로그. 날짜별 AUC 0.5831, 상위 10개 적중률 41.4%"></div><figcaption>그림 15. 학습 로그에서 결과가 나온 부분입니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">10종목을 고르면 4종목이 상위 25% 안에 들었습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>모델이 고른 10종목</span><b>41.4%</b></div><div class="dots a" style="--c:var(--me)"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="p" style="--w:14%"></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="row"><div class="l"><span>무작위로 고른 10종목</span><b>25.1%</b></div><div class="dots b" style="--c:var(--base)"><i class="f"></i><i class="f"></i><i class="p" style="--w:50%"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
<figcaption>그림 16. 종목을 고르는 힘은 생겼습니다. 다만 그림 13처럼 비용까지 넘어 지수를 이길 정도는 아니었습니다.</figcaption></figure>

<h3 id="defense">종목 고르기보다 덜 잃는 쪽이 나았다</h3>
<p>시장이 위험해 보일 때 투자 비중을 줄이는 규칙도 시험했습니다. 살 종목은 그대로 두고 <strong>살 금액</strong>만 줄입니다. 2015년부터 2025년까지의 백테스트에서 낙폭이 줄고 누적 수익도 128%에서 171%로 늘었습니다.</p>
<figure><div class="fig"><p class="ft">가장 크게 떨어진 폭이 3분의 1 넘게 줄었습니다</p>
<div class="fall"><div><i style="height:190px"></i><b>-47.3%</b><span>항상 전액 투자</span></div><div><i class="m" style="height:118px"></i><b>-29.5%</b><span>위험할 때 비중 축소</span></div></div></div>
<figcaption>그림 17. 전 종목 평균에 투자했다고 가정한 최대 낙폭입니다. 비용은 편도 0.2%를 넣었습니다.</figcaption></figure>
<p>한계도 있습니다. 기준값을 과거 데이터를 보고 정했기 때문에 실제보다 좋게 나왔을 수 있습니다.</p>

<h3 id="memory">학습이 DB를 멈추지 않게 했다</h3>
<p>학습과 DB가 메모리 15GB짜리 가상 머신 하나를 같이 썼습니다. 메모리가 바닥나면 리눅스가 프로세스 하나를 골라 강제로 끝내는데, 그것이 학습이 아니라 DB일 수 있습니다. 그래서 학습에 12GB 상한을 걸었습니다. 넘으면 DB보다 학습이 먼저 멈춥니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(990px,100%)"><img src="/posts/03-stock-ai-retrospective/mem.webp" width="990" height="308" alt="VS Code에서 연 pattern.py의 set_mem_limit 함수"></div><figcaption>그림 18. 메모리 상한을 거는 소스입니다. 156번 줄에서 운영체제에 상한을 맡깁니다.</figcaption></figure>
<p>실제로 2014년부터의 주가 567만 행을 학습하려 했을 때 이 상한에 걸려 멈췄습니다.</p>

<h3 id="frame">시스템의 뼈대가 남았다</h3>
<p>Spring Gateway에서 로그인과 권한을 처리하고, Go API가 데이터를 내주고, Python이 수집과 예측을 맡는 구조입니다. 언어마다 잘하는 일을 나눠 맡긴 이 구조는 다음 프로젝트인 <span class="nb">Q-Engine</span>의 설계로 이어졌습니다.</p>

<h2 id="next">다음에는 이렇게 합니다</h2>
<table><thead><tr><th>겪은 문제</th><th>바꾼 기준</th></tr></thead><tbody>
<tr><td>좋은 점수를 믿음</td><td>점수가 좋게 나오면 먼저 의심하고, 같은 날 안에서 다시 채점합니다.</td></tr>
<tr><td>잘못된 주가로 학습</td><td>학습 전에 하루 상승률이 비정상인 행부터 찾습니다.</td></tr>
<tr><td>빠진 날을 모름</td><td>마지막 날짜만 보지 않고 거래일 달력과 하루씩 비교합니다.</td></tr>
<tr><td>지수 비교가 마지막</td><td>화면과 서버보다 지수 비교를 먼저 합니다.</td></tr></tbody></table>
<p style="margin-top:24px">다음 글에서는 이 기준으로 <span class="nb">Q-Engine</span>을 어떻게 설계했는지 적겠습니다.</p>

<h3 id="terms">측정 조건</h3>
<div class="note"><ul>
<li>적중률 41.4%: 2,418종목, 피처 40개. 2021년 1월부터 2025년 7월까지 2,186,324행으로 학습하고, 7월 31일부터 551,018행으로 채점했습니다.</li>
<li>그림 13의 모델: 2,325종목, 피처 40개. 2,149,094행으로 학습하고, 2025년 7월 25일부터 채점했습니다. 적중률은 41.3%입니다.</li>
<li>그림 13: 다음 날 시가 매수, 매도세 0.20%, 수수료 0.015%, 거래대금별 체결 오차를 반영했습니다.</li>
<li>그림 13의 기간은 코스피가 크게 오른 한 구간입니다. 10일 보유 기준으로 겹치지 않는 표본이 약 27개라서 일반적인 결론으로 보기는 어렵습니다.</li>
<li>모든 수익률은 백테스트이며 투자 권유가 아닙니다.</li></ul></div>
