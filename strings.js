import { getLang, isEn, isEs, isPtBr, tActorName, tTrapLabel } from './i18n.js?v=20261210-1';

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
    return '再開地点　' + ui.stage(index) + '・' + name;
  },

  progress(cleared, total) {
    if (isEn()) return `Cleared ${cleared} / ${total}`;
    if (isEs()) return `Completados ${cleared} / ${total}`;
    if (isPtBr()) return `Concluídas ${cleared} / ${total}`;
    return 'クリア済み ' + cleared + ' / ' + total;
  },

  loot(name) {
    if (isEn()) return `RELIC: ${name}`;
    if (isEs()) return `RELIQUIA: ${name}`;
    if (isPtBr()) return `RELÍQUIA: ${name}`;
    return '財宝　' + name;
  },

  relicProgress(collected, total) {
    if (isEn()) return `Relics ${collected}/${total}`;
    if (isEs()) return `Reliquias ${collected}/${total}`;
    if (isPtBr()) return `Relíquias ${collected}/${total}`;
    return `伝説の財宝 ${collected}/${total}`;
  },

  stage(index) {
    return index === 7 ? 'FINAL STAGE' : 'STAGE ' + String(index + 1).padStart(2, '0');
  },

  totalDefeated(defeated, total) {
    if (isEn()) return `Defeated ${defeated} / ${total}`;
    if (isEs()) return `Derrotados ${defeated} / ${total}`;
    if (isPtBr()) return `Derrotados ${defeated} / ${total}`;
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
    return count >= 2 ? `${count}連続 HIT!` : '1 HIT!';
  },

  tally(count, totalHp) {
    if (isEn()) return `${count} ${count === 1 ? 'Pursuer' : 'Pursuers'} / ${totalHp} Total HP`;
    if (isEs()) return `${count} ${count === 1 ? 'Perseguidor' : 'Perseguidores'} / ${totalHp} HP`;
    if (isPtBr()) return `${count} ${count === 1 ? 'Perseguidor' : 'Perseguidores'} / ${totalHp} HP`;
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
