---
series: game
title: 보상 뽑기에 두 배 아니면 꽝을 넣었습니다
description: 레벨이 오를 때마다 캡슐을 뽑고, 받은 보상을 두 배에 거는 규칙과 확률을 정한 기록입니다.
order: 3
date: 2026-12-28
period: 2026년 12월
tags: [바이브 코딩, 확률]
sub:
  - 3D 액션 게임의 보상 설계 기록
shot: /posts/game-03-capsule/smash.webp
cover: /posts/game-03-capsule/cover.webp
coverAlt: 동그란 캡슐 100개 가운데 13개만 진하게 남은 그림
og: /posts/game-03-capsule/og.png
---

<p>몬스터를 잡아 레벨이 오르면 캡슐을 하나 뽑습니다. 나온 보상은 그대로 받아도 되고, <strong>두 배에 걸어도</strong> 됩니다. 이기면 두 배, 지면 꽝입니다. 최대 8배까지 갈 수 있고, 거기까지 남을 확률은 <strong>12.5%</strong>입니다.</p>
<p>코드는 AI 클로드가 쓰고, 저는 규칙을 제안하고 직접 해 보며 고칠 곳을 짚었습니다. 게임은 아직 설계 단계입니다. 이 글에는 보상을 뽑기로 정한 과정과, 걸수록 어떻게 되는지 계산한 내용, 해 보고 고치게 한 내용을 적었습니다.</p>
<figure><div class="fig"><p class="ft">두 배에 계속 걸었을 때 보상이 남을 확률</p>
<div class="row" style="margin-top:0"><div class="l"><span>그대로 받기, 1배</span><b>100%</b></div><div class="bar"><i class="m" style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>한 번 걸기, 2배</span><b>50%</b></div><div class="bar"><i class="m" style="width:50%"></i></div></div>
<div class="row"><div class="l"><span>두 번 걸기, 4배</span><b>25%</b></div><div class="bar"><i class="m" style="width:25%"></i></div></div>
<div class="row"><div class="l"><span>세 번 걸기, 8배</span><b>12.5%</b></div><div class="bar"><i class="m" style="width:12.5%"></i></div></div>
</div><figcaption>그림 1. 한 번 걸 때마다 반반입니다. 세 번을 모두 이겨야 8배가 됩니다.</figcaption></figure>

<h2 id="vibe">규칙을 제안하고 두 번 짚었다</h2>
<p>뽑기와 두 배 규칙은 제가 제안했고, AI가 만든 시험판을 해 보며 고칠 곳을 짚었습니다.</p>
<figure><div class="fig"><p class="ft">끊기는 화면과 부족한 선택지를 짚었습니다</p>
<div class="pair"><div class="h">제가 지시하거나 짚은 것</div><div class="h">찾은 원인</div><div class="h">고친 결과</div>
<div>카드 대신 캡슐 뽑기, 두 배 아니면 꽝을 제안</div><div>새로 넣은 규칙</div><div><b>보상을 받거나, 다시 뽑거나, 두 배에 거는 방식이 됨</b></div>
<div>화면이 많이 끊기고 뽑는 장면이 약하다</div><div>성능을 재지 않았고 좋은 그래픽카드에서만 시험함</div><div><b>한 장면을 그리는 시간이 약 26ms에서 약 3.5ms로 줄고, 장면을 새로 만듦</b></div>
<div>뽑기에 고를 것이 없다. 셋쯤 보여 주자</div><div>받거나 다시 뽑는 것뿐이었음</div><div><b>캡슐 셋 가운데 하나를 고르게 함</b></div>
</div></div><figcaption>그림 2. 제가 짚은 것은 뜻만 옮겨 적었습니다. 원인을 찾고 코드를 고친 것은 AI입니다.</figcaption></figure>

