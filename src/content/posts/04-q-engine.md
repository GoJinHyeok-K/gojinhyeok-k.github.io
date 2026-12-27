---
title: 156번 시험에서 통과한 규칙은 3개였습니다
description: stock-ai에서 틀린 경험을 그대로 규칙으로 바꾼 새 프로젝트, Q-Engine의 설계 기록입니다.
order: 4
date: 2026-12-24
period: 2026년 12월
tags: [설계, 백테스트]
sub:
  - 새 프로젝트 Q-Engine 설계 기록
cover: /posts/04-q-engine/cover.webp
coverAlt: 156번 시험 가운데 통과한 3개만 밝게 표시한 그림
og: /posts/04-q-engine/og.png
---

<p>stock-ai는 다 만든 뒤에 채점했습니다. <span class="nb">Q-Engine</span>에서는 <strong>코드를 만들기 전에 규칙부터 채점했습니다.</strong></p>
<p>투자 규칙과 조건을 바꿔 가며 156번 시험했고, 과거 데이터 검증을 통과한 규칙은 3개였습니다. 몇 번 시험했는지도 함께 적었습니다. 많이 시험할수록 우연히 좋아 보이는 결과가 나오기 때문입니다.</p>

<h2 id="rules">겪은 문제를 규칙으로 바꿨다</h2>
<figure><div class="fig"><p class="ft"><span class="nb">Q-Engine</span>의 규칙은 stock-ai의 실패에서 나왔습니다</p>
<div class="pair two2"><div class="h">stock-ai에서 겪은 일</div><div class="h"><span class="nb">Q-Engine</span>의 규칙</div>
<div>지수와의 비교를 마지막에 함</div><div><b>지수를 처음부터 같은 화면에 놓습니다</b></div>
<div>살 수 없는 가격으로 계산함</div><div><b>다음 날 시가로 사고 비용을 뺍니다</b></div>
<div>빠진 날과 틀린 주가를 모름</div><div><b>데이터가 언제부터 쓸 수 있었는지 저장합니다</b></div>
<div>서버를 두 달 꺼 두어 기록이 끊김</div><div><b>실전은 늘 켜 두는 전용 기기에서 돌립니다</b></div>
</div></div><figcaption>그림 1. 실패마다 규칙을 하나씩 붙였습니다.</figcaption></figure>

<h2 id="count">156번이면 우연도 통과한다</h2>
<p>시험 횟수를 세는 이유가 있습니다. 아무 효과가 없는 규칙도 스무 번에 한 번은 통과하는 기준이라고 해 보겠습니다. 156번 시험하면 약 8개가 우연만으로 통과합니다. <a href="/posts/01-why-stock/">1편</a>에서 실력 없는 AI가 70%를 넘었던 것과 같은 문제입니다.</p>
<figure><div class="fig"><p class="ft">효과가 없어도 약 8개는 좋아 보입니다</p>
<div class="simd" style="grid-template-columns:repeat(26,1fr)"><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<figcaption>그림 2. 우연히 통과할 확률을 5%로 놓은 계산입니다. 156에 0.05를 곱하면 7.8입니다.</figcaption></figure>
<p>그래서 세 가지를 지켰습니다.</p>
<table><thead><tr><th>지킨 것</th><th>이유</th></tr></thead><tbody>
<tr><td>규칙을 만든 기간과 확인한 기간을 나눔</td><td>2014년부터 2019년까지로 만들고, 2020년 이후로 확인했습니다. 확인할 기간을 보고 규칙을 고치면 답을 보고 시험을 치는 것과 같습니다.</td></tr>
<tr><td>실패한 시험도 셈</td><td>통과한 3개만 적으면 우연인지 알 수 없어서, 몇 번 시험해서 나온 3개인지 함께 적습니다.</td></tr>
<tr><td>사라진 회사도 포함</td><td>지금 남아 있는 회사로만 시험하면 망한 회사가 빠져 성적이 좋아집니다.</td></tr></tbody></table>

