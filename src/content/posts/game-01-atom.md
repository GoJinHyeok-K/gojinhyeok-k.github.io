---
series: game
title: 게임 능력을 원소 합성으로 설계했습니다
description: 수소, 산소, 탄소, 질소 네 가지를 모아 물과 불꽃, 얼음, 증기 폭발을 만드는 규칙입니다.
order: 1
date: 2026-12-28
period: 2026년 12월
tags: [바이브 코딩, 합성 규칙]
sub:
  - 3D 액션 게임의 능력 시스템 설계 기록
shot: /posts/game-01-atom/steam.webp
cover: /posts/game-01-atom/cover.webp
coverAlt: 수소와 산소가 붙은 물 분자와 탄소에 산소가 붙은 분자를 나란히 그린 그림
og: /posts/game-01-atom/og.png
---

<p>몬스터를 잡으면 능력을 얻고, 능력을 합성해서 더 강해지는 3인칭 액션 게임을 설계하고 있습니다. 이 게임에서 몬스터가 떨어뜨리는 것은 <strong>수소, 산소, 탄소, 질소</strong>입니다. 원소를 맞게 모으면 물이 되고, 불꽃이 되고, 둘을 다시 합치면 증기 폭발이 됩니다.</p>
<p>아이디어가 넘쳐서, 클로드의 성능을 시험해 볼 겸 재미 삼아 만드는 게임입니다. 코드는 모두 AI 클로드가 쓰고, 저는 기획하고 지시한 뒤 직접 해 보며 고칠 곳을 짚습니다. 지금은 설계 단계이고, 이 글에는 능력을 원소로 바꾼 이유와 해 보고 고치게 한 내용을 적었습니다.</p>
<figure><div class="fig"><p class="ft">원소 네 가지로 능력 네 개를 만듭니다</p>
<div class="two keep"><div class="card"><svg class="mol" viewBox="-12 0 208 96" role="img" aria-label="물, 수소 2, 산소 1"><circle cx="62" cy="62" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="62" y="67" fill="#12294f">H</text><circle cx="118" cy="62" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="118" y="67" fill="#12294f">H</text><circle cx="90" cy="42" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="90" y="47" fill="#fff">O</text></svg><h4>물</h4><p>수소 2, 산소 1</p></div><div class="card"><svg class="mol" viewBox="-12 0 208 96" role="img" aria-label="불꽃, 탄소 1, 산소 2"><circle cx="50" cy="48" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="50" y="53" fill="#fff">O</text><circle cx="130" cy="48" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="130" y="53" fill="#fff">O</text><circle cx="90" cy="48" r="18" fill="#12294f" stroke="#a9b5c7" stroke-width="0"/><text x="90" y="53" fill="#fff">C</text></svg><h4>불꽃</h4><p>탄소 1, 산소 2</p></div><div class="card"><svg class="mol" viewBox="-12 0 208 96" role="img" aria-label="얼음, 물, 질소 2"><circle cx="34" cy="64" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="34" y="69" fill="#12294f">H</text><circle cx="82" cy="64" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="82" y="69" fill="#12294f">H</text><circle cx="58" cy="44" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="58" y="49" fill="#fff">O</text><circle cx="118" cy="48" r="17" fill="#55698c" stroke="#a9b5c7" stroke-width="0"/><text x="118" y="53" fill="#fff">N</text><circle cx="146" cy="48" r="17" fill="#55698c" stroke="#a9b5c7" stroke-width="0"/><text x="146" y="53" fill="#fff">N</text></svg><h4>얼음</h4><p>물, 질소 2</p></div><div class="card"><svg class="mol" viewBox="-12 0 208 96" role="img" aria-label="증기 폭발, 물, 불꽃"><circle cx="18" cy="64" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="18" y="69" fill="#12294f">H</text><circle cx="62" cy="64" r="12" fill="#fff" stroke="#a9b5c7" stroke-width="2"/><text x="62" y="69" fill="#12294f">H</text><circle cx="40" cy="44" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="40" y="49" fill="#fff">O</text><circle cx="102" cy="50" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="102" y="55" fill="#fff">O</text><circle cx="162" cy="50" r="21" fill="#1f56d8" stroke="#a9b5c7" stroke-width="0"/><text x="162" y="55" fill="#fff">O</text><circle cx="132" cy="50" r="18" fill="#12294f" stroke="#a9b5c7" stroke-width="0"/><text x="132" y="55" fill="#fff">C</text></svg><h4>증기 폭발</h4><p>물, 불꽃</p></div></div>
</div><figcaption>그림 1. 지금 정해 둔 조합입니다. 얼음과 증기 폭발은 먼저 만든 능력을 재료로 씁니다.</figcaption></figure>