<h2 id="card">카드 대신 캡슐을 골랐다</h2>
<p>몬스터를 잡은 수에 따라 보상을 뽑게 하자는 생각에서 시작했습니다. 보상을 카드로 보여 주는 방법도 있지만, 처음부터 캡슐 뽑기를 제안했습니다. 동전을 넣고 돌리면 캡슐이 나오는 방식입니다.</p>
<figure><img class="shot" src="/posts/game-03-capsule/machine.webp" width="1600" height="900" alt="빨간 캡슐 뽑기 기계와 받기, 다시 뽑기, 두 배 아니면 꽝 선택지가 나온 화면"><figcaption>그림 3. 첫 캡슐 뽑기 시험판입니다. 나온 보상을 받을지, 다시 뽑을지, 두 배에 걸지 고릅니다.</figcaption></figure>

<h2 id="level">동전에서 레벨로 바꿨다</h2>
<p>처음에는 몬스터 하나를 잡을 때마다 동전이 하나씩 나오고, 동전 2개로 캡슐을 돌렸습니다. 해 보니 아이템이 너무 잘 떨어졌습니다. 동전이 나오는 확률을 낮추고, 캡슐은 레벨이 오를 때마다 한 번 뽑게 바꿨습니다.</p>
<figure><div class="fig"><p class="ft">뽑을 기회가 동전에서 레벨로 옮겨 갔습니다</p>
<div class="pair two2"><div class="h">처음 설계</div><div class="h">바꾼 설계</div>
<div>몬스터 하나에 동전 1개</div><div><b>동전은 25% 확률로 나온다</b></div>
<div>동전 2개로 캡슐을 돌린다</div><div><b>레벨이 오르면 한 번 뽑는다</b></div>
<div>다시 뽑기도 동전을 쓴다</div><div><b>동전은 다시 뽑기에만 쓴다</b></div>
</div></div><figcaption>그림 4. 위의 화면은 바꾸기 전 규칙으로 돌아가던 때입니다.</figcaption></figure>
<p>레벨을 올리는 데 필요한 경험치는 5, 8, 11로 점점 늘어납니다. 처음 세 번을 뽑으려면 모두 24가 필요합니다. 앞에서는 금방 뽑고, 뒤로 갈수록 한 번이 귀해집니다.</p>
<figure><div class="fig"><p class="ft">다음 뽑기까지 필요한 경험치가 3씩 늘어납니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>첫 번째 뽑기</span><b>5</b></div><div class="bar"><i class="m" style="width:45.5%"></i></div></div>
<div class="row"><div class="l"><span>두 번째 뽑기</span><b>8</b></div><div class="bar"><i class="m" style="width:72.7%"></i></div></div>
<div class="row"><div class="l"><span>세 번째 뽑기</span><b>11</b></div><div class="bar"><i class="m" style="width:100%"></i></div></div>
</div><figcaption>그림 5. 레벨 하나를 올리는 데 필요한 경험치입니다.</figcaption></figure>
<p>보상은 모두 10종입니다. 공격력, 공격 속도, 치명타, 망치 크기, 따라다니는 구슬 같은 것이 나옵니다.</p>

<h2 id="double">두 배에 걸면 이득일까</h2>
<p>평균만 보면 이득도 손해도 없습니다. 8배를 받을 확률이 8분의 1이라, 곱하면 1배입니다. 4배도, 2배도 마찬가지입니다.</p>
<p>달라지는 것은 결과가 벌어지는 폭입니다. 100명이 같은 보상을 걸었다고 하고 직접 눌러 보면 차이가 보입니다.</p>
<figure><div class="fig sim" id="bet"><p class="ft"><b id="bet-n">100명</b>이 보상을 들고 있습니다</p>
<div class="simd" id="bet-d" style="grid-template-columns:repeat(20,1fr)" role="img" aria-label="점 100개 가운데 보상이 남은 사람만 진하게 표시한 그림"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></div>
<div class="simb"><button type="button" id="bet-go">모두 두 배에 걸기</button><button type="button" id="bet-re">처음부터</button><span id="bet-t">지금 1배입니다</span></div></div>
<figcaption>그림 6. 누를 때마다 남은 사람이 반반 확률로 겁니다. 세 번이면 8배이고, 결과는 매번 다릅니다.</figcaption></figure>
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
<p>실제 화면에서는 이렇게 보입니다. 이동 속도 6%를 뽑아서 걸었을 때 이기면 12%가 되고, 지면 그대로 사라집니다.</p>
<figure><div class="two"><img class="shot" src="/posts/game-03-capsule/double.webp" width="1600" height="900" alt="이동 속도가 12퍼센트로 두 배가 된 화면"><img class="shot" src="/posts/game-03-capsule/bust.webp" width="1600" height="900" alt="꽝이라고 표시된 화면"></div><figcaption>그림 7. 첫 화면이 이겼을 때, 다음 화면이 졌을 때입니다. 두 결과를 보여 주려고 하나씩 골라 찍었습니다.</figcaption></figure>

