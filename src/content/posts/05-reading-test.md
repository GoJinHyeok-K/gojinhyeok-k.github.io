---
title: 57.6%를 맞힌 AI도 단순한 방법을 확실히 이기지 못했습니다
description: AI에게 미국 실적 발표 720개를 읽히고 한 달 뒤 주가로 채점한 기록입니다.
order: 5
date: 2026-12-28
period: 2026년 12월
tags: [AI, 백테스트]
sub:
  - 실적 발표 720개를 읽힌 시험 기록
cover: /posts/05-reading-test/cover.webp
coverAlt: AI만 맞힌 96건과 단순한 방법만 맞힌 85건을 점으로 나란히 그린 그림
og: /posts/05-reading-test/og.png
---

<p>AI에게 미국 회사의 실적 발표 720개를 읽혔습니다. AI가 판단을 내린 것은 498개였고, 그중 287개를 맞혔습니다. 57.6%입니다.</p>
<p>시험 전에 적어 둔 합격선 55%는 넘었습니다. 그런데 글을 한 줄도 읽지 않고 거래가 많은 회사만 고르는 방법도 55.4%를 맞혔습니다. 이 글에는 그 차이를 믿어도 되는지 확인한 과정을 적었습니다.</p>
<figure><div class="fig"><p class="ft">글을 읽지 않는 방법도 55% 안팎을 맞혔습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>AI가 글을 읽고 고르기</span><b>58.1%</b></div><div class="bar"><i class="m" style="width:58.1%"></i></div></div>
<div class="row"><div class="l"><span>거래대금이 큰 회사 고르기</span><b>55.4%</b></div><div class="bar"><i style="width:55.4%"></i></div></div>
<div class="row"><div class="l"><span>지난 60일 동안 오른 회사 고르기</span><b>54.9%</b></div><div class="bar"><i style="width:54.9%"></i></div></div>
<div class="row"><div class="l"><span>발표 직후 이틀 동안 오른 회사 고르기</span><b>48.8%</b></div><div class="bar"><i style="width:48.8%"></i></div></div>
</div><figcaption>그림 1. 네 방법을 같은 406개에 써서 맞힌 비율입니다. 두 번째 시험에서 AI가 판단을 내린 406개만 비교해, 전체 498개의 57.6%와 숫자가 다릅니다.</figcaption></figure>

<h2 id="fair">AI가 결과를 모르는 글만 골랐다</h2>
<p>AI에게 지나간 주가를 맞히게 하면 문제가 하나 생깁니다. 학습할 때 이미 결과를 봤을 수 있습니다. 2024년 실적 발표를 읽히고 잘 맞혔다고 해도, 글을 보고 판단한 것인지 그때 주가를 기억한 것인지 구분할 수 없습니다.</p>
<p>그래서 AI가 배운 시점보다 뒤에 나온 글만 썼습니다. 사용한 Claude는 2026년 10월까지의 자료를 배운 모델이고, 읽힌 글은 11월 2일부터 18일 사이에 나온 실적 발표입니다.</p>
<figure><div class="fig"><p class="ft">AI가 배운 뒤에 나온 글로만 시험했습니다</p>
<div class="tl"><div><i></i><b>10월</b><span>AI가 배운 자료의 끝</span></div><div><i></i><b>11월 2일~18일</b><span>실적 발표 720개</span></div><div class="on"><i></i><b>12월 24일</b><span>읽고, 저장하고, 채점</span></div></div>
</div><figcaption>그림 2. 모두 2026년입니다. 채점할 때는 발표마다 20거래일 뒤 주가까지 나와 있었습니다.</figcaption></figure>
<p>AI에게는 발표 글에서 숫자와 전망 문장만 뽑아 주고 주가는 보여주지 않았습니다. AI는 글마다 -2점부터 +2점까지 점수를 매겼습니다. 20거래일 뒤 수익률이 함께 읽은 회사들의 가운데보다 높을 것 같으면 플러스, 낮을 것 같으면 마이너스, 모르겠으면 0점입니다. 0점은 판단하지 않은 것으로 보고 뺐습니다.</p>