<h2 id="known">그날 알 수 있던 것만 쓴다</h2>
<p>과거로 시험할 때 가장 흔한 실수는 미래를 미리 보는 것입니다. 9월 30일에 끝난 분기의 실적은 9월 30일에 알 수 없습니다. 공시가 나와야 알 수 있습니다.</p>
<figure><div class="fig"><p class="ft">실적은 11월이 되어야 판단에 쓸 수 있습니다</p>
<div class="tl"><div><i></i><b>9월 30일</b><span>분기가 끝남</span></div><div><i></i><b>11월 14일</b><span>공시가 나옴</span></div><div class="on"><i></i><b>11월 15일</b><span>판단에 사용</span></div></div>
</div><figcaption>그림 3. 3분기 실적이 분기 종료 45일 뒤에 공시되는 경우입니다.</figcaption></figure>
<p>그래서 데이터마다 시각을 나눠 저장하도록 설계했습니다. 일이 생긴 때, 공개된 때, 쓸 수 있게 된 때, 수집한 때, 적용한 때입니다. 시험할 때는 쓸 수 있게 된 때가 지난 데이터만 꺼냅니다.</p>

<p>체결도 같은 원칙입니다. 종가를 보고 골랐다면 살 수 있는 것은 다음 날부터입니다. 상한가로 시작해 살 수 없는 종목은 빼고, 수수료와 세금도 매번 뺍니다.</p>

<h2 id="replay">과거 재생과 실시간은 같은 코드로</h2>
<p>과거를 하루씩 다시 돌리는 코드와 실시간으로 가상 매매하는 코드를 하나로 설계했습니다. 두 코드가 다르면 과거 성적이 좋아도 믿을 수 없습니다.</p>
<figure><img class="shot" src="/posts/04-q-engine/replay.webp" width="1800" height="1094" alt="과거 재생 화면. 규칙 일곱 개와 KODEX200의 수익률 곡선"><figcaption>그림 4. 과거 재생 화면 설계안입니다. 곡선과 숫자는 2020년 1월부터 2026년 12월까지의 백테스트 결과입니다. 규칙 이름은 알파벳으로 바꿨습니다.</figcaption></figure>

<h2 id="result">통과한 규칙도 지수보다 많이 벌지는 못했다</h2>
<p>통과한 세 규칙을 섞은 계좌의 연 수익률은 17.7%였습니다. 같은 기간 KODEX200은 19.0%였습니다. 대신 가장 크게 떨어진 폭이 작았습니다.</p>
<figure><div class="fig"><p class="ft">수익은 조금 낮고 낙폭은 더 작았습니다</p>
<div class="two"><div class="card"><h4>연 수익률</h4>
<div class="row" style="margin-top:0"><div class="l"><span>세 규칙 혼합</span><b>17.7%</b></div><div class="bar"><i class="m" style="width:88.5%"></i></div></div>
<div class="row"><div class="l"><span>KODEX200</span><b>19.0%</b></div><div class="bar"><i style="width:95%"></i></div></div></div>
<div class="card"><h4>최대 낙폭</h4>
<div class="row" style="margin-top:0"><div class="l"><span>세 규칙 혼합</span><b>-36.8%</b></div><div class="bar"><i class="m" style="width:61.3%"></i></div></div>
<div class="row"><div class="l"><span>KODEX200</span><b>-50.2%</b></div><div class="bar"><i style="width:83.7%"></i></div></div></div></div></div>
<figcaption>그림 5. 2020년 1월 2일부터 2026년 12월 11일까지의 백테스트입니다. 매매 비용과 상장폐지 종목을 포함했습니다.</figcaption></figure>
<p>stock-ai였다면 이 결과를 다 만든 뒤에 알았을 것입니다. 이번에는 엔진을 만들기 전에 알았고, 그 뒤로도 이 성적을 넘을 방법을 같은 방식으로 계속 시험하고 있습니다. 횟수도 이어서 세고 있으며, 2026년 12월 24일까지 632번입니다.</p>

