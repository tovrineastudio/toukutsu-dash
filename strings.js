import { getLang, isEn, isEs, isPtBr, isZhTw, isKoKr, tActorName, tTrapLabel } from './i18n.js?v=20261210-1';

const UI_LOCALES = {
  ja: {
    title: '盗掘ダッシュ！',
    genreLabel: 'ワンボタン・トラップアクション',
    hook: '避けた罠に、敵だけを誘い込め。七つの伝説の財宝を奪い、怒り狂う死者たちを罠へ落として逃げ切れ！',
    start: 'ゲームを始める',
    resume: '続きから始める',
    run: '走り出す',
    retry: 'もう一度走る',
    retryWait: '態勢を立て直し中…',
    next: '次のステージへ',
    nextVault: '最後の宝物殿へ',
    back: 'タイトルへ',
    clear: 'ステージクリア',
    failed: '逃走失敗',
    ending: '懲りない墓荒らし',
    pauseTitle: '一時停止',
    pauseStory: 'ちょっと一息。準備ができたら逃走を再開しよう。\n（SPACE / クリック / P / ESC で再開）',
    resumePlay: '逃走を再開',
    grimCatchphrase: '「今度こそ楽な仕事だ！」',
    epilogue: 'ついに呪いを解き、莫大な財宝を手に入れたグリム。これで一生、働かずに暮らせる！ しかし、財宝の中には別の呪いが眠っていた……。',
    tip: '死者の頭上の♥が耐久力。高く飛ぶ矢は見送るだけでなく、通過後に跳べば後方の死者を狙える。スイッチや崩れる床は踏んで走り抜けるのも手だ。',
    jump: '一斉ジャンプ！',
    airborne: '空中（着地待ち）',
    buffered: '着地ジャンプ予約',
    landed: '着地・跳躍OK',
    allDefeated: '死者全滅！出口へ走れ！',
    replay: '最初から挑む',
  },
  en: {
    title: 'Tomb Dash!',
    genreLabel: 'One-Button Trap Action',
    hook: 'Dodge the traps. Make the dead fall for them. Snatch seven legendary relics and lure the furious dead straight into doom!',
    start: 'START GAME',
    resume: 'CONTINUE',
    run: 'RUN!',
    retry: 'RETRY',
    retryWait: 'Catching breath…',
    next: 'NEXT STAGE',
    nextVault: 'TO THE GRAND VAULT',
    back: 'BACK TO TITLE',
    clear: 'STAGE CLEAR',
    failed: 'BUSTED!',
    ending: 'The Tomb Raider Who Never Learns',
    pauseTitle: 'PAUSED',
    pauseStory: 'Take a breather. Ready to keep running?\n(SPACE / Click / P / ESC to resume)',
    resumePlay: 'RESUME',
    grimCatchphrase: '"Easy money this time!"',
    epilogue: 'At last, the curse is broken and Grim has a mountain of treasure — enough to never work another day! Too bad another cursed skull is already hiding inside his loot…',
    tip: 'Hearts above the dead show their HP. Wait for high arrows to pass before jumping to nail pursuers behind you, and step right onto switches or crumbling floors.',
    jump: 'SYNC JUMP!',
    airborne: 'Mid-air (wait to land)',
    buffered: 'Jump queued!',
    landed: 'Ready to jump',
    allDefeated: 'ALL DEAD DOWN! RUN FOR THE EXIT!',
    replay: 'PLAY FROM START',
  },
  es: {
    title: 'Tomb Dash!',
    genreLabel: 'Acción de Trampas de Un Botón',
    hook: 'Esquiva la trampa. Haz que caigan ellos. ¡Roba siete reliquias y huye lanzando a los muertos contra las trampas!',
    start: 'JUGAR',
    resume: 'CONTINUAR',
    run: '¡CORRE!',
    retry: 'REINTENTAR',
    retryWait: 'Tomando aire…',
    next: 'SIGUIENTE',
    nextVault: 'A LA BÓVEDA',
    back: 'AL TÍTULO',
    clear: '¡NIVEL SUPERADO!',
    failed: '¡ATRAPADO!',
    ending: 'El Saqueador Incorregible',
    pauseTitle: 'PAUSA',
    pauseStory: 'Un respiro. ¿Listo para seguir huyendo?\n(SPACE / Clic / P / ESC para seguir)',
    resumePlay: 'REANUDAR',
    grimCatchphrase: '«¡Esta vez será dinero fácil!»',
    epilogue: '¡Al fin rompió la maldición y consiguió una montaña de tesoros para no trabajar jamás! Lástima que otra calavera maldita ya se esconda en su botín…',
    tip: 'Los ♥ sobre los muertos muestran su HP. Deja pasar las flechas altas antes de saltar para golpearlos, y pisa interruptores o suelos frágiles.',
    jump: '¡SALTO SYNC!',
    airborne: 'En el aire',
    buffered: '¡Salto listo!',
    landed: 'Listo para saltar',
    allDefeated: '¡TODOS CAÍDOS! ¡A LA SALIDA!',
    replay: 'DESDE EL INICIO',
  },
  'pt-BR': {
    title: 'Tomb Dash!',
    genreLabel: 'Ação de Armadilhas de Um Botão',
    hook: 'Desvie da armadilha. Faça eles caírem nela. Roube sete relíquias lendárias e jogue os mortos nas armadilhas para escapar!',
    start: 'JOGAR',
    resume: 'CONTINUAR',
    run: 'CORRA!',
    retry: 'DE NOVO',
    retryWait: 'Recuperando o fôlego…',
    next: 'PRÓXIMO',
    nextVault: 'AO COFRE',
    back: 'TÍTULO',
    clear: 'FASE CONCLUÍDA!',
    failed: 'PEGO!',
    ending: 'O Saqueador que Nunca Aprende',
    pauseTitle: 'PAUSA',
    pauseStory: 'Uma pausa rápida. Pronto para voltar a correr?\n(SPACE / Clique / P / ESC para retomar)',
    resumePlay: 'RETOMAR',
    grimCatchphrase: '“Dessa vez é dinheiro fácil!”',
    epilogue: 'Enfim Grim quebrou a maldição e garantiu uma montanha de tesouros para nunca mais trabalhar! Pena que outra caveira amaldiçoada já esteja no meio do saque…',
    tip: 'Os ♥ sobre os mortos mostram o HP. Espere flechas altas passarem antes de pular para atingir quem vem atrás, e pise em botões ou pisos frágeis.',
    jump: 'PULO SYNC!',
    airborne: 'No ar',
    buffered: 'Pulo na fila!',
    landed: 'Pronto pra pular',
    allDefeated: 'TODOS DERROTADOS! PARA A SAÍDA!',
    replay: 'DO COMEÇO',
  },
  'zh-TW': {
    title: '盜墓衝刺！',
    genreLabel: '單鍵陷阱動作遊戲',
    hook: '把敵人引進你閃過的陷阱！奪走七件傳說寶藏，將暴怒的亡靈通通送進陷阱、殺出一條逃生路！',
    start: '開始遊戲',
    resume: '繼續冒險',
    run: '開跑！',
    retry: '再跑一次',
    retryWait: '重整架勢中…',
    next: '前往下一關',
    nextVault: '前往最終寶物殿',
    back: '回標題',
    clear: '關卡通關',
    failed: '逃亡失敗',
    ending: '死性不改的盜墓賊',
    pauseTitle: '暫停中',
    pauseStory: '稍微喘口氣。準備好了就繼續逃亡吧！\n（按 SPACE / 點擊 / P / ESC 繼續）',
    resumePlay: '繼續逃亡',
    grimCatchphrase: '「這次鐵定是輕鬆活！」',
    epilogue: '格林終於解除詛咒，抱走堆積如山的龐大寶藏——這輩子再也不用工作啦！然而，寶藏堆裡卻藏著另一個新的詛咒……。',
    tip: '亡靈頭上的 ♥ 代表耐力值。高空箭矢除了閃避，還能在通過後起跳誘殺後方亡靈；踩踏開關與崩塌地板也可以直接跑過去觸發！',
    jump: '同步跳躍！',
    airborne: '滯空中（等待落地）',
    buffered: '已預約落地跳躍',
    landed: '已落地‧可起跳',
    allDefeated: '亡靈全滅！衝向出口！',
    replay: '從頭挑戰',
  },
  'ko-KR': {
    title: '도굴 대시!',
    genreLabel: '원버튼 트랩 액션',
    hook: '피한 함정에 적만 유인하라! 일곱 전설의 보물을 훔치고, 분노한 망자들을 함정에 빠뜨려 탈출하라!',
    start: '게임 시작',
    resume: '이어하기',
    run: '달려라!',
    retry: '다시 달리기',
    retryWait: '자세 정비 중…',
    next: '다음 스테이지',
    nextVault: '최후의 보물전으로',
    back: '타이틀로',
    clear: '스테이지 클리어',
    failed: '탈출 실패',
    ending: '정신 못 차리는 도굴꾼',
    pauseTitle: '일시정지',
    pauseStory: '잠깐 한숨 돌리자. 준비가 되면 탈출을 재개하자!\n(SPACE / 클릭 / P / ESC로 재개)',
    resumePlay: '탈출 재개',
    grimCatchphrase: '「이번에야말로 식은 죽 먹기지!」',
    epilogue: '마침내 저주를 풀고 막대한 보물을 손에 넣은 그림. 이제 평생 일하지 않고 놀며 살 수 있다! 하지만 보물 더미 속에는 또 다른 저주가 잠들어 있었다…….',
    tip: '망자 머리 위의 ♥가 내구력이다. 높이 날아오는 화살은 피하는 것뿐 아니라, 지나간 뒤 점프해 뒤따르는 망자를 노릴 수 있다. 스위치나 무너지는 바닥은 밟고 지나가는 것도 방법이다.',
    jump: '동조 점프!',
    airborne: '공중 (착지 대기)',
    buffered: '착지 점프 예약',
    landed: '착지 · 점프 OK',
    allDefeated: '망자 전멸! 출구로 달려라!',
    replay: '처음부터 도전',
  },
};

