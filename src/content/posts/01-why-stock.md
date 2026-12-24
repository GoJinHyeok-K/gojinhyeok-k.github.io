---
title: 성공한 예측만 모으면 될 줄 알았습니다
description: 주식 프로젝트의 첫 아이디어가 AI 220개까지 커졌다가 다시 줄어든 과정입니다.
order: 1
date: 2026-12-24
period: 2025년 12월
tags: [계기, 기획]
sub:
  - 개인 프로젝트 stock-ai를 시작한 기록
cover: /posts/01-why-stock/cover.webp
coverAlt: 점 220개 가운데 운만으로 성공률 70%를 넘은 13개를 밝게 표시한 그림
og: /posts/01-why-stock/og.png
---

<p>2025년 12월, 전자정부프레임워크의 버전 차이를 찾아보고 있었습니다. 그러다 AI가 쓰는 데이터베이스까지 찾아보게 되었고, <strong>AI가 애널리스트처럼 종목을 고르게 하면 어떨까</strong> 하는 생각이 들었습니다.</p>
<figure><div class="fig"><p class="ft">첫 아이디어는 네 단계였습니다</p>
<div class="vt">
<div><b>예상</b><span>AI가 오를 종목을 고른다</span></div>
<div><b>가상 매매</b><span>진짜 돈 없이 사고판다</span></div>
<div class="on"><b>선별</b><span>실패한 것은 버리고 성공한 것만 모은다</span></div>
<div><b>추천</b><span>성공 확률이 70%를 넘으면 나에게 알린다</span></div>
</div></div><figcaption>그림 1. 2025년 12월 10일에 적은 내용을 정리했습니다.</figcaption></figure>
<p>세 번째 단계가 문제였습니다. 실패를 버리고 성공만 모으면 확률은 높아 보입니다. 운이 좋았던 것까지 함께 모이기 때문입니다. 이 사실은 한참 뒤에 알았습니다.</p>

<h2 id="luck">실력이 없어도 70%는 나온다</h2>
<p>왜 문제인지 계산해 봤습니다. 동전을 던져서 아무렇게나 사고파는 AI 220개가 있습니다. 실력은 전혀 없습니다. 각자 20번씩 매매했을 때 성공률이 70% 이상인 AI는 평균 <strong>12.7개</strong>입니다.</p>
<p>첫 계획대로라면 저는 이 열두세 개를 "검증된 AI"로 뽑아 추천을 받았을 것입니다.</p>
<figure><div class="fig sim" id="sim"><p class="ft"><b id="sim-n">13개</b>가 운만으로 70%를 채웠습니다</p>
<div class="simd" id="sim-d" role="img" aria-label="점 220개 가운데 성공률 70% 이상인 AI만 진하게 표시한 그림"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="f"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<div class="simb"><button type="button" data-n="20">20번씩 매매</button><button type="button" data-n="100">100번씩 매매</button><span id="sim-t">진한 점이 성공률 70% 이상인 AI입니다</span></div></div>
<figcaption>그림 2. 버튼을 누르면 실력 없는 AI 220개가 다시 매매합니다. 누를 때마다 결과가 달라집니다.</figcaption></figure>
<p>매매 횟수를 100번으로 늘리면 이런 AI는 거의 사라집니다. 성공률을 보기 전에 <strong>몇 번 해서 나온 숫자인지, 몇 개 중에서 고른 것인지</strong>를 먼저 봐야 했습니다. 이 기준은 <a href="/posts/04-q-engine/">4편</a>의 시험 방법으로 이어집니다.</p>
<script>
{
  const dots = [...document.querySelectorAll('#sim-d i')];
  const run = (n) => {
    let won = 0;
    for (const d of dots) {
      let hit = 0;
      for (let i = 0; i < n; i++) if (Math.random() < 0.5) hit++;
      const ok = hit / n >= 0.7;
      d.className = ok ? 'f' : '';
      if (ok) won++;
    }
    document.getElementById('sim-n').textContent = won + '개';
    document.getElementById('sim-t').textContent = n + '번씩 매매한 결과입니다';
  };
  for (const b of document.querySelectorAll('.simb button')) b.addEventListener('click', () => run(Number(b.dataset.n)));
}
</script>

<h2 id="study">공부도 하고 싶었다</h2>
<p>그때까지 다뤄 본 기술은 Java, Spring Boot, JSP였습니다. 새로 만드는 김에 요즘 많이 쓰는 기술을 배우고 싶었습니다. 그래서 Go와 Python을 함께 넣었습니다.</p>