<h2 id="vibe">해 보고 두 번 고치게 했다</h2>
<p>AI가 만든 시험판을 직접 해 보고, 이상한 점을 말하면 AI가 원인을 찾아 고쳤습니다. 원소 합성에서는 이렇게 진행됐습니다.</p>
<figure><div class="fig"><p class="ft">제안 하나와 지적 두 개가 규칙을 바꿨습니다</p>
<div class="pair"><div class="h">제가 지시하거나 짚은 것</div><div class="h">찾은 원인</div><div class="h">고친 결과</div>
<div>원자가 진짜로 합쳐지는 장면을 제안</div><div>새로 넣은 규칙</div><div><b>원소를 모으면 원자가 돌다가 부딪혀 분자가 됨</b></div>
<div>아이템이 매번 떨어지는 것 같다</div><div>실제로 100%였음. 합성을 빨리 보려고 정한 값이 남아 있었음</div><div><b>30%나 50%로 낮춤. 한 판에 36번에서 7~9번</b></div>
<div>능력마다 공격하는 방법도 달랐으면 한다</div><div>능력을 얻어도 색과 효과만 달랐음</div><div><b>불, 물, 얼음, 증기의 공격을 서로 다르게 함</b></div>
</div></div><figcaption>그림 2. 제가 짚은 것은 뜻만 옮겨 적었습니다. 원인을 찾고 코드를 고친 것은 AI입니다.</figcaption></figure>

<h2 id="first">처음에는 불과 얼음을 그대로 주웠다</h2>
<p>첫 구상은 단순했습니다. 몬스터를 잡으면 아이템이 떨어지고, 그 아이템에서 능력을 가져옵니다. 능력은 합성하고 강화할 수 있고, 능력에 따라 옷이 달라집니다.</p>
<figure><img class="shot" src="/posts/game-01-atom/items.webp" width="1600" height="900" alt="바닥에 떨어진 파란 얼음 아이템과 주황 불꽃 아이템 사이에 망치를 든 캐릭터가 서 있는 화면"><figcaption>그림 3. 원소로 바꾸기 전 시험판입니다. 왼쪽 파란 것이 얼음, 오른쪽 주황 것이 불꽃 아이템입니다.</figcaption></figure>

<p>설계를 확인하려고 불꽃과 얼음 아이템을 줍고 합치는 시험판을 해 봤습니다. 합성하면 옷이 바뀌는 것까지는 됐고, 합성하는 순간에 임팩트가 더 있으면 좋겠다고 생각했습니다.</p>
<figure><img class="shot" src="/posts/game-01-atom/clothes.webp" width="1600" height="900" alt="증기 폭발을 합성해 옷과 머리 장식이 분홍색으로 바뀐 캐릭터"><figcaption>그림 4. 같은 시험판에서 증기 폭발을 합성한 뒤입니다. 옷과 머리 장식이 분홍색으로 바뀌었습니다.</figcaption></figure>


<h2 id="atom">불이 붙으려면 무엇이 필요한가</h2>
<p>떠올린 것은 원자가 진짜로 합쳐지는 장면이었습니다. 그러면 재료도 원자여야 합니다. 불은 산소와 탄소나 수소 같은 탈 물질이 있어야 붙고, 물은 수소 두 개와 산소 하나입니다.</p>
<p>그래서 몬스터가 떨어뜨리는 것을 능력에서 원소로 바꿨습니다.</p>
<figure><div class="fig"><p class="ft">줍는 것이 완성된 능력에서 재료로 바뀌었습니다</p>
<div class="pair two2"><div class="h">처음 설계</div><div class="h">바꾼 설계</div>
<div>불 아이템을 줍는다</div><div><b>탄소 1개와 산소 2개를 모은다</b></div>
<div>주우면 바로 능력이 생긴다</div><div><b>원소가 맞아야 능력이 된다</b></div>
<div>아이템 두 개를 합친다</div><div><b>원자가 부딪혀 분자 모양이 된다</b></div>
</div></div><figcaption>그림 5. 처음 설계와 바꾼 설계의 차이입니다.</figcaption></figure>