const CHAIN_LABELS = {
  ja: {
    'switch->domino': 'スイッチ連鎖！',
    'switch->collapse': '氷床崩落連鎖！',
    'switch->spawner': '氷柱落下連鎖！',
    'boulder->domino': '大岩ドミノ連鎖！',
    'snowball->domino': '雪玉ドミノ連鎖！',
    'cannonball->explosion': '砲弾直撃・大爆発！',
    'chainBarrel->explosion': '誘爆連鎖！',
    'deadTouch->explosion': '火薬樽起爆！',
    'hammer->collapse': 'ハンマー床破壊！',
    'seesaw->launch': 'シーソー打ち上げ！',
    _fallback: '連鎖発動！',
  },
  en: {
    'switch->domino': 'SWITCH CHAIN!',
    'switch->collapse': 'ICE COLLAPSE CHAIN!',
    'switch->spawner': 'ICICLE DROP CHAIN!',
    'boulder->domino': 'BOULDER DOMINO!',
    'snowball->domino': 'SNOWBALL DOMINO!',
    'cannonball->explosion': 'CANNONBALL BLAST!',
    'chainBarrel->explosion': 'CHAIN EXPLOSION!',
    'deadTouch->explosion': 'KEG DETONATION!',
    'hammer->collapse': 'HAMMER FLOOR SMASH!',
    'seesaw->launch': 'SEESAW LAUNCH!',
    _fallback: 'CHAIN TRIGGERED!',
  },
  es: {
    'switch->domino': '¡CADENA DE BOTÓN!',
    'switch->collapse': '¡HIELO ROTO!',
    'switch->spawner': '¡LLUVIA HELADA!',
    'boulder->domino': '¡DOMINÓ DE ROCA!',
    'snowball->domino': '¡DOMINÓ DE NIEVE!',
    'cannonball->explosion': '¡CAÑONAZO BOOM!',
    'chainBarrel->explosion': '¡EXPLOSIÓN EN CADENA!',
    'deadTouch->explosion': '¡BARRIL DETONADO!',
    'hammer->collapse': '¡SUELO DESTROZADO!',
    'seesaw->launch': '¡CATAPULTA!',
    _fallback: '¡CADENA!',
  },
  'pt-BR': {
    'switch->domino': 'CADEIA DE BOTÃO!',
    'switch->collapse': 'GELO QUEBRADO!',
    'switch->spawner': 'CHUVA GELADA!',
    'boulder->domino': 'DOMINÓ DE PEDRA!',
    'snowball->domino': 'DOMINÓ DE NEVE!',
    'cannonball->explosion': 'EXPLOSÃO DE CANHÃO!',
    'chainBarrel->explosion': 'EXPLOSÃO EM CADEIA!',
    'deadTouch->explosion': 'BARRIL DETONADO!',
    'hammer->collapse': 'PISO DESTRUÍDO!',
    'seesaw->launch': 'CATAPULTA!',
    _fallback: 'CADEIA!',
  },
  'zh-TW': {
    'switch->domino': '開關連鎖！',
    'switch->collapse': '冰面崩塌連鎖！',
    'switch->spawner': '冰柱墜落連鎖！',
    'boulder->domino': '巨岩骨牌連鎖！',
    'snowball->domino': '雪球骨牌連鎖！',
    'cannonball->explosion': '砲彈直擊大爆炸！',
    'chainBarrel->explosion': '引爆連鎖！',
    'deadTouch->explosion': '火藥桶引爆！',
    'hammer->collapse': '巨鎚砸毀地板！',
    'seesaw->launch': '蹺蹺板彈飛！',
    _fallback: '連鎖發動！',
  },
  'ko-KR': {
    'switch->domino': '스위치 연쇄!',
    'switch->collapse': '빙판 붕괴 연쇄!',
    'switch->spawner': '고드름 낙하 연쇄!',
    'boulder->domino': '거대 바위 도미노!',
    'snowball->domino': '눈덩이 도미노!',
    'cannonball->explosion': '포탄 직격 대폭발!',
    'chainBarrel->explosion': '유폭 연쇄!',
    'deadTouch->explosion': '화약통 기폭!',
    'hammer->collapse': '망치 바닥 파괴!',
    'seesaw->launch': '시소 발사!',
    _fallback: '연쇄 발동!',
  },
};