<h2 id="grow">그림은 점점 커졌다</h2>
<p>AI 220개가 각자 다른 방법으로 종목을 고르고, 성적이 좋은 AI가 살아남는 구조를 생각했습니다. 뉴스를 읽는 AI, 주가의 움직임을 보는 AI, 지금과 비슷한 과거를 찾는 AI가 서로 겨루는 방식입니다.</p>
<figure><div class="fig"><p class="ft">만들 것이 다섯 가지로 늘었습니다</p>
<div class="stage" style="margin-top:0"><b>예측<small>핵심</small></b><div class="chips"><span>AI 220개 경쟁</span></div></div>
<div class="stage"><b>사용자<small>화면</small></b><div class="chips"><span>웹 화면</span><span>AI 시뮬레이터</span><span>데스크톱 프로그램</span><span>카카오 챗봇</span></div></div></div>
<figcaption>그림 3. 여러 사람이 쓰는 종목 추천 서비스까지 한 번에 생각했습니다.</figcaption></figure>

<h2 id="shrink">그리고 다시 줄었다</h2>
<p>만들다 보니 하나씩 줄었습니다.</p>
<table><thead><tr><th>계획</th><th>실제로 된 일</th></tr></thead><tbody>
<tr><td>AI 220개 경쟁</td><td>비슷한 AI 220개는 사실상 10개나 다름없었습니다. 수가 많을수록 운 좋은 AI를 실력으로 착각하기 쉬웠습니다.</td></tr>
<tr><td>뉴스를 읽는 AI</td><td>살 종목을 고르는 데는 도움이 되지 않았습니다.</td></tr>
<tr><td>비슷한 과거 찾기</td><td>만들어 봤지만 최종 설계에서는 뺐습니다.</td></tr>
<tr><td>여러 사람이 쓰는 서비스</td><td>종목 추천을 돈 받고 팔려면 신고나 등록이 필요했습니다. 저 혼자 쓰는 도구로 바꿨습니다.</td></tr>
<tr><td>데스크톱, 챗봇</td><td>완성하지 못했습니다.</td></tr></tbody></table>

<h2 id="year">아이디어부터 1년</h2>
<p>방향은 여러 번 바뀌었지만 기획부터 서버, 데이터, 모델, 화면까지 직접 만들어 봤습니다.</p>
<figure><div class="fig"><p class="ft">1년 동안 만든 것</p><div class="two keep">
<div class="card"><div class="k"><b>125개</b><span>stock-ai 저장소의 커밋</span></div><div class="k"><b>297만 행</b><span>학습에 쓴 주가 데이터</span></div></div>
<div class="card"><div class="k"><b>4개 언어</b><span>Java, Go, Python, TypeScript</span></div><div class="k"><b>9개</b><span>나눠 띄운 컨테이너</span></div></div>
</div></div><figcaption>그림 4. 저장소와 학습 로그에서 센 숫자입니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">지수와 비교한 것은 11월이었습니다</p>
<div class="vt">
<div><b>12월, 1월</b><span>아이디어를 정하고 툴 고르기</span></div>
<div><b>2월, 3월</b><span>프로젝트 시작, 저장소 생성</span></div>
<div><b>4월, 5월</b><span>서버와 DB를 만들고 주가와 뉴스 수집</span></div>
<div><b>6월, 7월</b><span>재무제표와 공시 수집, 예측 모델, 로그인과 API</span></div>
<div><b>8월</b><span>좋아 보이던 예측 점수가 착각임을 발견, 주가 전체를 다시 수집</span></div>
<div><b>9월, 10월</b><span>서버를 꺼 두고 멈춤</span></div>
<div class="on"><b>11월</b><span>실제로 살 수 있는 조건으로 다시 채점, 코스피를 이기지 못함</span></div>
<div><b>12월</b><span>새 프로젝트 <span class="nb">Q-Engine</span> 설계 시작</span></div>
</div></div><figcaption>그림 5. 2025년 12월부터 2026년 12월까지의 기록입니다.</figcaption></figure>
<p>아래는 저장소에 남은 처음 석 달의 커밋입니다. 빈 저장소에서 시작해 주가와 뉴스를 매일 자동으로 수집하기까지입니다.</p>
<figure class="cap"><div class="scr" tabindex="0" style="max-width:min(1030px,100%)"><img src="/posts/01-why-stock/gitlog.webp" width="1030" height="281" alt="터미널에서 git log로 본 첫 커밋 10개"></div><figcaption>그림 6. stock-ai의 첫 커밋 10개입니다.</figcaption></figure>
<p>오를 종목을 추천하는 프로그램이라면 "지수를 이길 수 있나"부터 확인해야 했습니다. 저는 아이디어가 나온 지 열한 달이 지나서야 확인했습니다.</p>
<p>대신 배우고 싶던 기술은 직접 고르고 버려 봤습니다. 다음 글에서는 그 이야기를 적겠습니다.</p>