<h2 id="before">읽기 전에 합격선을 적었다</h2>
<p>먼저 120개를 읽히고, 이어서 남은 600개를 읽혔습니다. 600개를 읽히기 전에는 채점 방법과 합격선을 파일에 적었습니다. 결과를 본 뒤에 기준을 정하면 통과하는 쪽으로 맞추게 되기 때문입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(938px,100%)"><img src="/posts/05-reading-test/prereg.webp" width="938" height="176" alt="시험 기준 파일 화면. 합격은 첫 시험과 합친 적중률 55% 초과라고 적혀 있음"></div><figcaption>그림 3. 읽기 전에 적은 기준입니다. T6은 먼저 읽은 120개, T7은 남은 600개입니다. 17줄이 합격선이고, 18줄에는 미리 알고 있던 약점을 적었습니다.</figcaption></figure>

<h2 id="mistake">첫 채점은 틀린 파일로 했다</h2>
<p>120개를 채점한 첫 결과는 92개 중 53개, 57.6%였습니다. 그런데 AI가 처음에 매긴 점수와 채점에 쓴 파일을 대조해 보니 서로 달랐습니다. AI가 점수를 채점 파일로 옮기면서 120개 중 24개를 다르게 적은 것입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(890px,100%)"><img src="/posts/05-reading-test/moved.webp" width="890" height="308" alt="터미널에서 두 점수가 다른 줄을 센 화면. 결과는 24"></div><figcaption>그림 4. 처음 점수와 채점 때 점수가 다른 줄을 센 결과입니다. 맨 앞이 개수입니다. 예를 들어 "5 0,-1"은 0점이 -1점으로 바뀐 것이 5개라는 뜻입니다.</figcaption></figure>
<p>처음 점수로 다시 채점하니 92개 중 51개, 55.4%였습니다. 잘못 옮긴 점수가 결과를 2.2%p 좋게 만들었습니다. 이미 57.6%라고 정리해 둔 기록을 고치고, 두 점수를 한 파일에 나란히 남겼습니다.</p>
<p>남은 600개는 30개씩 묶어서 읽힐 때마다 바로 저장하고 대조했습니다. 그래도 두 묶음에서 3개와 4개가 다르게 옮겨졌고, 이번에는 주가를 보기 전에 찾아서 고쳤습니다. 숫자를 옮겨 적는 일은 AI에게 맡기더라도 프로그램으로 대조해야 합니다.</p>

<h2 id="result">합격선은 넘었다</h2>
<p>600개 가운데 AI가 판단을 내린 것은 406개였고 236개를 맞혔습니다. 먼저 읽은 것과 합치면 498개 중 287개입니다. 동전을 던져서 정했다면 498개에서는 대부분 45.6%와 54.4% 사이에 들어옵니다. 57.6%는 그 밖에 있습니다.</p>
<figure><div class="fig"><p class="ft">개수가 늘자 우연으로 나올 수 있는 범위가 좁아졌습니다</p>
<div class="rg"><div><span>먼저 읽은 92개</span><div class="t"><i style="left:16.0%;width:68.0%"></i><b style="left:68.0%"><u>55.4%</u></b></div></div><div><span>합친 498개</span><div class="t"><i style="left:35.3%;width:29.3%"></i><b class=m style="left:75.3%"><u>57.6%</u></b></div></div><div class="x"><span></span><div><em style="left:16.7%">40%</em><em style="left:50.0%">50%</em><em style="left:83.3%">60%</em></div></div></div>
</div><figcaption>그림 5. 회색 띠는 동전을 던져 정했을 때 95%가 들어오는 범위이고, 점은 AI가 맞힌 비율입니다.</figcaption></figure>

<h2 id="simple">단순한 방법과 한 건씩 비교했다</h2>
<p>동전보다 낫다는 것만으로는 부족합니다. 거래대금이 큰 회사를 고르는 방법은 만드는 데 몇 줄이면 되고 비용도 들지 않습니다. AI에게 글을 읽힐 이유가 있으려면 이 방법보다 나아야 합니다.</p>
<p>같은 406개에서 AI는 236개, 단순한 방법은 225개를 맞혔습니다. 11개 차이입니다. 둘 다 맞혔거나 둘 다 틀린 225개를 빼면 한쪽만 맞힌 것은 181개가 남습니다. AI만 맞힌 것이 96개, 단순한 방법만 맞힌 것이 85개입니다.</p>
<figure><div class="fig"><p class="ft">한쪽만 맞힌 181개는 96 대 85로 갈렸습니다</p>
<div class="simd pr"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i class="g"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<div class="key"><span><i></i>AI만 맞힘 96</span><span><i class="g"></i>단순한 방법만 맞힘 85</span><span><i class="t"></i>결과가 같음 225</span></div>
</div><figcaption>그림 6. 점 하나가 실적 발표 하나입니다. 단순한 방법은 거래대금이 가운데보다 큰 회사가 더 오른다고 보는 것입니다.</figcaption></figure>
<p>실력이 똑같은 둘을 비교해도 이 정도로 벌어질 확률이 약 23%입니다. 동전을 181번 던져 앞면이 96번 이상 나올 확률과 같습니다. 그래서 AI가 단순한 방법보다 낫다고 말할 수 없습니다.</p>
<p>더 못하다는 뜻도 아닙니다. 지금과 같은 비율로 차이가 이어진다면, 판단이 약 2,300개는 쌓여야 우연으로 보기 어려워집니다. 이번에 비교한 것은 406개입니다.</p>