const REASONS = {
  ja: {
    spike: '地面のトゲに触れた。',
    pit: '落とし穴に落ちた。',
    deck: '崩れた甲板の隙間へ落ちた。',
    lava: '溶岩の裂け目に落ちた。',
    collapse: '崩落した床から落ちた。',
    roof: '頭上のトゲにぶつかった。',
    blade: '頭上の回転刃に切り裂かれた。',
    gear: '巨大な歯車に巻き込まれた。',
    low: '低い障害物にぶつかった。',
    wall: '段差を越えられなかった。',
    pulse: '飛び出した槍に触れた。',
    press: '落下してきた石柱に押し潰された。',
    pendulum: '振り子の罠に巻き込まれた。',
    hammer: '振り子ハンマーに吹き飛ばされた。',
    firebar: '回転する火炎棒に焼かれた。',
    chomp: '食虫植物に噛みつかれた。',
    snake: '地中から飛び出した巨大蛇に噛まれた。',
    hand: '地中から伸びた巨大な手に捕まった。',
    mimic: '宝箱に化けたミミックに噛みつかれた。',
    flame: '噴き上がる火柱に焼かれた。',
    lavaWave: '押し寄せる溶岩の波に飲まれた。',
    arrow: '前方から飛来した矢に射抜かれた。',
    poisonArrow: '飛来した毒矢に当たった。',
    spear: '水平に飛来した槍に貫かれた。',
    axe: '飛来した戦斧に当たった。',
    boomerang: '往復する巨大ブーメランに当たった。',
    cannonball: '飛来した砲弾に吹き飛ばされた。',
    fireball: '飛来した火の玉に焼かれた。',
    boulder: '転がる大岩に轢かれた。',
    ironBall: '跳ねる鉄球に叩き潰された。',
    barrel: '転がる大樽に巻き込まれた。',
    snowball: '転がる巨大雪玉に飲み込まれた。',
    skull: '跳ねる骸骨の頭にぶつかった。',
    lavaBall: '弾む溶岩弾に直撃した。',
    rock: '上空からの落石に当たった。',
    icicle: '降り注ぐ氷柱に貫かれた。',
    arrowRain: '矢の雨に射抜かれた。',
    statue: '落下した石像に押し潰された。',
    ember: '溶岩弾の雨に焼かれた。',
    lightning: '落雷に打たれた。',
    ghostSwarm: '波打つ幽霊の群れに取り憑かれた。',
    domino: '倒れてきたドミノ石柱に押し潰された。',
    explosion: '樽の爆発に巻き込まれた。',
    barrelBomb: '爆発する樽に巻き込まれた。',
    remaining: '出口に着いたが、死者が生き残っていた。',
  },
  en: {
    spike: 'Stepped right onto the floor spikes.',
    pit: 'Tumbled straight into a pitfall.',
    deck: 'Dropped through the broken ship deck.',
    lava: 'Plunged into a glowing lava chasm.',
    collapse: 'Fell through a crumbling floor.',
    roof: 'Slammed into the ceiling spikes.',
    blade: 'Sliced up by an overhead spinning blade.',
    gear: 'Got chewed up by a giant gear.',
    low: 'Tripped over a low obstacle.',
    wall: 'Failed to clear the stone ledge.',
    pulse: 'Skewered by a pop-up floor spear.',
    press: 'Flattened by a falling stone crusher.',
    pendulum: 'Clobbered by a swinging pendulum.',
    hammer: 'Sent flying by a swinging hammer.',
    firebar: 'Roasted by a spinning fire bar.',
    chomp: 'Chomped by a man-eating plant.',
    snake: 'Bitten by a giant ambush snake.',
    hand: 'Snatched by a giant skeletal hand.',
    mimic: 'Bitten by a sneaky treasure mimic.',
    flame: 'Scorched by a roaring flame pillar.',
    lavaWave: 'Swallowed by a surging lava wave.',
    arrow: 'Shot down by an incoming arrow.',
    poisonArrow: 'Clipped by a flying poison arrow.',
    spear: 'Skewered by a flying spear.',
    axe: 'Struck by a hurled battle axe.',
    boomerang: 'Smacked by a returning giant boomerang.',
    cannonball: 'Blasted away by a cannonball.',
    fireball: 'Singed by an incoming fireball.',
    boulder: 'Run over by a rolling boulder.',
    ironBall: 'Smashed by a bouncing iron ball.',
    barrel: 'Bowled over by a rolling barrel.',
    snowball: 'Swallowed by a giant rolling snowball.',
    skull: 'Bonked by a bouncing skull.',
    lavaBall: 'Direct hit from a bouncing magma shot.',
    rock: 'Crushed by a falling rock.',
    icicle: 'Skewered by a falling icicle.',
    arrowRain: 'Caught in a rain of arrows.',
    statue: 'Squashed by a falling stone statue.',
    ember: 'Scorched by raining magma shots.',
    lightning: 'Zapped by a bolt of lightning.',
    ghostSwarm: 'Haunted by a swooping ghost swarm.',
    domino: 'Flattened by a toppling domino pillar.',
    explosion: 'Caught in a powder keg blast.',
    barrelBomb: 'Blown up by an exploding keg.',
    remaining: 'Reached the exit — but some of the dead are still standing!',
  },
  es: {
    spike: 'Pisó de lleno los pinchos del suelo.',
    pit: 'Cayó de cabeza en un foso.',
    deck: 'Se hundió por la cubierta rota.',
    lava: 'Cayó directo a una grieta de lava.',
    collapse: 'Se desplomó por el suelo frágil.',
    roof: 'Se estrelló contra los pinchos del techo.',
    blade: 'Cortado por una sierra giratoria.',
    gear: 'Atrapado en un engranaje gigante.',
    low: 'Tropezó con un obstáculo bajo.',
    wall: 'No logró saltar el muro.',
    pulse: 'Ensartado por una lanza del suelo.',
    press: 'Aplastado por un pilar prensa.',
    pendulum: 'Golpeado por un péndulo.',
    hammer: 'Lanzado por los aires por un martillo.',
    firebar: 'Tostado por una barra de fuego.',
    chomp: 'Mordido por una planta carnívora.',
    snake: 'Mordido por una serpiente gigante.',
    hand: 'Atrapado por una mano esquelética.',
    mimic: 'Mordido por un cofre mímico.',
    flame: 'Chamuscado por un pilar de llamas.',
    lavaWave: 'Arrasado por una ola de lava.',
    arrow: 'Atravesado por una flecha.',
    poisonArrow: 'Alcanzado por una flecha venenosa.',
    spear: 'Ensartado por una lanza voladora.',
    axe: 'Golpeado por un hacha de guerra.',
    boomerang: 'Noqueado por un bumerán gigante.',
    cannonball: 'Volado por una bala de cañón.',
    fireball: 'Quemado por una bola de fuego.',
    boulder: 'Atropellado por una roca rodante.',
    ironBall: 'Aplastado por una bola de hierro.',
    barrel: 'Arrollado por un barril rodante.',
    snowball: 'Tragado por una bola de nieve gigante.',
    skull: 'Golpeado por una calavera saltarina.',
    lavaBall: 'Impacto directo de una bola de magma.',
    rock: 'Aplastado por una roca que caía.',
    icicle: 'Atravesado por un carámbano.',
    arrowRain: 'Atrapado en una lluvia de flechas.',
    statue: 'Aplastado por una estatua caída.',
    ember: 'Quemado por una lluvia de magma.',
    lightning: 'Frito por un rayo.',
    ghostSwarm: 'Poseído por un enjambre fantasma.',
    domino: 'Aplastado por un pilar dominó.',
    explosion: 'Atrapado en la explosión de un barril.',
    barrelBomb: 'Volado por un barril explosivo.',
    remaining: '¡Llegó a la salida, pero aún quedan muertos en pie!',
  },
  'pt-BR': {
    spike: 'Pisou em cheio nos espinhos do chão.',
    pit: 'Caiu direto em um buraco.',
    deck: 'Caiu pelo convés quebrado.',
    lava: 'Mergulhou em uma fenda de lava.',
    collapse: 'Caiu pelo piso frágil que desabou.',
    roof: 'Bateu nos espinhos do teto.',
    blade: 'Cortado por uma serra giratória.',
    gear: 'Pego por uma engrenagem gigante.',
    low: 'Tropeçou em um obstáculo baixo.',
    wall: 'Não conseguiu passar pela mureta.',
    pulse: 'Atingido por uma lança do chão.',
    press: 'Esmagado por um pilar prensa.',
    pendulum: 'Acertado por um pêndulo.',
    hammer: 'Arremessado por um martelo pêndulo.',
    firebar: 'Tostado por uma barra de fogo.',
    chomp: 'Mordido por uma planta carnívora.',
    snake: 'Picado por uma cobra gigante.',
    hand: 'Agarrado por uma mão esquelética.',
    mimic: 'Mordido por um baú mímico.',
    flame: 'Chamuscado por um pilar de fogo.',
    lavaWave: 'Engolido por uma onda de lava.',
    arrow: 'Acertado por uma flecha.',
    poisonArrow: 'Atingido por uma flecha venenosa.',
    spear: 'Atravessado por uma lança voadora.',
    axe: 'Acertado por um machado de guerra.',
    boomerang: 'Nocauteado por um bumerangue gigante.',
    cannonball: 'Explodido por uma bala de canhão.',
    fireball: 'Queimado por uma bola de fogo.',
    boulder: 'Atropelado por uma pedra rolante.',
    ironBall: 'Esmagado por uma bola de ferro.',
    barrel: 'Derrubado por um barril rolante.',
    snowball: 'Engolido por uma bola de neve gigante.',
    skull: 'Acertado por uma caveira saltitante.',
    lavaBall: 'Acerto direto de uma bola de magma.',
    rock: 'Esmagado por uma pedra que caiu.',
    icicle: 'Atingido por uma estalactite de gelo.',
    arrowRain: 'Pego por uma chuva de flechas.',
    statue: 'Esmagado por uma estátua caída.',
    ember: 'Queimado por uma chuva de magma.',
    lightning: 'Frito por um raio.',
    ghostSwarm: 'Assombrado por um bando fantasma.',
    domino: 'Esmagado por um pilar dominó.',
    explosion: 'Pego na explosão de um barril.',
    barrelBomb: 'Explodido por um barril de pólvora.',
    remaining: 'Chegou à saída, mas ainda há mortos de pé!',
  },
  'zh-TW': {
    spike: '踩到了地面尖刺。',
    pit: '掉進了陷阱坑。',
    deck: '從破損甲板的縫隙掉了下去。',
    lava: '掉進了滾燙的熔岩裂縫。',
    collapse: '從崩塌的地板掉了下去。',
    roof: '撞到了頭頂尖刺。',
    blade: '被頭頂的旋轉刀刃切傷了。',
    gear: '被巨大的齒輪捲進去了。',
    low: '撞到了低矮的障礙物。',
    wall: '沒能躍過石階。',
    pulse: '碰到了突然刺出的地板長槍。',
    press: '被墜落的壓頂石柱壓扁了。',
    pendulum: '被擺錘陷阱掃中了。',
    hammer: '被擺錘巨鎚轟飛了。',
    firebar: '被旋轉火炎棒燒到了。',
    chomp: '被食人花咬中了。',
    snake: '被從地底竄出的巨蛇咬傷了。',
    hand: '被從地底伸出的巨大骨手抓住了。',
    mimic: '被偽裝成寶箱的寶箱怪咬中了。',
    flame: '被噴湧而出的火柱燒傷了。',
    lavaWave: '被席捲而來的熔岩浪潮吞噬了。',
    arrow: '被迎面飛來的箭矢射中了。',
    poisonArrow: '被飛來的毒箭擊中了。',
    spear: '被水平飛來的長槍貫穿了。',
    axe: '被飛來的戰斧砸中了。',
    boomerang: '被來回飛舞的巨大迴力鏢打中了。',
    cannonball: '被飛來的砲彈炸飛了。',
    fireball: '被飛來的火球燒中了。',
    boulder: '被滾動的巨岩輾過了。',
    ironBall: '被彈跳的鐵球砸扁了。',
    barrel: '被滾動的木桶撞飛了。',
    snowball: '被滾動的巨大雪球捲進去了。',
    skull: '撞上了彈跳的骷髏頭。',
    lavaBall: '被彈跳的熔岩彈直接擊中了。',
    rock: '被高空落下的落石砸中了。',
    icicle: '被墜落的冰柱貫穿了。',
    arrowRain: '被漫天箭雨射中了。',
    statue: '被墜落的石像壓扁了。',
    ember: '被傾瀉而下的熔岩彈雨燒傷了。',
    lightning: '被落雷劈中了。',
    ghostSwarm: '被蜂擁而至的幽靈群纏上了。',
    domino: '被倒塌的骨牌石柱壓扁了。',
    explosion: '被捲進了木桶大爆炸。',
    barrelBomb: '被炸藥桶的爆炸波及了。',
    remaining: '雖然跑到了出口，但還有亡靈沒解決！',
  },
  'ko-KR': {
    spike: '바닥 가시에 찔렸다.',
    pit: '함정 구덩이에 빠졌다.',
    deck: '부서진 갑판 틈새로 떨어졌다.',
    lava: '용암 틈새로 떨어졌다.',
    collapse: '무너진 바닥에서 떨어졌다.',
    roof: '천장 가시에 부딪혔다.',
    blade: '천장의 회전 톱날에 베였다.',
    gear: '거대한 톱니바퀴에 휘말렸다.',
    low: '낮은 장애물에 부딪혔다.',
    wall: '돌턱을 넘지 못했다.',
    pulse: '튀어나온 바닥 창에 찔렸다.',
    press: '떨어지는 돌기둥에 깔렸다.',
    pendulum: '진자 함정에 휘말렸다.',
    hammer: '진자 망치에 날아가 버렸다.',
    firebar: '회전하는 화염봉에 불탔다.',
    chomp: '식인 식물에게 물렸다.',
    snake: '땅속에서 튀어나온 거대 뱀에게 물렸다.',
    hand: '땅속에서 뻗어 나온 거대 해골 손에 붙잡혔다.',
    mimic: '보물 상자로 위장한 미믹에게 물렸다.',
    flame: '치솟는 불기둥에 불탔다.',
    lavaWave: '밀려오는 용암 파도에 휩쓸렸다.',
    arrow: '앞에서 날아온 화살에 맞았다.',
    poisonArrow: '날아온 독화살에 맞았다.',
    spear: '수평으로 날아온 창에 꿰뚫렸다.',
    axe: '날아온 전투 도끼에 맞았다.',
    boomerang: '왕복하는 거대 부메랑에 맞았다.',
    cannonball: '날아온 포탄에 날아가 버렸다.',
    fireball: '날아온 화염구에 불탔다.',
    boulder: '굴러오는 거대 바위에 깔렸다.',
    ironBall: '튀어 오는 철구에 짓눌렸다.',
    barrel: '굴러오는 통에 휘말렸다.',
    snowball: '굴러오는 거대 눈덩이에 휩쓸렸다.',
    skull: '튀는 해골 머리에 부딪혔다.',
    lavaBall: '튀는 용암탄에 직격당했다.',
    rock: '위에서 떨어진 낙석에 맞았다.',
    icicle: '쏟아지는 고드름에 꿰뚫렸다.',
    arrowRain: '화살비에 꿰뚫렸다.',
    statue: '떨어진 석상에 깔렸다.',
    ember: '쏟아지는 용암탄 비에 불탔다.',
    lightning: '낙뢰에 맞았다.',
    ghostSwarm: '몰려오는 유령 떼에 씌었다.',
    domino: '쓰러진 도미노 돌기둥에 깔렸다.',
    explosion: '통 폭발에 휘말렸다.',
    barrelBomb: '폭발 통에 휘말렸다.',
    remaining: '출구에 도착했지만, 아직 망자가 살아남아 있었다!',
  },
};

