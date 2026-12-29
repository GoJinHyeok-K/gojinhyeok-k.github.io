---
series: game
title: 버튼 두 개로 다섯 가지 콤보를 설계했습니다
description: 왼쪽과 오른쪽 클릭만으로 띄우고, 돌리고, 받아치는 전투 규칙을 정한 과정입니다.
order: 2
date: 2026-12-28
period: 2026년 12월
tags: [바이브 코딩, 전투 설계]
sub:
  - 3D 액션 게임의 전투 설계 기록
shot: /posts/game-02-combat/combo.webp
cover: /posts/game-02-combat/cover.webp
coverAlt: 왼쪽과 오른쪽 클릭을 섞은 다섯 가지 콤보를 버튼 모양으로 쌓은 그림
og: /posts/game-02-combat/og.png
---

<p>망치를 든 캐릭터가 몬스터와 싸우는 게임을 설계하고 있습니다. 쓰는 버튼은 왼쪽 클릭과 오른쪽 클릭, 두 개입니다. 왼쪽을 몇 번 치고 오른쪽을 누르는지에 따라 <strong>다섯 가지 마무리</strong>가 나옵니다.</p>
<p>처음 시험판에는 왼쪽 클릭 하나뿐이었습니다. 코드는 AI 클로드가 쓰고, 저는 직접 해 보며 아쉬운 점을 짚어 다시 지시했습니다. 게임은 아직 설계 단계입니다. 이 글에는 무엇을 짚었고 어떻게 달라졌는지 적었습니다.</p>
<figure><div class="fig"><p class="ft">왼쪽을 친 횟수가 마무리를 정합니다</p>
<div class="cmb"><div><span class="keys" role="img" aria-label="우"><i class=r>우</i></span><b>내려찍기</b><span>한 번에 세게</span></div><div><span class="keys" role="img" aria-label="좌 우"><i>좌</i><i class=r>우</i></span><b>띄우기</b><span>적을 공중으로</span></div><div><span class="keys" role="img" aria-label="좌 좌 우"><i>좌</i><i>좌</i><i class=r>우</i></span><b>회전 망치</b><span>돌면서 4번</span></div><div><span class="keys" role="img" aria-label="좌 좌 좌 우"><i>좌</i><i>좌</i><i>좌</i><i class=r>우</i></span><b>난타</b><span>연달아 7번</span></div><div><span class="keys" role="img" aria-label="좌 좌 좌 좌 우"><i>좌</i><i>좌</i><i>좌</i><i>좌</i><i class=r>우</i></span><b>대지 강타</b><span>주변의 적 전부</span></div></div>
</div><figcaption>그림 1. 좌는 왼쪽 클릭, 우는 오른쪽 클릭입니다.</figcaption></figure>

<h2 id="vibe">시험은 통과했는데 재미가 없었다</h2>
<p>AI가 돌린 자동 시험은 모두 통과했습니다. 그런데 직접 해 보니 재미가 없었습니다. 재미는 자동 시험으로 알 수 없어서 사람이 해 보고 짚어야 했습니다.</p>
<figure><div class="fig"><p class="ft">해 보고 짚은 것이 전투 규칙이 됐습니다</p>
<div class="pair"><div class="h">제가 지시하거나 짚은 것</div><div class="h">찾은 원인</div><div class="h">고친 결과</div>
<div>콤보가 없고 연타하는 느낌이 없다</div><div>박자 규칙 때문에 아무리 빨리 눌러도 0.44초에 한 대</div><div><b>박자를 맞추면 보너스를 주게 바꾸고 콤보 다섯 가지를 넣음</b></div>
<div>적의 공격을 받아치는 점이 좋다</div><div>던진 돌만 받아칠 수 있었음</div><div><b>몸통 공격과 돌진까지 받아치게 넓힘</b></div>
<div>힘 모으기, 공중 연계, 보스를 제안</div><div>새로 넣은 규칙</div><div><b>세 가지를 모두 넣음. 보스의 공격은 세 가지</b></div>
</div></div><figcaption>그림 2. 제가 짚은 것은 뜻만 옮겨 적었습니다. 원인을 찾고 코드를 고친 것은 AI입니다.</figcaption></figure>