<h2 id="limit">8배에서 멈추게 했다</h2>
<p>걸 수 있는 횟수는 세 번, 8배까지로 정했습니다. 한 번을 더 허용해 16배까지 가면 남을 확률은 6.25%입니다. 100명이 걸면 여섯 명 정도만 남습니다.</p>
<p>동전은 게임 안에서만 법니다. 뽑기가 들어가지만 돈을 쓰는 곳은 없습니다.</p>

<h2 id="feel">뽑는 장면을 다시 만들었다</h2>
<p>규칙 다음은 장면이었습니다. 시험판을 해 보고 세 가지를 고쳐 달라고 했습니다. 내려올 때의 임팩트가 약했고, 기계 옆에 뽑는 캐릭터가 없었고, 움직임이 부드럽게 이어지지 않았습니다.</p>
<p>지금은 기계가 위에서 내리꽂히면서 바닥이 갈라지고, 캐릭터가 망치로 캡슐을 깨서 보상을 꺼냅니다.</p>
<figure><img class="shot" src="/posts/game-03-capsule/smash.webp" width="1600" height="900" alt="캐릭터가 망치로 캡슐을 깨자 빛기둥이 솟고 이동 속도 6퍼센트가 나온 화면"><figcaption>그림 8. 망치로 캡슐을 깬 순간입니다. 첫 뽑기 화면과는 버전이 다릅니다.</figcaption></figure>
<p>화면이 많이 끊기는 것도 짚었습니다. 알고 보니 AI는 성능을 재지 않았고, 좋은 그래픽카드에서만 시험했습니다. 성능이 낮은 내장 그래픽에서 다시 재고, 화면을 그리는 방식을 바꾸고 효과를 재사용하게 고쳤습니다. 한 장면을 그리는 데 평균 약 26ms가 걸리던 것이 약 3.5ms로 줄었습니다.</p>
<figure><div class="fig"><p class="ft">한 장면을 그리는 시간이 7분의 1로 줄었습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>고치기 전</span><b>약 26ms</b></div><div class="bar"><i style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>고친 뒤</span><b>약 3.5ms</b></div><div class="bar"><i class="m" style="width:13.5%"></i></div></div>
</div><figcaption>그림 9. 내장 그래픽에서 잰 평균입니다. 막대가 짧을수록 화면이 부드럽습니다.</figcaption></figure>
<p>0.05초 넘게 멈추는 일은 22초 동안 6번에서 40초 동안 0번이 됐습니다. 여러 가지를 한꺼번에 고쳐서 무엇이 얼마나 효과를 냈는지는 따로 재지 않았습니다. 이 일 뒤로 성능은 약한 컴퓨터에서 재야 한다는 것을 배웠습니다.</p>

<h2 id="pick">셋 가운데 고르게 바꿨다</h2>
<p>장면을 고친 뒤에도 아쉬운 점이 남았습니다. 나온 보상을 받거나 다시 뽑는 것뿐이라 고를 것이 없었습니다. 캡슐을 셋쯤 보여 주자고 했고, 지금은 셋 가운데 하나를 고릅니다. 바닥에 떨어지는 아이템도 다섯 가지를 더했습니다.</p>
<p>규칙은 시험하면서 계속 고치고 있습니다. 바뀐 내용은 이어서 적겠습니다.</p>

<h3 id="terms">계산 조건</h3>
<div class="note"><ul>
<li>한 번 걸 때 이길 확률은 50%이고, 앞의 결과가 다음 결과에 영향을 주지 않습니다.</li>
<li>평균은 보상이 배수만큼 그대로 커진다고 보고 계산했습니다.</li>
<li>2026년 12월에 정한 값이며, 시험하면서 바뀔 수 있습니다.</li></ul></div>