<h2 id="servers">서버 셋이 할 일과 하지 않을 일</h2>
<p>stock-ai에서 쓰던 구조를 줄여 서버 세 개로 설계했습니다. 할 일보다 <strong>하지 않을 일</strong>을 먼저 정했습니다. 돈을 다루는 코드는 한 곳에만 있어야 하기 때문입니다.</p>
<figure><div class="fig"><p class="ft">계좌 기록은 Python만 쓸 수 있습니다</p>
<div class="pair"><div class="h">서버</div><div class="h">하는 일</div><div class="h">하지 않는 일</div>
<div><b>Spring Gateway</b></div><div>로그인, 요청 제한, 접속 기록</div><div>업무 로직</div>
<div><b>Go</b></div><div>화면 조회, 화면 설정</div><div>계좌 기록 쓰기, 주문</div>
<div><b>Python 엔진</b></div><div>계좌, 체결, 재생, 수집</div><div>외부에 포트 열기</div>
</div></div><figcaption>그림 6. DB 계정도 서버마다 나눠서, 실수로 써도 DB가 막게 할 계획입니다.</figcaption></figure>
<p>화면에서 버튼을 눌러도 Go는 Python을 직접 부르지 않습니다. DB의 작업 지시 테이블에 한 줄을 남기고, Python이 그 줄을 가져가 처리합니다. 배치 프로그램이 요청 테이블을 읽어 처리하던 방식과 같습니다. Python이 잠깐 꺼져 있어도 지시가 사라지지 않고, 같은 지시가 두 번 실행되는 것도 테이블에서 막을 수 있습니다.</p>

<h2 id="accident">사고가 났을 때의 행동을 먼저 정했다</h2>
<p>자동 매매에서 가장 조심할 것은 잘못 나간 주문입니다. 코드를 쓰기 전에 상황별로 할 행동을 적었습니다.</p>
<table><thead><tr><th>상황</th><th>정한 행동</th></tr></thead><tbody>
<tr><td>주문을 보냈는데 응답이 없음</td><td>다시 보내지 않습니다. 체결됐는지부터 조회합니다. 다시 보내면 두 번 살 수 있습니다.</td></tr>
<tr><td>급하게 멈춰야 함</td><td>정지는 DB 값 하나로 두고 주문 직전마다 확인합니다. 밀린 작업을 기다리지 않습니다.</td></tr>
<tr><td>모델을 새로 바꿈</td><td>예전 예측과 판단 기록은 고치지 않습니다. 어떤 버전이 낸 결과인지 함께 남깁니다.</td></tr>
<tr><td>AI가 그럴듯한 이유를 댐</td><td>AI는 점수와 이유만 냅니다. 주문 권한은 없고, 숫자는 엔진이 원본과 대조합니다.</td></tr>
<tr><td>엔진이 조용히 꺼짐</td><td>신호가 끊기면 바깥에서 알려 주는 감시를 둡니다.</td></tr></tbody></table>
<p style="margin-top:24px">여기까지는 설계로 정한 기준이고, 코드로 지켜지는지는 만들면서 확인할 예정입니다.</p>

<h2 id="stages">바로 돈을 넣지 않는다</h2>
<p>규칙은 여섯 단계를 차례로 지나야 합니다. 앞 단계의 조건을 채우지 못하면 다음 칸으로 갈 수 없습니다. 실제 돈은 다섯 번째 단계부터 들어갑니다.</p>
<figure><img class="shot" src="/posts/04-q-engine/flow.webp" width="1800" height="632" alt="연결, 과거 재생, 가상 모의, 실전 심사, 소액 실전, 본 실전 여섯 칸으로 나뉜 단계 흐름 화면"><figcaption>그림 7. 단계 흐름 화면 설계안입니다. 뒤의 세 칸은 아직 비어 있습니다.</figcaption></figure>

<h2 id="now">지금 어디까지 왔나</h2>
<div class="stage"><b>끝난 것</b><div class="chips"><span>규칙 검증</span><span>서버 구조 설계</span><span>화면 설계</span><span>개발 환경</span></div></div>
<div class="stage"><b>시작하는 것</b><div class="chips"><span>공통 엔진 코드</span><span>데이터 수집</span></div></div>
<div class="stage"><b>그다음</b><div class="chips"><span>실시간 가상 매매</span><span>알림</span><span>웹 화면</span></div></div>
<p style="margin-top:24px">다음 글에서는 AI에게 실적 발표를 읽히고 채점한 시험을 적겠습니다.</p>

<h3 id="terms">측정 조건</h3>
<div class="note"><ul>
<li>매달 한 번 교체하고, 고른 다음 거래일 시가에 산 것으로 계산했습니다.</li>
<li>세 규칙을 3분의 1씩 섞었으며, 비중을 매일 맞추는 비용은 빠져 있습니다.</li>
<li>KODEX200에는 분배금을 연 1.44%로 어림해 더했습니다.</li>
<li>156번 시험해서 고른 결과라 우연이 섞였을 수 있습니다. 모든 수익률은 백테스트이며 투자 권유가 아닙니다.</li></ul></div>