<h2 id="korea">국내 공시에서는 합격선에 못 미쳤다</h2>
<p>같은 날 국내 회사의 잠정실적 공시 228개도 읽혔습니다. 186개를 판단해 79개를 맞혔습니다. 42.5%로 탈락입니다.</p>
<figure><div class="fig"><p class="ft">미국에서 맞힌 비율이 국내에서는 나오지 않았습니다</p>
<div class="rg"><div><span>미국 498개</span><div class="t"><i style="left:35.3%;width:29.3%"></i><b class=m style="left:75.3%"><u>57.6%</u></b></div></div><div><span>국내 186개</span><div class="t"><i style="left:26.0%;width:48.0%"></i><b style="left:25.0%"><u>42.5%</u></b></div></div><div class="x"><span></span><div><em style="left:16.7%">40%</em><em style="left:50.0%">50%</em><em style="left:83.3%">60%</em></div></div></div>
</div><figcaption>그림 7. 회색 띠는 우연으로 나올 수 있는 범위입니다. 국내는 띠의 왼쪽 끝을 조금 벗어났습니다.</figcaption></figure>
<p>두 시험은 읽은 재료가 다릅니다. 미국은 경영진이 실적을 설명한 통화 내용까지 있었고, 국내 공시는 거의 숫자뿐이었습니다. 재료 때문인지 시장 때문인지는 이 시험만으로 알 수 없습니다. 두 결과를 평균 내지 않고 따로 적어 두었습니다.</p>

<h2 id="next">다음에는 발표가 나온 날 점수를 남긴다</h2>
<p>이번 시험은 2026년 11월 한 철의 결과이고, 그 기간에는 미국 지수가 내렸습니다. 오르는 시장에서도 같을지는 모릅니다. 합격선은 넘었지만 이 AI의 상태는 "시험 중"으로 적었습니다.</p>
<p>이 시험을 마치고 다음 내용을 바꿨습니다.</p>
<table><thead><tr><th>바꾼 것</th><th>내용</th></tr></thead><tbody>
<tr><td>점수 저장</td><td>읽은 즉시 저장하고 프로그램으로 대조합니다. 하나라도 다르면 채점하지 않습니다.</td></tr>
<tr><td>비교 대상</td><td>맞힌 비율을 적을 때는 같은 표본에서 단순한 방법과 한 건씩 비교한 결과를 함께 적습니다.</td></tr>
<tr><td>다음 확인</td><td>2027년 1월 중순부터 나오는 실적 발표는 나온 날 점수를 남길 계획입니다. 준비가 늦으면 4월 발표부터 시작합니다.</td></tr></tbody></table>

<h3 id="terms">측정 조건</h3>
<div class="note"><ul>
<li>미국은 주가 5달러 이상, 하루 거래대금 2천만 달러 이상인 회사의 실적 발표입니다. 발표 다음 거래일 종가부터 20거래일 동안의 수익률이 같은 묶음의 가운데보다 높은지로 채점했습니다.</li>
<li>국내는 같은 주에 공시한 회사들의 가운데와 비교했고, 12월 24일 낮 시세까지로 계산했습니다. 12월 4일까지로 자르면 187개 중 94개, 50.3%입니다.</li>
<li>우연 범위는 95% 기준이며 발표끼리 서로 영향이 없다고 보고 계산했습니다. 실제로는 같은 업종이 함께 움직여서 범위가 이보다 넓습니다.</li>
<li>사실상 같은 회사의 주식이 몇 개 섞여 있습니다.</li>
<li>맞힌 비율은 수익률이 아닙니다. 과거 자료로 한 시험이며 투자 권유가 아닙니다.</li></ul></div>