<h2 id="try">직접 합성해 보기</h2>
<p>아래에서 원소를 눌러 모으면 지금 만들 수 있는 능력에 불이 들어옵니다. 게임에서는 몬스터를 잡아서 모읍니다.</p>
<figure><div class="fig lab-a" id="lab"><p class="ft" id="lab-t">원소를 눌러 모아 보세요</p>
<div class="pick"><button type="button" data-a="H"><b>H</b>수소 <span>0</span></button><button type="button" data-a="O"><b>O</b>산소 <span>0</span></button><button type="button" data-a="C"><b>C</b>탄소 <span>0</span></button><button type="button" data-a="N"><b>N</b>질소 <span>0</span></button></div>
<div class="make"><button type="button" data-m="물" disabled>물 <span>0</span></button><button type="button" data-m="불꽃" disabled>불꽃 <span>0</span></button><button type="button" data-m="얼음" disabled>얼음 <span>0</span></button><button type="button" data-m="증기 폭발" disabled>증기 폭발 <span>0</span></button></div>
</div><figcaption>그림 6. 설명을 위해 이 글에 만든 작은 합성대입니다. 게임 화면은 아닙니다.</figcaption></figure>
<script>
{
  const have = {};
  const recipes = { '물': { H: 2, O: 1 }, '불꽃': { C: 1, O: 2 }, '얼음': { '물': 1, N: 2 }, '증기 폭발': { '물': 1, '불꽃': 1 } };
  const lab = document.getElementById('lab');
  const picks = [...lab.querySelectorAll('[data-a]')];
  const makes = [...lab.querySelectorAll('[data-m]')];
  const can = (name) => Object.entries(recipes[name]).every(([k, n]) => (have[k] ?? 0) >= n);
  const draw = () => {
    for (const b of picks) b.querySelector('span').textContent = have[b.dataset.a] ?? 0;
    for (const b of makes) {
      b.querySelector('span').textContent = have[b.dataset.m] ?? 0;
      b.disabled = !can(b.dataset.m);
    }
  };
  for (const b of picks) b.addEventListener('click', () => {
    have[b.dataset.a] = (have[b.dataset.a] ?? 0) + 1;
    draw();
    const ready = makes.filter((m) => !m.disabled).map((m) => m.dataset.m);
    document.getElementById('lab-t').textContent = ready.length ? '만들 수 있는 능력: ' + ready.join(', ') : '원소를 더 모아 보세요';
  });
  for (const b of makes) b.addEventListener('click', () => {
    const name = b.dataset.m;
    for (const [k, n] of Object.entries(recipes[name])) have[k] -= n;
    have[name] = (have[name] ?? 0) + 1;
    draw();
    document.getElementById('lab-t').textContent = name + ', 레벨 ' + have[name];
  });
}
</script>
<p>물만 실제 화학식 그대로이고 나머지는 게임 규칙으로 정했습니다. 탄소 하나에 산소 둘이 붙은 이산화탄소는 원래 불을 끄는 기체입니다. 게임에서는 탄소가 산소를 만나 타면서 이산화탄소와 불꽃이 함께 나오고, 그 불꽃을 능력으로 씁니다. 얼음은 물에 차가운 액체 질소를 더해 얼린다는 규칙입니다.</p>

<h2 id="oxygen">산소가 가장 많이 든다</h2>
<p>조합을 정하고 능력마다 원소가 몇 개 드는지 세어 봤습니다. 물은 3개, 불꽃은 3개, 얼음은 5개, 증기 폭발은 6개입니다. 네 능력을 하나씩 만들면 모두 17개이고, 그중 7개가 산소입니다.</p>
<figure><div class="fig"><p class="ft">네 능력을 하나씩 만들 때 드는 원소</p>
<div class="row" style="margin-top:0"><div class="l"><span>산소</span><b>7개</b></div><div class="bar"><i class="m" style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>수소</span><b>6개</b></div><div class="bar"><i style="width:85.7%"></i></div></div>
<div class="row"><div class="l"><span>탄소</span><b>2개</b></div><div class="bar"><i style="width:28.6%"></i></div></div>
<div class="row"><div class="l"><span>질소</span><b>2개</b></div><div class="bar"><i style="width:28.6%"></i></div></div>
</div><figcaption>그림 7. 얼음과 증기 폭발에 들어가는 물과 불꽃도 원소로 풀어서 셌습니다.</figcaption></figure>
<p>원소가 똑같은 비율로 떨어지면 산소가 먼저 모자라고 질소는 남습니다. 원소가 떨어지는 규칙도 정해야 했습니다.</p>

