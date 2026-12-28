---
series: game
title: 보상 뽑기에 두 배 아니면 꽝을 넣었습니다
description: 동전으로 캡슐을 뽑고, 받은 보상을 두 배에 거는 규칙과 확률을 계산했습니다.
order: 3
date: 2026-12-28
period: 2026년 12월
tags: [기획, 확률]
sub:
  - 3D 액션 게임의 보상 설계 기록
cover: /posts/game-03-capsule/cover.webp
coverAlt: 동그란 캡슐 100개 가운데 13개만 진하게 남은 그림
og: /posts/game-03-capsule/og.png
---

<p>몬스터를 잡아 번 동전으로 캡슐을 뽑습니다. 나온 보상은 그대로 받아도 되고, <strong>두 배에 걸어도</strong> 됩니다. 이기면 두 배, 지면 꽝입니다. 최대 8배까지 갈 수 있고, 거기까지 남을 확률은 <strong>12.5%</strong>입니다.</p>
<p>이 글에는 보상을 뽑기로 정한 과정과, 걸수록 어떻게 되는지 계산한 내용을 적었습니다.</p>
<figure><div class="fig"><p class="ft">두 배에 계속 걸었을 때 보상이 남을 확률</p>
<div class="row" style="margin-top:0"><div class="l"><span>그대로 받기, 1배</span><b>100%</b></div><div class="bar"><i class="m" style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>한 번 걸기, 2배</span><b>50%</b></div><div class="bar"><i class="m" style="width:50%"></i></div></div>
<div class="row"><div class="l"><span>두 번 걸기, 4배</span><b>25%</b></div><div class="bar"><i class="m" style="width:25%"></i></div></div>
<div class="row"><div class="l"><span>세 번 걸기, 8배</span><b>12.5%</b></div><div class="bar"><i class="m" style="width:12.5%"></i></div></div>
</div><figcaption>그림 1. 한 번 걸 때마다 반반입니다. 세 번을 모두 이겨야 8배가 됩니다.</figcaption></figure>

<h2 id="card">카드 대신 캡슐을 골랐다</h2>
<p>몬스터를 잡은 수에 따라 보상을 뽑게 하자는 생각에서 시작했습니다. 보상을 카드로 보여 주는 방법도 있지만, 처음부터 캡슐 뽑기를 제안했습니다. 동전을 넣고 돌리면 캡슐이 나오는 방식입니다.</p>
<p>동전은 몬스터를 잡은 수만큼 나오게 했습니다. 많이 잡을수록 더 많이 뽑습니다.</p>
<figure><div class="fig"><p class="ft">동전이 들어오고 나가는 규칙</p>
<div class="stage" style="margin-top:0"><b>벌기<small>전투</small></b><div class="chips"><span>몬스터 하나에 동전 1개</span></div></div>
<div class="stage"><b>쓰기<small>뽑기</small></b><div class="chips"><span>캡슐 돌리기 2개</span><span>다시 뽑기 1개</span></div></div>
<div class="stage"><b>받기<small>보상</small></b><div class="chips"><span>공격력</span><span>공격 속도</span><span>치명타</span><span>망치 크기</span><span>따라다니는 구슬</span></div></div>
</div><figcaption>그림 2. 보상은 모두 10종이고, 그중 다섯 가지를 적었습니다.</figcaption></figure>
<p>다시 뽑기는 처음 돌리는 값의 절반입니다. 10마리를 잡아 동전 10개가 있으면 캡슐을 5번 돌릴 수도 있고, 한 번 돌린 뒤 마음에 드는 것이 나올 때까지 8번 다시 뽑을 수도 있습니다. 여러 개를 가질지, 하나를 고를지 정하게 됩니다.</p>

<h2 id="double">두 배에 걸면 이득일까</h2>
<p>평균만 보면 이득도 손해도 없습니다. 8배를 받을 확률이 8분의 1이라, 곱하면 1배입니다. 4배도, 2배도 마찬가지입니다.</p>
<p>달라지는 것은 결과가 벌어지는 폭입니다. 100명이 같은 보상을 걸었다고 하고 직접 눌러 보면 차이가 보입니다.</p>
<figure><div class="fig sim" id="bet"><p class="ft"><b id="bet-n">100명</b>이 보상을 들고 있습니다</p>
<div class="simd" id="bet-d" style="grid-template-columns:repeat(20,1fr)" role="img" aria-label="점 100개 가운데 보상이 남은 사람만 진하게 표시한 그림"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></div>
<div class="simb"><button type="button" id="bet-go">모두 두 배에 걸기</button><button type="button" id="bet-re">처음부터</button><span id="bet-t">지금 1배입니다</span></div></div>
<figcaption>그림 3. 누를 때마다 남은 사람이 반반 확률로 겁니다. 세 번이면 8배이고, 결과는 매번 다릅니다.</figcaption></figure>
<script>
{
  const dots = [...document.querySelectorAll('#bet-d i')];
  const go = document.getElementById('bet-go');
  let times = 1;
  const draw = () => {
    const left = dots.filter((d) => d.className === 'f').length;
    document.getElementById('bet-n').textContent = left + '명';
    document.getElementById('bet-t').textContent = '지금 ' + times + '배입니다' + (times === 8 ? '. 더 걸 수 없습니다' : '');
    go.disabled = times === 8 || left === 0;
  };
  go.addEventListener('click', () => {
    for (const d of dots) if (d.className === 'f' && Math.random() < 0.5) d.className = '';
    times *= 2;
    draw();
  });
  document.getElementById('bet-re').addEventListener('click', () => {
    for (const d of dots) d.className = 'f';
    times = 1;
    draw();
  });
}
</script>
<p>평균이 같아서 어느 쪽을 골라도 틀린 선택은 아닙니다. 안전하게 받을지, 크게 걸지는 그때 상황에 달려 있습니다.</p>

<h2 id="limit">8배에서 멈추게 했다</h2>
<p>걸 수 있는 횟수는 세 번, 8배까지로 정했습니다. 한 번을 더 허용해 16배까지 가면 남을 확률은 6.25%입니다. 100명이 걸면 여섯 명 정도만 남습니다.</p>
<p>동전은 게임 안에서만 법니다. 뽑기가 들어가지만 돈을 쓰는 곳은 없습니다.</p>

<h2 id="feel">뽑는 장면은 다시 고치고 있다</h2>
<p>규칙은 정했지만 장면은 아직 마음에 들지 않습니다. 시험판을 해 보고 고칠 것을 적었습니다.</p>
<table><thead><tr><th>고칠 것</th><th>이유</th></tr></thead><tbody>
<tr><td>캡슐이 내려오는 장면</td><td>내려올 때의 임팩트가 약합니다.</td></tr>
<tr><td>뽑는 캐릭터</td><td>기계만 있습니다. 옆에서 뽑아 주는 캐릭터가 있어야 합니다.</td></tr>
<tr><td>전체 움직임</td><td>움직임이 부드럽게 이어지지 않습니다.</td></tr></tbody></table>

<p>고친 장면과 시나리오가 정해지면 다음 글에 적겠습니다.</p>

<h3 id="terms">계산 조건</h3>
<div class="note"><ul>
<li>한 번 걸 때 이길 확률은 50%이고, 앞의 결과가 다음 결과에 영향을 주지 않습니다.</li>
<li>평균은 보상이 배수만큼 그대로 커진다고 보고 계산했습니다.</li>
<li>2026년 12월에 정한 값이며, 시험하면서 바뀔 수 있습니다.</li></ul></div>