<h2 id="slow">때리는 느낌이 없었다</h2>
<p>첫 시험판에서는 왼쪽 클릭으로 망치를 휘두르고, 박자를 맞추면 공격력이 올라갔습니다. 해 보니 때리는 맛이 약했습니다. 연달아 몰아치는 느낌이 없었습니다. 콤보가 없고 오른쪽 클릭도 쓰지 않는다고 짚었습니다. AI가 찾은 원인은 박자 규칙이었습니다. 박자를 맞춰야 해서 아무리 빨리 눌러도 0.44초에 한 대만 나갔습니다.</p>
<p>그래서 박자를 놓쳐도 손해가 없고, 맞추면 보너스를 받게 바꿨습니다. 0.44초에 한 번 나가던 공격은 약 0.15초에 한 번으로 빨라졌습니다.</p>
<figure><div class="fig"><p class="ft">공격 사이의 시간이 3분의 1로 줄었습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>처음</span><b>0.44초</b></div><div class="bar"><i style="width:100%"></i></div></div>
<div class="row"><div class="l"><span>바꾼 뒤</span><b>약 0.15초</b></div><div class="bar"><i class="m" style="width:34%"></i></div></div>
</div><figcaption>그림 3. 막대가 짧을수록 다음 공격이 빨리 나갑니다. 1초에 두 번 남짓 치던 것이 여섯 번 넘게 나가는 셈입니다.</figcaption></figure>

<h2 id="combo">오른쪽 클릭을 마무리로 썼다</h2>
<p>다음으로 오른쪽 클릭에 마무리 역할을 맡겼습니다. 왼쪽으로 이어 가다가 원하는 때에 오른쪽을 눌러 끝냅니다. 외울 것은 왼쪽을 몇 번 쳤는지뿐입니다.</p>
<p>잘 치면 보상도 따릅니다. 왼쪽 공격이 맞는 순간에 오른쪽을 누르면 1.5배로 들어가고, 콤보가 쌓이면 공격력이 최대 60%까지 오릅니다.</p>
<figure><img class="shot" src="/posts/game-02-combat/combo.webp" width="1600" height="900" alt="15콤보와 공격력 30퍼센트 증가가 표시된 전투 화면"><figcaption>그림 4. 난타로 15콤보를 이어 간 초기 시험판 화면입니다. 이때 공격력은 30% 올라 있습니다. 뒤에 나오는 화면과는 버전이 다릅니다.</figcaption></figure>


<h2 id="air">띄운 다음에도 이어지게 했다</h2>
<p>띄운 적을 따라 올라가서 더 칠 수 있게 설계했습니다.</p>
<figure><div class="two"><img class="shot" src="/posts/game-02-combat/launch.webp" width="1600" height="900" alt="왼쪽과 오른쪽 클릭으로 적을 띄운 화면. 정타 띄우기라고 표시됨"><img class="shot" src="/posts/game-02-combat/air.webp" width="1600" height="900" alt="캐릭터가 공중으로 따라 올라가 적을 치는 화면. 추격이라고 표시됨"></div><figcaption>그림 5. 적을 띄운 순간과 공중에서 이어 치는 순간입니다. 콤보는 2에서 5로 늘었습니다.</figcaption></figure>
<figure><div class="fig"><p class="ft">공중 연계는 네 단계입니다</p>
<div class="vt"><div><b>띄우기</b><span>좌, 우로 적을 올린다</span></div><div><b>쫓아가기</b><span>점프로 따라 오른다</span></div><div><b>더 치기</b><span>공중에서 좌, 우로 한 번 더 띄운다</span></div><div class="on"><b>내리꽂기</b><span>좌를 세 번 치고 우로 바닥에 꽂는다</span></div></div>
</div><figcaption>그림 6. 내리꽂으면 떨어진 자리 주변의 적도 함께 맞습니다.</figcaption></figure>