const loc = () => UI_LOCALES[getLang()] || UI_LOCALES.ja;

export const ui = {
  version: 'Ver.10.0',
  edition: 'GAME JAM EDITION',
  genre: 'Ver.10.0 GAME JAM EDITION',
  credit: 'Developed by Tovrinea Studio',
  copyright: '© 2026 Tovrinea Studio',

  get title() { return loc().title; },
  get genreLabel() { return loc().genreLabel; },
  get hook() { return loc().hook; },
  get start() { return loc().start; },
  get resume() { return loc().resume; },
  get run() { return loc().run; },
  get retry() { return loc().retry; },
  get retryWait() { return loc().retryWait; },
  get next() { return loc().next; },
  get nextVault() { return loc().nextVault; },
  get back() { return loc().back; },
  get clear() { return loc().clear; },
  get failed() { return loc().failed; },
  get ending() { return loc().ending; },
  get pauseTitle() { return loc().pauseTitle; },
  get pauseStory() { return loc().pauseStory; },
  get resumePlay() { return loc().resumePlay; },
  get grimCatchphrase() { return loc().grimCatchphrase; },
  get epilogue() { return loc().epilogue; },
  get tip() { return loc().tip; },
  get jump() { return loc().jump; },
  get airborne() { return loc().airborne; },
  get buffered() { return loc().buffered; },
  get landed() { return loc().landed; },
  get allDefeated() { return loc().allDefeated; },
  get replay() { return loc().replay; },
  get reasons() { return REASONS[getLang()] || REASONS.ja; },

  lastOne(name) {
    const label = tActorName(name);
    if (isEn()) return `1 LEFT! FINISH ${label}!`;
    if (isEs()) return `¡QUEDA 1! ¡REMATA A ${label}!`;
    if (isPtBr()) return `FALTA 1! ACABE COM ${label}!`;
    if (isZhTw()) return `剩最後 1 隻！解決 ${label}！`;
    if (isKoKr()) return `마지막 1체! ${label} 처치하라!`;
    return `あと1体！ ${label} を仕留めろ！`;
  },

  chainLabel(type) {
    const map = CHAIN_LABELS[getLang()] || CHAIN_LABELS.ja;
    return map[type] || map._fallback;
  },

  resumeAt(index, name) {
    if (isEn()) return `Resume at ${ui.stage(index)} · ${name}`;
    if (isEs()) return `Seguir en ${ui.stage(index)} · ${name}`;
    if (isPtBr()) return `Retomar em ${ui.stage(index)} · ${name}`;
    if (isZhTw()) return `接續進度　${ui.stage(index)}‧${name}`;
    if (isKoKr()) return `이어하기 지점　${ui.stage(index)} · ${name}`;
    return '再開地点　' + ui.stage(index) + '・' + name;
  },

  progress(cleared, total) {
    if (isEn()) return `Cleared ${cleared} / ${total}`;
    if (isEs()) return `Completados ${cleared} / ${total}`;
    if (isPtBr()) return `Concluídas ${cleared} / ${total}`;
    if (isZhTw()) return `已通關 ${cleared} / ${total}`;
    if (isKoKr()) return `클리어 ${cleared} / ${total}`;
    return 'クリア済み ' + cleared + ' / ' + total;
  },

  loot(name) {
    if (isEn()) return `RELIC: ${name}`;
    if (isEs()) return `RELIQUIA: ${name}`;
    if (isPtBr()) return `RELÍQUIA: ${name}`;
    if (isZhTw()) return `寶藏　${name}`;
    if (isKoKr()) return `보물　${name}`;
    return '財宝　' + name;
  },

  relicProgress(collected, total) {
    if (isEn()) return `Relics ${collected}/${total}`;
    if (isEs()) return `Reliquias ${collected}/${total}`;
    if (isPtBr()) return `Relíquias ${collected}/${total}`;
    if (isZhTw()) return `傳說寶藏 ${collected}/${total}`;
    if (isKoKr()) return `전설의 보물 ${collected}/${total}`;
    return `伝説の財宝 ${collected}/${total}`;
  },

  stage(index) {
    return index === 7 ? 'FINAL STAGE' : 'STAGE ' + String(index + 1).padStart(2, '0');
  },

  totalDefeated(defeated, total) {
    if (isEn()) return `Defeated ${defeated} / ${total}`;
    if (isEs()) return `Derrotados ${defeated} / ${total}`;
    if (isPtBr()) return `Derrotados ${defeated} / ${total}`;
    if (isZhTw()) return `已擊退 ${defeated} / ${total} 隻`;
    if (isKoKr()) return `격퇴 ${defeated} / ${total}체`;
    return `撃退 ${defeated} / ${total}体`;
  },

  multiDefeat(count, causeLabel = '') {
    const label = tTrapLabel(causeLabel);
    if (isEn()) {
      if (count >= 2) {
        const prefix = count === 2 ? 'DOUBLE KO!!' : count === 3 ? 'TRIPLE KO!!' : `MULTI KO ×${count}!!`;
        return label ? `${prefix} (${label})` : prefix;
      }
      return label ? `${label} KO!` : 'KO!';
    }
    if (isEs()) {
      if (count >= 2) {
        const prefix = count === 2 ? '¡DOBLE KO!!' : count === 3 ? '¡TRIPLE KO!!' : `¡MULTI KO ×${count}!!`;
        return label ? `${prefix} (${label})` : prefix;
      }
      return label ? `¡KO: ${label}!` : '¡KO!';
    }
    if (isPtBr()) {
      if (count >= 2) {
        const prefix = count === 2 ? 'KO DUPLO!!' : count === 3 ? 'KO TRIPLO!!' : `MULTI KO ×${count}!!`;
        return label ? `${prefix} (${label})` : prefix;
      }
      return label ? `KO: ${label}!` : 'KO!';
    }
    if (isZhTw()) {
      if (count >= 2) return label ? `同時擊退 ${count} 隻!!（${label}）` : `同時擊退 ${count} 隻!!`;
      return label ? `${label}擊破！` : '擊退！';
    }
    if (isKoKr()) {
      if (count >= 2) return label ? `동시 격퇴 ${count}체!! (${label})` : `동시 격퇴 ${count}체!!`;
      return label ? `${label} 격파!` : '격퇴!';
    }
    if (count >= 2) return label ? `同時撃退 ${count}体!!（${label}）` : `同時撃退 ${count}体!!`;
    return label ? `${label}で撃破！` : '撃退！';
  },

  finalKillSub(label, actorName, chainType = null) {
    const tLabel = tTrapLabel(label);
    const tActor = tActorName(actorName);
    if (isEn()) {
      if (chainType) return `KO by ${tLabel}! (${ui.chainLabel(chainType)} · ${tActor})`;
      return `KO by ${tLabel}! (${tActor})`;
    }
    if (isEs()) {
      if (chainType) return `¡KO por ${tLabel}! (${ui.chainLabel(chainType)} · ${tActor})`;
      return `¡KO por ${tLabel}! (${tActor})`;
    }
    if (isPtBr()) {
      if (chainType) return `KO por ${tLabel}! (${ui.chainLabel(chainType)} · ${tActor})`;
      return `KO por ${tLabel}! (${tActor})`;
    }
    if (isZhTw()) {
      if (chainType) return `${tLabel}擊破！（${ui.chainLabel(chainType)}‧${tActor}）`;
      return `${tLabel}擊破！（${tActor}）`;
    }
    if (isKoKr()) {
      if (chainType) return `${tLabel} 격파! (${ui.chainLabel(chainType)} · ${tActor})`;
      return `${tLabel} 격파! (${tActor})`;
    }
    if (chainType) return `${tLabel}で撃破！（${ui.chainLabel(chainType)}・${tActor}）`;
    return `${tLabel}で撃破！（${tActor}）`;
  },

  hintAction(kind) {
    if (isEn()) {
      return {
        overhead: 'jump after it passes',
        switch: 'step — no jump',
        ground: 'jump early',
      }[kind] || 'try another angle';
    }
    if (isEs()) {
      return {
        overhead: 'salta tras pasar',
        switch: 'pisa sin saltar',
        ground: 'salta antes',
      }[kind] || 'prueba otro tiempo';
    }
    if (isPtBr()) {
      return {
        overhead: 'pule após passar',
        switch: 'pise sem pular',
        ground: 'pule antes',
      }[kind] || 'tente outro tempo';
    }
    if (isZhTw()) {
      return {
        overhead: '通過後再跳',
        switch: '別跳直接踩',
        ground: '提早起跳',
      }[kind] || '換個時機試試';
    }
    if (isKoKr()) {
      return {
        overhead: '지나간 뒤 점프',
        switch: '뛰지 말고 밟기',
        ground: '일찍 점프',
      }[kind] || '타이밍 조절';
    }
    return {
      overhead: '通過後に跳ぶ',
      switch: '跳ばずに踏む',
      ground: '早跳び狙い',
    }[kind] || '狙い直し';
  },

  damageCombo(count) {
    if (isEn()) return count >= 2 ? `${count}x HIT COMBO!` : '1 HIT!';
    if (isEs()) return count >= 2 ? `¡COMBO ×${count}!` : '¡1 GOLPE!';
    if (isPtBr()) return count >= 2 ? `COMBO ×${count}!` : '1 GOLPE!';
    if (isZhTw()) return count >= 2 ? `${count} 連擊！` : '1 HIT!';
    if (isKoKr()) return count >= 2 ? `${count}연속 HIT!` : '1 HIT!';
    return count >= 2 ? `${count}連続 HIT!` : '1 HIT!';
  },

  tally(count, totalHp) {
    if (isEn()) return `${count} ${count === 1 ? 'Pursuer' : 'Pursuers'} / ${totalHp} Total HP`;
    if (isEs()) return `${count} ${count === 1 ? 'Perseguidor' : 'Perseguidores'} / ${totalHp} HP`;
    if (isPtBr()) return `${count} ${count === 1 ? 'Perseguidor' : 'Perseguidores'} / ${totalHp} HP`;
    if (isZhTw()) return `追擊亡靈 ${count} 隻 / 總計 HP ${totalHp}`;
    if (isKoKr()) return `추적자 ${count}체 / 총 HP ${totalHp}`;
    return `追跡者 ${count} 体 / 合計HP ${totalHp}`;
  },

  formatDebrief(summary) {
    if (isEn()) {
      const lines = [REASONS.en[summary.cause] || 'Got caught in a trap.'];
      const remList = summary.survivors
        .slice(0, 3)
        .map(s => `${tActorName(s.name)} (♥${s.hp}/${s.maxHp})`)
        .join(', ');
      const moreCount = summary.survivors.length - 3;
      const more = moreCount > 0 ? ` +${moreCount} more` : '';

      if (summary.cause === 'remaining') {
        lines.push(`Still standing: ${remList}${more} (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const hitLocs = summary.recentHits.map(h => `${h.pct}% ${tTrapLabel(h.label)}`).join(' / ');
          lines.push(`Hits landed: ${summary.hitCount} (Recent: ${hitLocs})`);
        } else {
          lines.push("Hits landed: 0 (Dodging alone won't stop the dead!)");
        }
        const passed = [];
        for (const s of summary.survivors) {
          for (const t of s.passedTraps) {
            const action =
              t.hintKind === 'overhead'
                ? ' (jump after it passes)'
                : t.hintKind === 'ground'
                  ? ' (jump early)'
                  : '';
            const text = `${t.pct}% ${tTrapLabel(t.label)}${action}`;
            if (!passed.includes(text)) passed.push(text);
          }
        }
        if (passed.length) {
          lines.push(`Missed traps: ${passed.slice(-2).join(' / ')}`);
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`${n} unpressed floor ${n === 1 ? 'switch' : 'switches'} (run over it to trigger a chain behind you)`);
        }
      } else {
        const rem = summary.remainingCount;
        lines.push(`Progress ${summary.progressPct}% / ${rem} dead left (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const lastHit = summary.recentHits[summary.recentHits.length - 1];
          lines.push(`Hits landed: ${summary.hitCount} (Last: ${lastHit.pct}% ${tTrapLabel(lastHit.label)})`);
        } else if (summary.progressPct >= 20) {
          lines.push('Hits landed: 0 (Try floor switches, early jumps, or high traps!)');
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`Jumped over ${n} floor ${n === 1 ? 'switch' : 'switches'} (stay grounded to press)`);
        }
      }
      return lines.join('\n');
    }

    if (isEs()) {
      const lines = [REASONS.es[summary.cause] || 'Cayó en una trampa.'];
      const remList = summary.survivors
        .slice(0, 3)
        .map(s => `${tActorName(s.name)} (♥${s.hp}/${s.maxHp})`)
        .join(', ');
      const moreCount = summary.survivors.length - 3;
      const more = moreCount > 0 ? ` +${moreCount} más` : '';

      if (summary.cause === 'remaining') {
        lines.push(`En pie: ${remList}${more} (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const hitLocs = summary.recentHits.map(h => `${h.pct}% ${tTrapLabel(h.label)}`).join(' / ');
          lines.push(`Golpes: ${summary.hitCount} (Últimos: ${hitLocs})`);
        } else {
          lines.push('Golpes: 0 (¡Solo esquivar no detiene a los muertos!)');
        }
        const passed = [];
        for (const s of summary.survivors) {
          for (const t of s.passedTraps) {
            const action =
              t.hintKind === 'overhead'
                ? ' (salta tras pasar)'
                : t.hintKind === 'ground'
                  ? ' (salta antes)'
                  : '';
            const text = `${t.pct}% ${tTrapLabel(t.label)}${action}`;
            if (!passed.includes(text)) passed.push(text);
          }
        }
        if (passed.length) {
          lines.push(`Trampas falladas: ${passed.slice(-2).join(' / ')}`);
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`${n} ${n === 1 ? 'interruptor sin pisar' : 'interruptores sin pisar'} (písalo para activar una cadena atrás)`);
        }
      } else {
        const rem = summary.remainingCount;
        lines.push(`Avance ${summary.progressPct}% / ${rem} ${rem === 1 ? 'muerto' : 'muertos'} (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const lastHit = summary.recentHits[summary.recentHits.length - 1];
          lines.push(`Golpes: ${summary.hitCount} (Último: ${lastHit.pct}% ${tTrapLabel(lastHit.label)})`);
        } else if (summary.progressPct >= 20) {
          lines.push('Golpes: 0 (¡Usa interruptores, saltos tempranos o trampas altas!)');
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`Saltaste ${n} ${n === 1 ? 'interruptor' : 'interruptores'} (corre por el suelo para pisarlo)`);
        }
      }
      return lines.join('\n');
    }

    if (isPtBr()) {
      const lines = [REASONS['pt-BR'][summary.cause] || 'Caiu em uma armadilha.'];
      const remList = summary.survivors
        .slice(0, 3)
        .map(s => `${tActorName(s.name)} (♥${s.hp}/${s.maxHp})`)
        .join(', ');
      const moreCount = summary.survivors.length - 3;
      const more = moreCount > 0 ? ` +${moreCount} mais` : '';

      if (summary.cause === 'remaining') {
        lines.push(`De pé: ${remList}${more} (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const hitLocs = summary.recentHits.map(h => `${h.pct}% ${tTrapLabel(h.label)}`).join(' / ');
          lines.push(`Acertos: ${summary.hitCount} (Recentes: ${hitLocs})`);
        } else {
          lines.push('Acertos: 0 (Só desviar não derruba os mortos!)');
        }
        const passed = [];
        for (const s of summary.survivors) {
          for (const t of s.passedTraps) {
            const action =
              t.hintKind === 'overhead'
                ? ' (pule após passar)'
                : t.hintKind === 'ground'
                  ? ' (pule antes)'
                  : '';
            const text = `${t.pct}% ${tTrapLabel(t.label)}${action}`;
            if (!passed.includes(text)) passed.push(text);
          }
        }
        if (passed.length) {
          lines.push(`Armadilhas perdidas: ${passed.slice(-2).join(' / ')}`);
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`${n} ${n === 1 ? 'botão não pisado' : 'botões não pisados'} (passe por cima para ativar uma cadeia atrás)`);
        }
      } else {
        const rem = summary.remainingCount;
        lines.push(`Avanço ${summary.progressPct}% / ${rem} ${rem === 1 ? 'morto' : 'mortos'} (HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const lastHit = summary.recentHits[summary.recentHits.length - 1];
          lines.push(`Acertos: ${summary.hitCount} (Último: ${lastHit.pct}% ${tTrapLabel(lastHit.label)})`);
        } else if (summary.progressPct >= 20) {
          lines.push('Acertos: 0 (Use botões de chão, pulos antecipados ou armadilhas altas!)');
        }
        if (summary.unpressedSwitches > 0) {
          const n = summary.unpressedSwitches;
          lines.push(`Você pulou ${n} ${n === 1 ? 'botão' : 'botões'} (corra no chão para apertar)`);
        }
      }
      return lines.join('\n');
    }

    if (isZhTw()) {
      const lines = [REASONS['zh-TW'][summary.cause] || '中了陷阱！'];
      const remList = summary.survivors
        .slice(0, 3)
        .map(s => `${tActorName(s.name)}(♥${s.hp}/${s.maxHp})`)
        .join('‧');
      const more = summary.survivors.length > 3 ? ` 等共 ${summary.survivors.length} 隻` : '';

      if (summary.cause === 'remaining') {
        lines.push(`殘存：${remList}${more}（剩餘 HP ${summary.remainingHp}/${summary.totalHp}）`);
        if (summary.hitCount > 0) {
          const hitLocs = summary.recentHits.map(h => `${h.pct}% ${tTrapLabel(h.label)}`).join(' / ');
          lines.push(`造成傷害 ${summary.hitCount} 次（最近：${hitLocs}）`);
        } else {
          lines.push('造成傷害 0 次（光靠閃避無法擊倒亡靈！）');
        }
        const passed = [];
        for (const s of summary.survivors) {
          for (const t of s.passedTraps) {
            const action = t.hintKind === 'overhead' ? '（通過後再跳）' : t.hintKind === 'ground' ? '（提早起跳）' : '';
            const text = `${t.pct}% ${tTrapLabel(t.label)}${action}`;
            if (!passed.includes(text)) passed.push(text);
          }
        }
        if (passed.length) {
          lines.push(`亡靈躲過的陷阱：${passed.slice(-2).join(' / ')}`);
        }
        if (summary.unpressedSwitches > 0) {
          lines.push(`未觸發的踩踏開關 ${summary.unpressedSwitches} 處（別跳直接踩可引發後方連鎖）`);
        }
      } else {
        lines.push(`進度 ${summary.progressPct}% / 剩餘亡靈 ${summary.remainingCount} 隻（剩餘 HP ${summary.remainingHp}/${summary.totalHp}）`);
        if (summary.hitCount > 0) {
          const lastHit = summary.recentHits[summary.recentHits.length - 1];
          lines.push(`造成傷害 ${summary.hitCount} 次（最近：${lastHit.pct}% ${tTrapLabel(lastHit.label)}）`);
        } else if (summary.progressPct >= 20) {
          lines.push('造成傷害 0 次（試著善用開關、提早起跳或高空陷阱！）');
        }
        if (summary.unpressedSwitches > 0) {
          lines.push(`跳過的踩踏開關 ${summary.unpressedSwitches} 處（留在地面即可踩踏觸發）`);
        }
      }
      return lines.join('\n');
    }

    if (isKoKr()) {
      const lines = [REASONS['ko-KR'][summary.cause] || '함정에 걸리고 말았다.'];
      const remList = summary.survivors
        .slice(0, 3)
        .map(s => `${tActorName(s.name)}(♥${s.hp}/${s.maxHp})`)
        .join(' · ');
      const more = summary.survivors.length > 3 ? ` 외 ${summary.survivors.length - 3}체` : '';

      if (summary.cause === 'remaining') {
        lines.push(`생존: ${remList}${more} (남은 HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const hitLocs = summary.recentHits.map(h => `${h.pct}% ${tTrapLabel(h.label)}`).join(' / ');
          lines.push(`가한 피해 ${summary.hitCount}회 (최근: ${hitLocs})`);
        } else {
          lines.push('가한 피해 0회 (피하기만 해서는 망자를 쓰러뜨릴 수 없다!)');
        }
        const passed = [];
        for (const s of summary.survivors) {
          for (const t of s.passedTraps) {
            const action = t.hintKind === 'overhead' ? ' (지나간 뒤 점프)' : t.hintKind === 'ground' ? ' (일찍 점프)' : '';
            const text = `${t.pct}% ${tTrapLabel(t.label)}${action}`;
            if (!passed.includes(text)) passed.push(text);
          }
        }
        if (passed.length) {
          lines.push(`망자가 지나친 함정: ${passed.slice(-2).join(' / ')}`);
        }
        if (summary.unpressedSwitches > 0) {
          lines.push(`미작동 발판 스위치 ${summary.unpressedSwitches}곳 (뛰지 않고 밟으면 뒤쪽 연쇄 발동)`);
        }
      } else {
        lines.push(`진행도 ${summary.progressPct}% / 남은 망자 ${summary.remainingCount}체 (남은 HP ${summary.remainingHp}/${summary.totalHp})`);
        if (summary.hitCount > 0) {
          const lastHit = summary.recentHits[summary.recentHits.length - 1];
          lines.push(`가한 피해 ${summary.hitCount}회 (최근: ${lastHit.pct}% ${tTrapLabel(lastHit.label)})`);
        } else if (summary.progressPct >= 20) {
          lines.push('가한 피해 0회 (스위치, 이른 점프, 공중 함정 유인을 노려 보자!)');
        }
        if (summary.unpressedSwitches > 0) {
          lines.push(`뛰어넘은 발판 스위치 ${summary.unpressedSwitches}곳 (바닥으로 지나가면 작동)`);
        }
      }
      return lines.join('\n');
    }

    const lines = [REASONS.ja[summary.cause] || '罠にかかってしまった。'];
    const remList = summary.survivors
      .slice(0, 3)
      .map(s => `${s.name}(♥${s.hp}/${s.maxHp})`)
      .join('・');
    const more = summary.survivors.length > 3 ? ` ほか${summary.survivors.length - 3}体` : '';

    if (summary.cause === 'remaining') {
      lines.push(`残存: ${remList}${more}（残HP ${summary.remainingHp}/${summary.totalHp}）`);
      if (summary.hitCount > 0) {
        const hitLocs = summary.recentHits.map(h => `${h.pct}% ${h.label}`).join(' / ');
        lines.push(`与ダメージ ${summary.hitCount}回（直近: ${hitLocs}）`);
      } else {
        lines.push('与ダメージ 0回（回避だけでは死者を削り切れない）');
      }
      const passed = [];
      for (const s of summary.survivors) {
        for (const t of s.passedTraps) {
          const action = t.hintKind === 'overhead' ? '（通過後に跳ぶ）' : t.hintKind === 'ground' ? '（早跳び狙い）' : '';
          const text = `${t.pct}% ${t.label}${action}`;
          if (!passed.includes(text)) passed.push(text);
        }
      }
      if (passed.length) {
        lines.push(`残存者が素通り: ${passed.slice(-2).join(' / ')}`);
      }
      if (summary.unpressedSwitches > 0) {
        lines.push(`未作動の床スイッチ ${summary.unpressedSwitches}箇所（跳ばずに踏むと後方へ連鎖）`);
      }
    } else {
      lines.push(`進行度 ${summary.progressPct}% / 残り死者 ${summary.remainingCount}体（残HP ${summary.remainingHp}/${summary.totalHp}）`);
      if (summary.hitCount > 0) {
        const lastHit = summary.recentHits[summary.recentHits.length - 1];
        lines.push(`与ダメージ ${summary.hitCount}回（直近: ${lastHit.pct}% ${lastHit.label}）`);
      } else if (summary.progressPct >= 20) {
        lines.push('与ダメージ 0回（スイッチ・早跳び・高空罠への誘導を試そう）');
      }
      if (summary.unpressedSwitches > 0) {
        lines.push(`跳び越えた踏みスイッチ ${summary.unpressedSwitches}箇所（地上通過で作動）`);
      }
    }
    return lines.join('\n');
  },
};