<h2 id="drop">원소가 덜 떨어지게 고쳤다</h2>
<p>처음에는 몬스터를 잡을 때마다 원소가 반드시 2개씩 나왔습니다. 시험판을 해 보니 매번 떨어지는 것 같아서 AI에게 확인하게 했습니다. 실제로 100%였습니다. 합성 장면을 빨리 보려고 정한 값이 그대로 남아 있었습니다. 몬스터에 따라 30%나 50%로 낮췄습니다.</p>
<figure><div class="fig"><p class="ft">한 판에 떨어지는 원소가 4분의 1로 줄었습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>반드시 나올 때</span><b>36번</b></div><div class="bar"><i style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>30%나 50%로 낮춘 뒤</span><b>7~9번</b></div><div class="bar"><i class="m" style="width:22%"></i></div></div>
</div><figcaption>그림 8. 자동으로 한 판을 돌려 원소가 떨어진 횟수를 센 것입니다. 아래 막대는 가운데 값인 8번으로 그렸습니다.</figcaption></figure>
<p>확률만 낮추면 운이 나쁠 때 아무것도 만들지 못합니다. 그래서 세 번 연속으로 나오지 않으면 다음에는 반드시 나오게 했습니다. 나올 때는 모자란 원소가 먼저 나옵니다.</p>

<h2 id="scene">합성하는 동안 시간을 늦췄다</h2>
<p>합성을 시작하면 시간이 느려집니다. 원자가 캐릭터의 머리 위를 돌다가 서로 부딪히고, 분자 모양으로 붙습니다. 합성이 끝나면 옷과 머리 장식이 능력에 맞게 바뀝니다.</p>
<figure><div class="two"><img class="shot" src="/posts/game-01-atom/fire-orbit.webp" width="1600" height="900" alt="탄소 하나와 산소 둘이 캐릭터 둘레를 도는 화면"><img class="shot" src="/posts/game-01-atom/fire-done.webp" width="1600" height="900" alt="원자가 붙어 이산화탄소 모양이 되고 캐릭터가 불꽃 옷으로 바뀐 화면"></div><figcaption>그림 9. 불꽃을 합성하는 순간입니다. 탄소 하나와 산소 둘이 돌다가 붙고, 옷이 불꽃 모양으로 바뀝니다. 앞의 시험판과는 버전이 달라 배경과 캐릭터의 생김새가 다릅니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">합성 장면의 순서</p>
<div class="vt"><div><b>늦추기</b><span>주변의 시간이 느려진다</span></div><div><b>돌기</b><span>모은 원자가 머리 위를 돈다</span></div><div class="on"><b>부딪히기</b><span>원자가 붙어 분자 모양이 된다</span></div><div><b>바뀌기</b><span>옷과 머리 장식이 달라진다</span></div></div>
</div><figcaption>그림 10. 처음 만드는 능력은 2초쯤, 다음부터는 1초쯤 보여줍니다.</figcaption></figure>
<p>장면의 길이는 둘로 나눴습니다. 처음 만든 능력은 천천히 보여 주고, 같은 능력을 다시 만들 때는 짧게 지나갑니다. 다시 만든 능력은 레벨이 오릅니다.</p>
<figure><img class="shot" src="/posts/game-01-atom/steam.webp" width="1600" height="900" alt="물 분자 다섯 개가 흩어지고 캐릭터가 분홍색 옷으로 바뀐 증기 폭발 합성 화면"><figcaption>그림 11. 증기 폭발은 물이 불의 열을 받아 수증기가 되는 것으로 정했습니다. 물 분자가 사방으로 흩어집니다.</figcaption></figure>

<h2 id="next">아직 정하지 않은 것</h2>
<table><thead><tr><th>남은 것</th><th>내용</th></tr></thead><tbody>
<tr><td>장비</td><td>방어구와 액세서리를 넣을 생각입니다. 액세서리는 옆에서 함께 공격하는 역할로 두려고 합니다.</td></tr>
<tr><td>무기 강화</td><td>레벨이 오를 때 무엇이 얼마나 강해질지 정해야 합니다.</td></tr></tbody></table>
<p>능력을 얻으려면 먼저 몬스터를 잡아야 합니다. <a href="/posts/game-02-combat/">2편</a>에는 망치로 싸우는 방법을 어떻게 정했는지 적었습니다.</p>