<h2 id="parry">받아치는 방법을 넣었다</h2>
<p>처음에는 적이 던진 돌만 받아칠 수 있었습니다. 적의 공격을 받아치는 점이 좋다고 했고, 몸통 공격과 돌진까지 받아치게 넓혔습니다.</p>
<p>적은 공격하기 전에 노랗게 빛납니다. 빛나는 0.28초 안에 콤보의 첫 공격을 맞히면 적이 1.8초 동안 멈추고, 그 한 대는 2배로 들어갑니다. 버튼을 새로 만들지 않고 원래 쓰던 공격으로 받아치게 했습니다.</p>
<figure><div class="two"><img class="shot" src="/posts/game-02-combat/parry-ready.webp" width="1600" height="900" alt="돌진하는 적이 노랗게 빛나는 화면"><img class="shot" src="/posts/game-02-combat/parry-hit.webp" width="1600" height="900" alt="패링에 성공해 적 위에 기절이라고 표시된 화면"></div><figcaption>그림 7. 첫 화면은 적이 노랗게 빛나는 순간, 다음 화면은 패링에 성공해 적이 기절한 순간입니다.</figcaption></figure>
<p>오른쪽을 길게 눌러 힘을 모으는 공격도 더했습니다. 3단계까지 모이고, 모으다가 맞으면 취소됩니다. 받아칠지, 피할지, 맞기 전에 모아서 칠지를 고르게 됩니다.</p>

<h2 id="foe">적마다 공격을 다르게 했다</h2>
<p>적은 세 종류이고, 공격하는 방법이 서로 다릅니다.</p>
<table><thead><tr><th>적</th><th>공격과 대응</th></tr></thead><tbody>
<tr><td>다가오는 적</td><td>걸어와서 가까이에서 공격합니다. 콤보를 이어 가기 좋습니다.</td></tr>
<tr><td>돌진하는 적</td><td>빠르게 달려듭니다. 피하거나 패링합니다.</td></tr>
<tr><td>돌 던지는 적</td><td>멀리서 돌을 던집니다. 날아오는 돌을 되받아칠 수 있습니다.</td></tr></tbody></table>
<p>마지막에는 보스가 나옵니다. 이름은 돌머리 대왕입니다. 뛰어서 내려찍고, 연달아 돌진하고, 돌을 던집니다.</p>
<figure><img class="shot" src="/posts/game-02-combat/boss.webp" width="1600" height="900" alt="망치를 든 캐릭터가 왕관을 쓴 큰 돌 보스와 마주 선 화면"><figcaption>그림 8. 초기 시험판의 돌머리 대왕입니다. 힘을 모아 친 공격이 165로 들어갔습니다.</figcaption></figure>

<figure><div class="fig"><p class="ft">보스에게는 줄이 두 개 있습니다</p>
<div class="row" style="margin-top:0"><div class="l"><span>체력</span><b>반 남으면 부하를 부름</b></div><div class="bar"><i class="m" style="width:50%"></i></div></div>
<div class="row"><div class="l"><span>노란 줄</span><b>다 깎으면 쓰러짐</b></div><div class="bar"><i style="width:30%;background:#e0a100"></i></div></div>
</div><figcaption>그림 9. 줄의 길이는 설명을 위해 그린 것입니다. 쓰러져 있는 동안에는 공격이 1.5배로 들어갑니다.</figcaption></figure>
<p>돌진을 패링하면 노란 줄이 많이 깎입니다. 앞에서 만난 적에게 쓰던 방법이 보스에게도 통합니다.</p>

<h2 id="next">다음은 다른 무기</h2>
<p>여기까지는 모두 망치 기준입니다. 칼, 활, 총도 생각하고 있습니다. 무기마다 무엇을 다르게 할지는 아직 정하지 않았습니다.</p>
<p>몬스터를 잡으면 경험치가 쌓이고, 레벨이 오르면 보상을 뽑습니다. 어떻게 뽑는지는 <a href="/posts/game-03-capsule/">3편</a>에 적었습니다.</p>

<h3 id="terms">설계 기준</h3>
<div class="note"><ul>
<li>2026년 12월에 정한 값입니다. 시험하면서 바뀔 수 있습니다.</li>
<li>띄우기, 공중 연계, 패링 화면은 적을 세워 두고 순간을 맞춰 찍었습니다.</li>
<li>기획과 지시는 제가 맡고, 코드와 자동 시험은 AI 클로드가 Godot 4.8로 만듭니다.</li></ul></div>
