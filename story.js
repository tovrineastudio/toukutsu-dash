// =============================================================================
// 盗掘ダッシュ！ / PROJECT GRIM Ver.10.0 — GAME JAM EDITION
// Official lore, character profile, Curse of Synchrony, 7 Sealed Relics,
// per-stage intro/clear story text (JP & EN), and ending script.
// Single source of truth for narrative text (stage order, theme keys, actors,
// HP, and loot names remain strictly owned by stages.js).
// =============================================================================
import { getLang } from './i18n.js?v=20261210-1';

export const WORLD = {
  title: '盗掘ダッシュ！',
  englishTitle: 'Tomb Dash!',
  concept:
    '欲深い墓荒らしが世界各地の古代墳墓から伝説の財宝を盗み出し、怒り狂う死者たちに追われながら、古代の呪いと危険なトラップを逆手に取って逃げ切るハイスピードなワンボタン・カートゥーンアクション。',
  protagonist: {
    name: 'グリム・バックリー',
    englishName: 'Grim Buckley',
    age: 38,
    occupation: '自称世界一のトレジャーハンター（実態は欲深い墓荒らし）',
    appearance: '小柄でずんぐりとした体型、大きな赤い鼻、無精髭、古びた探検帽とゴーグル、茶色の革製ベスト、巨大な財宝袋',
    personality: '欲深い・臆病・無計画・楽天的・少々間抜け・非常に懲りない。危険は嫌いだが黄金や宝石を見ると恐怖を忘れ、財宝だけは絶対に手放さない。機転と悪運で生き延びている。',
    dream: '莫大な財宝を手に入れ、一生働かずに暮らすこと',
    catchphrase: '「今度こそ楽な仕事だ！」',
  },
  relicsAndMap:
    'かつて世界各地の古代文明が秘密の大宝物殿を封印し、その七つの鍵を各地の墳墓の財宝に組み込んだ。グリムは遺跡で古い地図を拾うが、呪いの警告文をろくに読まずに出発した。',
  curseOfSynchrony: {
    name: '同調の呪い',
    englishName: 'The Curse of Synchrony',
    rule: '跳べば、死者も跳ぶ。',
    summary:
      '第一の財宝である呪われた黄金のスカラベに触れた瞬間に発動。盗人の跳躍と守護者たちの跳躍を強制的に同調させる古代の呪い。跳躍のみが同調対象であり、新たな封印財宝を奪うたびにその守護者へも呪いが連なっていく。',
  },
  motivation:
    '最初の墳墓で呪いの仕組みに偶然気づいたグリムは、呪いを逆手に取って死者たちを罠へ誘導できると過信。欲深さと根拠のない自信のまま、七つの財宝すべてを奪う冒険を続ける。',
  deadIncapacitation:
    'ゲーム中でHPがゼロになった死者は一時的に無力化されて追跡不能になるだけで、完全消滅するわけではない。そのため過去の主要死者たちはFINAL STAGEで再び呼び戻され、エンディングでも悔しがる姿を見せる。',
  finalVaultConvergence:
    '七つの封印財宝が揃うと秘密の大宝物殿の封印が解けると同時に最後の防衛機構が発動。強い執念を持つ八体の主要死者（黄金のスカラベに結びつくファラオとミイラの二体を含む）が呼び戻される。',
  endingResolution:
    '八体の死者を全員撃退して出口へ到達すると防衛機構は停止し、同調の呪いは解除される。グリムは莫大な財宝を手に入れるが、財宝の山には別の呪われた頭蓋骨が紛れ込んでいた。',
};

const TITLE_COPY_LOCALES = {
  ja: {
    main: '跳べば、死者も跳ぶ。',
    sub: '避けた罠に、敵だけを誘い込め。七つの伝説の財宝を奪い、怒り狂う死者たちを罠へ落として逃げ切れ！',
  },
  en: {
    main: 'You Jump. The Dead Jump.',
    sub: 'Dodge the traps. Make the dead fall for them. Snatch seven legendary relics and lure the furious dead straight into doom!',
  },
  es: {
    main: 'Saltas tú. Saltan los muertos.',
    sub: 'Esquiva la trampa. Haz que caigan ellos. ¡Roba siete reliquias y huye lanzando a los muertos contra las trampas!',
  },
  'pt-BR': {
    main: 'Você pula. Os mortos pulam.',
    sub: 'Desvie da armadilha. Faça eles caírem nela. Roube sete relíquias lendárias e jogue os mortos nas armadilhas para escapar!',
  },
  'zh-TW': {
    main: '你一跳，亡靈也跟著跳。',
    sub: '把敵人引進你閃過的陷阱！奪走七件傳說寶藏，將暴怒的亡靈通通送進陷阱、殺出一條逃生路！',
  },
  'ko-KR': {
    main: '네가 뛰면, 망자도 뛴다.',
    sub: '피한 함정에 적만 유인하라! 일곱 전설의 보물을 훔치고, 분노한 망자들을 함정에 빠뜨려 탈출하라!',
  },
};

export const TITLE_COPY = {
  get main() {
    return (TITLE_COPY_LOCALES[getLang()] || TITLE_COPY_LOCALES.ja).main;
  },
  get sub() {
    return (TITLE_COPY_LOCALES[getLang()] || TITLE_COPY_LOCALES.ja).sub;
  },
};

export function getTitleCopy(lang = getLang()) {
  return TITLE_COPY_LOCALES[lang] || TITLE_COPY_LOCALES.ja;
}

export const SEAL_RELIC_TOTAL = 7;

// Keyed by stage.theme from stages.js (never duplicates actors, HP, or loot names)
export const STAGE_STORIES = {
  tomb: {
    isOpening: true,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_tomb.png',
    story:
      '七つの伝説の財宝を求め、墓荒らしのグリム・バックリーは古代墳墓へ。黄金のスカラベを掴んだ瞬間、死者たちが蘇った！ しかも、グリムが跳べば死者たちも跳ぶという奇妙な呪いが発動した。',
    quote: '「今度こそ楽な仕事だ！ ……って、なんだこりゃ！？」',
    controls: 'SPACE・クリック・タップでジャンプ。死者たちも一斉に跳ぶ——避けた罠に敵だけを誘い込み、全員撃退して出口へ逃げ切れ！',
    hint: '高い矢は通過後に跳んで後方の死者を狙おう。床スイッチや大岩の連鎖も利用できる。死者の頭上のハートは耐久力だ。',
    clearStory: '呪いを逆手に取って逃げ切ったグリム。黄金のスカラベを持ち出し、早くも次の財宝へ！',
  },
  jungle: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_jungle.png',
    story:
      '呪いさえ利用すれば怖いものなし！ そう思ったグリムは密林神殿へ。翡翠の偶像を奪った途端、守護者たちと巨大な食虫植物が目を覚ました！',
    quote: '「植物まで怒るなんて聞いてないぞ！」',
    controls: null,
    hint: '流砂、石柱スイッチ、高空の毒矢を利用して死者たちの隊列を崩そう。',
    clearStory: '翡翠の偶像を持ち出すことに成功。グリムは自分を天才的な墓荒らしだと思い始めた。',
  },
  crypt: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_crypt.png',
    story:
      '古い城の地下納骨堂で黄金の聖杯を発見！ グリムが聖杯を抜き取ると、重装甲の騎士と、自分の頭を抱えた首なし騎士が立ち上がった。',
    quote: '「頭がなくても追いかけてくるのかよ！」',
    controls: null,
    hint: '床スイッチ、ハンマー、崩落足場、高空の戦斧を利用し、頑丈な騎士たちを狙い分けよう。',
    clearStory: '騎士たちを振り切り、聖杯を持ち出したグリム。財宝袋はますます重くなる。',
  },
  wreck: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_wreck.png',
    story:
      '難破船に眠る黄金の王冠を見つけたグリム。得意げに頭へ載せてみた瞬間、骸骨船長が蘇り、海賊団に猛烈な砲撃を命じた！',
    quote: '「ちょっと被ってみただけだって！」',
    controls: null,
    hint: '大砲の砲弾、爆薬樽の誘爆、シーソー甲板を利用して海賊団を撃退しよう。',
    clearStory: '黄金の王冠も財宝袋へ。グリムの欲深さには、もはや歯止めが利かない。',
  },
  palace: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_palace.png',
    story:
      '豪華な地下宮殿に忍び込んだグリムは、皇帝の翡翠の玉璽を発見。奪った途端、武将とキョンシーだけでなく、皇帝自身まで蘇った！',
    quote: '「皇帝陛下！ お話は走りながらで！」',
    controls: null,
    hint: '往復ブーメラン、罠起動スイッチ、落下石像、終盤の高空槍を利用しよう。',
    clearStory: '皇帝の怒りから逃れ、翡翠の玉璽を持ち出した。宝物殿への道は近づいている。',
  },
  ice: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_ice.png',
    story:
      '極寒の墳墓で巨大な青い宝石を発見！ グリムが凍りついた祭壇から引き抜くと、吹雪が巻き起こり、ヴァイキングの死者たちが目を覚ました。',
    quote: '「寒い！ 怖い！ でも、この宝石は渡さん！」',
    controls: null,
    hint: '滑る氷床、強風、氷柱、床スイッチ、バネ台、巨大雪玉の連鎖を利用しよう。',
    clearStory: '凍えながらも青い宝石を持ち出したグリム。地図が示す最後の財宝は、なんと冥界にあった。',
  },
  lava: {
    isOpening: false,
    isFinal: false,
    isSealRelic: true,
    recommendedArt: 'intro_lava.png',
    story:
      '最後の財宝を求め、ついに冥界へやって来たグリム。黒曜石の秘宝を掴んだ瞬間、冥界が揺れ、怒り狂う冥界の王が立ち上がった！',
    quote: '「一生遊んで暮らすためなら、地獄だって行ってやる！」',
    controls: null,
    hint: '間欠泉、回転ファイアバー、溶岩波、巨大な骸骨の手、終盤の火球を利用しよう。',
    clearStory:
      '七つの財宝が揃った！ 紫色の光が地図を照らし、秘密の大宝物殿への道が現れた。しかし、財宝袋の中では呪いが不気味に脈打っていた。',
    clearStoryPartial:
      '黒曜石の秘宝を持ち出したグリム！ だが財宝袋の中では、古代の呪いが不気味に脈打っていた。',
    nextAction: '最後の宝物殿へ',
  },
  vault: {
    isOpening: false,
    isFinal: true,
    isSealRelic: false,
    recommendedArt: 'intro_vault.png',
    story:
      '七つの財宝によって、ついに秘密の大宝物殿が開いた！ だが、最後の防衛機構が発動。これまで撃退した八体の死者が再び集結した。財宝もグリムも、今度こそ逃がさないつもりだ！',
    quote: '「今度こそ楽な仕事だ！ ……お前ら、またかよ！？」',
    controls: null,
    hint: 'これまでの罠を使いこなせ！ 八体の死者を全員撃退し、莫大な財宝とともに出口へたどり着け！',
    clearStory: null,
  },
};

export const STAGE_STORIES_EN = {
  tomb: {
    story:
      'Chasing seven legendary relics, greedy tomb raider Grim Buckley breaks into an ancient crypt. The moment he grabs the Golden Scarab, the dead rise — and a bizarre curse links every jump they make to his!',
    quote: '"Easy money this time! …What the heck?!"',
    controls:
      'Press SPACE, Click, or Tap to jump. Every time you jump, the dead jump too — dodge the traps, lure them in, and knock them all out before the exit!',
    hint:
      'Let high arrows pass before jumping to tag pursuers behind you. Floor switches and boulder dominoes work wonders, too. Hearts above the dead show their HP.',
    clearStory:
      'Grim turned the curse right back on the dead and escaped! With the Golden Scarab bagged, he is already eyeing the next heist.',
  },
  jungle: {
    story:
      '"With this curse on my side, nothing can stop me!" Feeling invincible, Grim waltzes into a jungle temple and snatches the Jade Idol — waking the guardians and one very hungry giant plant!',
    quote: '"Nobody told me the plants hold grudges!"',
    controls: null,
    hint: 'Use quicksand, stone pillar switches, and high poison arrows to break up the pursuing pack.',
    clearStory:
      'The Jade Idol is in the bag! Grim is starting to believe he really is a genius tomb raider.',
  },
  crypt: {
    story:
      'Deep beneath an old castle, Grim spots the Golden Grail! The second he pulls it loose, heavy armored knights — and a headless knight carrying his own skull — march to life.',
    quote: '"You don’t even have a head — how are you still chasing me?!"',
    controls: null,
    hint: 'Use floor switches, swinging hammers, crumbling floors, and high battle axes to wear down the tough knights.',
    clearStory:
      'Grim shook off the knights and pocketed the Grail. That loot sack is getting seriously heavy.',
  },
  wreck: {
    story:
      'Inside a sunken wreck, Grim finds a gleaming Golden Crown. He tries it on for just one smug second — and the Skeleton Captain rises, ordering an all-out cannon barrage!',
    quote: '"Hey, I was only trying it on!"',
    controls: null,
    hint: 'Turn cannonballs, chain-reacting powder kegs, and seesaw decks against the pirate crew.',
    clearStory:
      'Another Golden Crown stuffed in the sack. At this point, nothing can cure Grim’s greed.',
  },
  palace: {
    story:
      'Sneaking into a lavish underground palace, Grim swipes the Emperor’s Jade Seal. Instantly, not just the warlord and jiangshi wake up — the furious Emperor himself joins the chase!',
    quote: '"Your Majesty! Can we talk about this on the run?!"',
    controls: null,
    hint: 'Use returning boomerangs, trap switches, falling statues, and late high flying spears.',
    clearStory:
      'Grim outran imperial wrath and made off with the Jade Seal. The secret vault is nearly within reach.',
  },
  ice: {
    story:
      'In a frozen tomb, Grim pries a massive Blue Gem off an icy altar. A howling blizzard erupts, and an undead Viking warband charges straight after him!',
    quote: '"I’m freezing! I’m terrified! Still not giving it back!"',
    controls: null,
    hint: 'Use slippery ice, gale winds, falling icicles, floor switches, springs, and giant snowball dominoes.',
    clearStory:
      'Shivering head to toe, Grim escaped with the Blue Gem. According to his map, the final relic lies… in the Underworld.',
  },
  lava: {
    story:
      'For the seventh and final relic, Grim actually descends into the Underworld. The instant he grabs the Obsidian Relic, the cavern erupts and the Underworld King storms after him!',
    quote: '"If it means never working again, I’ll rob the Underworld too!"',
    controls: null,
    hint: 'Use geysers, spinning fire bars, lava waves, giant skeletal hands, and the late fireball barrage.',
    clearStory:
      'All seven relics gathered! Purple light flares across the map, revealing the hidden Grand Vault — while the ancient curse pulses ominously inside Grim’s sack.',
    clearStoryPartial:
      'Grim escaped with the Obsidian Relic! Inside his loot sack, however, the ancient curse pulses ominously.',
    nextAction: 'TO THE GRAND VAULT',
  },
  vault: {
    story:
      'The seven relics unlock the secret Grand Vault! Immediately, its final defenses trigger, summoning back eight furious guardians from Grim’s past heists. This time, they aren’t letting him — or the loot — get away!',
    quote: '"Easy money this time! …Oh, not you guys again!"',
    controls: null,
    hint: 'Master every trap in the vault! Defeat all 8 pursuers and escape to the exit with the grand hoard!',
    clearStory: null,
  },
};

export const STAGE_STORIES_ES = {
  tomb: {
    story:
      'Tras siete reliquias legendarias, el codicioso saqueador Grim Buckley entra en una cripta antigua. Al tomar el Escarabajo de Oro, ¡los muertos despiertan y una maldición une sus saltos a los suyos!',
    quote: '«¡Esta vez será dinero fácil! …¿Pero qué demonios?!»',
    controls:
      'Pulsa SPACE, Clic o Toque para saltar. Los muertos saltan contigo: esquiva las trampas, haz que caigan en ellas y llega a la salida.',
    hint:
      'Deja pasar las flechas altas antes de saltar para dar a los de atrás. Usa interruptores y rocas dominó. Los corazones muestran su HP.',
    clearStory:
      '¡Grim usó la maldición a su favor y escapó! Con el Escarabajo de Oro en la bolsa, ya piensa en su próximo golpe.',
  },
  jungle: {
    story:
      '«¡Con esta maldición nadie me para!» Confiado, Grim entra en un templo selvático y roba el Ídolo de Jade… ¡despertando a los guardianes y a una planta carnívora furiosa!',
    quote: '«¡No me avisaron que hasta las plantas se enojan!»',
    controls: null,
    hint: 'Usa arena movediza, pilares con interruptor y flechas venenosas altas para romper su formación.',
    clearStory:
      '¡Ídolo de Jade a la bolsa! Grim empieza a creerse un genio del saqueo.',
  },
  crypt: {
    story:
      'Bajo un viejo castillo, ¡Grim halla el Cáliz Sagrado! En cuanto lo arranca, caballeros acorazados —y un caballero sin cabeza cargando su cráneo— cobran vida.',
    quote: '«¡Ni siquiera tienes cabeza! ¿Cómo me sigues?!»',
    controls: null,
    hint: 'Usa interruptores, martillos, suelos frágiles y hachas altas para derribar a los duros caballeros.',
    clearStory:
      'Grim dejó atrás a los caballeros y se quedó el Cáliz. Su saco pesa cada vez más.',
  },
  wreck: {
    story:
      'En un barco hundido, Grim encuentra una Corona de Oro. Se la prueba un segundo presumiendo… ¡y el Capitán Esqueleto despierta ordenando fuego a discreción!',
    quote: '«¡Oye, solo me la estaba probando!»',
    controls: null,
    hint: 'Usa balas de cañón, barriles de pólvora en cadena y cubiertas balancín contra los piratas.',
    clearStory:
      'La Corona de Oro también va al saco. Ya nada puede frenar la codicia de Grim.',
  },
  palace: {
    story:
      'Colándose en un lujoso palacio subterráneo, Grim roba el Sello Imperial. Al instante despiertan el general, los jiangshi… ¡y hasta el propio Emperador furioso!',
    quote: '«¡Su Majestad! ¡Hablemos mientras corremos!»',
    controls: null,
    hint: 'Aprovecha bumeranes, interruptores de trampa, estatuas que caen y las lanzas altas del final.',
    clearStory:
      'Grim escapó de la ira imperial con el Sello de Jade. La bóveda secreta está cada vez más cerca.',
  },
  ice: {
    story:
      'En una tumba helada, Grim arranca una enorme Gema Azul del altar. Estalla una ventisca brutal y una banda de vikingos no-muertos sale a cazarlo.',
    quote: '«¡Qué frío! ¡Qué miedo! ¡Pero no la devuelvo!»',
    controls: null,
    hint: 'Usa hielo resbaloso, vendavales, carámbanos, interruptores, resortes y bolas de nieve dominó.',
    clearStory:
      'Temblando de frío, Grim escapó con la Gema Azul. Según el mapa, la última reliquia está… en el Inframundo.',
  },
  lava: {
    story:
      'Por la última reliquia, Grim baja al mismísimo Inframundo. Al agarrar la Reliquia de Obsidiana, la caverna tiembla y el Rey del Inframundo carga contra él.',
    quote: '«¡Si así no vuelvo a trabajar, robo hasta el Infierno!»',
    controls: null,
    hint: 'Usa géiseres, barras de fuego, olas de lava, manos esqueléticas y las bolas de fuego finales.',
    clearStory:
      '¡Las siete reliquias reunidas! Una luz púrpura revela la Gran Bóveda en el mapa, mientras la maldición late en su saco.',
    clearStoryPartial:
      '¡Grim escapó con la Reliquia de Obsidiana! Pero dentro de su saco, la antigua maldición late con inquietud.',
    nextAction: 'A LA BÓVEDA',
  },
  vault: {
    story:
      '¡Las siete reliquias abren la Gran Bóveda! De golpe se activa la defensa final y vuelven los ocho guardianes de sus robos pasados. ¡Esta vez no dejarán escapar ni a Grim ni al tesoro!',
    quote: '«¡Esta vez será dinero fácil! …¡¿Otra vez ustedes?!»',
    controls: null,
    hint: '¡Domina todas las trampas! Derrota a los 8 perseguidores y huye a la salida con el gran botín.',
    clearStory: null,
  },
};

export const STAGE_STORIES_PT_BR = {
  tomb: {
    story:
      'Em busca de sete relíquias lendárias, o saqueador ganancioso Grim Buckley invade uma cripta antiga. Ao pegar o Escaravelho Dourado, os mortos despertam — e uma maldição faz eles pularem sempre que ele pula!',
    quote: '“Dessa vez é dinheiro fácil! …Espera, que loucura é essa?!”',
    controls:
      'Pressione SPACE, Clique ou Toque para pular. Os mortos pulam juntos: desvie das armadilhas, atraia os inimigos para elas e corra até a saída!',
    hint:
      'Deixe flechas altas passarem antes de pular para atingir os de trás. Use botões de chão e pedras dominó. Os corações mostram o HP.',
    clearStory:
      'Grim virou a maldição contra os mortos e escapou! Com o Escaravelho Dourado na bolsa, já mira a próxima relíquia.',
  },
  jungle: {
    story:
      '“Com essa maldição, ninguém me segura!” Todo confiante, Grim entra no templo da selva e rouba o Ídolo de Jade — acordando os guardiões e uma planta carnívora gigante!',
    quote: '“Ninguém me avisou que até as plantas ficam bravas!”',
    controls: null,
    hint: 'Use areia movediça, pilares com botão e flechas venenosas altas para quebrar a fila dos mortos.',
    clearStory:
      'Ídolo de Jade garantido! Grim já está começando a se achar um gênio do saque.',
  },
  crypt: {
    story:
      'Sob um velho castelo, Grim encontra o Cálice Sagrado! Assim que o puxa, cavaleiros de armadura — e um cavaleiro sem cabeça carregando o próprio crânio — se levantam.',
    quote: '“Você nem tem cabeça! Como ainda está atrás de mim?!”',
    controls: null,
    hint: 'Use botões de chão, martelos, pisos frágeis e machados altos para derrubar os cavaleiros resistentes.',
    clearStory:
      'Grim despistou os cavaleiros e levou o Cálice. O saco de tesouros fica cada vez mais pesado.',
  },
  wreck: {
    story:
      'Em um navio naufragado, Grim acha uma Coroa de Ouro. Ele a coloca na cabeça por um segundo — e o Capitão Esqueleto desperta ordenando fogo total de canhão!',
    quote: '“Ei, eu só estava experimentando!”',
    controls: null,
    hint: 'Use balas de canhão, barris de pólvora em cadeia e gangorras para derrubar os piratas.',
    clearStory:
      'A Coroa de Ouro também foi pro saco. Nada mais segura a ganância do Grim.',
  },
  palace: {
    story:
      'Invadindo um luxuoso palácio subterrâneo, Grim rouba o Selo Imperial de Jade. Na hora despertam o general, os jiangshi — e até o próprio Imperador furioso!',
    quote: '“Majestade! Podemos conversar correndo?!”',
    controls: null,
    hint: 'Aproveite bumerangues, botões de armadilha, estátuas que caem e as lanças altas no final.',
    clearStory:
      'Grim escapou da fúria imperial com o Selo de Jade. O caminho até o cofre secreto está quase aberto.',
  },
  ice: {
    story:
      'Na tumba congelada, Grim arranca uma enorme Joia Azul do altar. Uma nevasca explode na hora e um bando de vikings mortos-vivos parte para cima dele!',
    quote: '“Que frio! Que medo! Mas essa joia eu não devolvo!”',
    controls: null,
    hint: 'Use gelo escorregadio, ventanias, estalactites, botões, molas e bolas de neve dominó.',
    clearStory:
      'Tremendo de frio, Grim fugiu com a Joia Azul. Pelo mapa, a última relíquia fica… no Submundo.',
  },
  lava: {
    story:
      'Pela sétima e última relíquia, Grim desce até o Submundo. Ao agarrar a Relíquia de Obsidiana, tudo treme e o Rei do Submundo parte furioso atrás dele!',
    quote: '“Pra nunca mais trabalhar, eu roubo até o Submundo!”',
    controls: null,
    hint: 'Use gêiseres, barras de fogo, ondas de lava, mãos esqueléticas e as bolas de fogo finais.',
    clearStory:
      'As sete relíquias reunidas! Uma luz roxa revela o Grande Cofre no mapa — enquanto a maldição pulsa sinistramente no saco de Grim.',
    clearStoryPartial:
      'Grim escapou com a Relíquia de Obsidiana! Mas dentro do saco, a antiga maldição pulsa de forma sinistra.',
    nextAction: 'AO COFRE',
  },
  vault: {
    story:
      'As sete relíquias abrem o Grande Cofre secreto! Na hora a defesa final dispara e os oito guardiões dos roubos passados voltam juntos. Dessa vez, não vão deixar Grim — nem o tesouro — escapar!',
    quote: '“Dessa vez é dinheiro fácil! …Vocês de novo?!”',
    controls: null,
    hint: 'Domine todas as armadilhas! Derrote os 8 perseguidores e chegue à saída com o grande tesouro!',
    clearStory: null,
  },
};

export const STAGE_STORIES_ZH_TW = {
  tomb: {
    story:
      '為了奪取七件傳說寶藏，貪心的盜墓賊格林‧巴克利潛入古代墳墓。就在他抓起黃金聖甲蟲的瞬間，亡靈們全數甦醒！更糟的是，只要格林一跳，亡靈就會跟著一起跳的詭異詛咒竟然發動了。',
    quote: '「這次鐵定是輕鬆活！……喂，這什麼鬼東西！？」',
    controls:
      '按 SPACE、點擊或輕觸即可跳躍。亡靈也會同時起跳——把敵人引進你閃過的陷阱，將他們全數擊退並逃往出口！',
    hint:
      '高空箭矢可以在通過後起跳，藉此狙擊後方的亡靈。也能善用踩踏開關與巨岩連鎖。亡靈頭上的愛心就是牠們的耐力值。',
    clearStory:
      '格林反過來利用詛咒成功脫身！帶著黃金聖甲蟲，他已經迫不及待要搶下一個寶藏了！',
  },
  jungle: {
    story:
      '「只要懂得利用詛咒，根本沒什麼好怕的！」這麼想著的格林闖進叢林神殿。結果一把搶走翡翠偶像，守護者們和巨大食人花立刻全醒了過來！',
    quote: '「沒人說連植物也會發火啊！」',
    controls: null,
    hint: '善用流沙、石柱開關與高空毒箭，打亂後方亡靈的隊形吧。',
    clearStory:
      '成功帶走翡翠偶像！格林開始真心覺得自己是個天才盜墓賊了。',
  },
  crypt: {
    story:
      '在古老城堡的地下墓穴裡發現黃金聖杯！格林一拔起聖杯，身穿重甲的騎士，以及抱著自己頭顱的無頭騎士立刻站了起來。',
    quote: '「你連頭都沒有還追得這麼起勁！？」',
    controls: null,
    hint: '活用踩踏開關、擺錘巨鎚、崩塌地板與高空戰斧，逐一擊潰頑強的騎士們。',
    clearStory:
      '甩開騎士團並順利帶走聖杯，格林的寶藏袋越來越沉重了。',
  },
  wreck: {
    story:
      '格林在沉船裡發現了沉睡的黃金王冠。才得意地戴到頭上試戴一下，骷髏船長就當場復活，下令海盜團展開猛烈砲擊！',
    quote: '「喂，我只是借戴一下而已！」',
    controls: null,
    hint: '利用大砲砲彈、火藥桶引爆連鎖與蹺蹺板甲板，一舉擊退海盜團吧。',
    clearStory:
      '黃金王冠也收進寶藏袋了。格林的貪念已經徹底煞不住車。',
  },
  palace: {
    story:
      '潛入華麗地下宮殿的格林找到了皇帝的翡翠玉璽。一奪入手，不只武將和殭屍醒來，連暴怒的皇帝本人都親自追上來了！',
    quote: '「皇帝陛下！有話邊跑邊說行不行！？」',
    controls: null,
    hint: '善用來回飛行的迴力鏢、陷阱開關、墜落石像，以及終盤的高空飛槍吧。',
    clearStory:
      '逃離皇帝的怒火並帶走翡翠玉璽，通往大寶物殿的路越來越近了。',
  },
  ice: {
    story:
      '在極寒墳墓中發現巨大的藍寶石！格林剛從結冰祭壇將它拔起，暴風雪瞬間席捲而來，維京亡靈大軍也跟著甦醒！',
    quote: '「好冷！好可怕！但這顆寶石我絕不還！」',
    controls: null,
    hint: '善用打滑的冰面地板、強風、冰柱、踩踏開關、彈簧台與巨大雪球連鎖吧。',
    clearStory:
      '格林一邊發抖一邊帶著藍寶石逃出來了。地圖上顯示的最後一件寶藏，竟然就在冥界。',
  },
  lava: {
    story:
      '為了最後一件寶藏，格林終於踏進了冥界。在他抓起黑曜石秘寶的瞬間，整個冥界劇烈震動，暴怒的冥界之王赫然起身！',
    quote: '「只要下半輩子不用工作，連冥界我都照偷！」',
    controls: null,
    hint: '善用間歇泉、旋轉火炎棒、熔岩浪潮、巨大骨手與終盤的火球攻勢吧。',
    clearStory:
      '七件寶藏全數集齊！紫色光芒照亮了地圖，顯現出通往秘密大寶物殿的道路。然而在寶藏袋裡，詛咒正不祥地脈動著。',
    clearStoryPartial:
      '格林帶走了黑曜石秘寶！但在寶藏袋裡，古代詛咒正不祥地脈動著。',
    nextAction: '前往最終寶物殿',
  },
  vault: {
    story:
      '集齊七件寶藏，秘密大寶物殿終於開啟！然而最終防衛機關同時啟動，先前被擊退的八名亡靈再度集結。這次，他們絕不會放過寶藏與格林！',
    quote: '「這次鐵定是輕鬆活！……怎麼又是你們！？」',
    controls: null,
    hint: '把至今學到的陷阱全用上！擊退全部八名亡靈，帶著龐大寶藏衝向出口！',
    clearStory: null,
  },
};

export const STAGE_STORIES_KO_KR = {
  tomb: {
    story:
      '일곱 전설의 보물을 찾아, 욕심 많은 도굴꾼 그림 버클리는 고대 무덤으로 향했다. 황금 스카라베를 움켜쥔 순간, 망자들이 깨어났다! 게다가 그림이 뛰면 망자들도 함께 뛰는 기묘한 저주가 발동하고 말았다.',
    quote: '「이번에야말로 식은 죽 먹기지! ……어, 이게 뭐야?!」',
    controls:
      'SPACE · 클릭 · 탭으로 점프. 망자들도 일제히 함께 뛴다 — 피한 함정에 적만 유인해 전원 격퇴하고 출구로 탈출하라!',
    hint: '높이 날아오는 화살은 지나간 뒤 점프해 뒤따르는 망자를 노리자. 발판 스위치와 거대 바위 연쇄도 활용할 수 있다. 망자 머리 위의 하트는 내구력이다.',
    clearStory:
      '저주를 역이용해 무사히 탈출한 그림. 황금 스카라베를 챙기자마자 벌써 다음 보물을 노린다!',
  },
  jungle: {
    story:
      '「저주만 잘 이용하면 무서울 게 없지!」 그리 생각한 그림은 밀림 신전으로 향했다. 비취 우상을 훔치자마자, 수호자들과 거대한 식인 식물이 눈을 떴다!',
    quote: '「식물까지 화낸다는 얘기는 못 들었는데!」',
    controls: null,
    hint: '유사, 돌기둥 스위치, 공중 독화살을 활용해 망자들의 대열을 흐트러뜨리자.',
    clearStory:
      '비취 우상을 들고 나오는 데 성공! 그림은 자신이 천재적인 도굴꾼이라고 믿기 시작했다.',
  },
  crypt: {
    story:
      '오래된 성의 지하 납골당에서 황금 성배를 발견! 그림이 성배를 빼내자, 중갑옷을 입은 기사들과 제 머리를 끌어안은 머리 없는 기사가 일어섰다.',
    quote: '「머리도 없으면서 어떻게 쫓아오는 거야?!」',
    controls: null,
    hint: '발판 스위치, 진자 망치, 무너지는 바닥, 공중 전투 도끼를 활용해 튼튼한 기사들을 각개격파하자.',
    clearStory:
      '기사들을 따돌리고 성배를 챙긴 그림. 보물 자루가 점점 더 묵직해진다.',
  },
  wreck: {
    story:
      '난파선에 잠든 황금 왕관을 찾아낸 그림. 우쭐대며 머리에 써 본 순간, 해골 선장이 깨어나 해적단에게 맹렬한 포격을 명령했다!',
    quote: '「잠깐 써 보기만 한 거라고!」',
    controls: null,
    hint: '대포 포탄, 화약통 유폭 연쇄, 시소 바닥을 활용해 해적단을 격퇴하자.',
    clearStory:
      '황금 왕관도 보물 자루 속으로! 그림의 욕심에는 이제 브레이크가 없다.',
  },
  palace: {
    story:
      '화려한 지하 궁전에 몰래 숨어든 그림은 황제의 비취 옥새를 발견했다. 빼앗자마자 무장과 강시뿐 아니라 분노한 황제 본인까지 깨어났다!',
    quote: '「황제 폐하! 말씀은 달리면서 나누시죠!」',
    controls: null,
    hint: '왕복 부메랑, 함정 발동 스위치, 추락 석상, 종반의 공중 창을 활용하자.',
    clearStory:
      '황제의 분노에서 벗어나 비취 옥새를 손에 넣었다. 비밀 보물전으로 가는 길이 눈앞이다.',
  },
  ice: {
    story:
      '혹한의 무덤에서 거대한 푸른 보석을 발견! 그림이 얼어붙은 제단에서 보석을 뽑아내자, 눈보라가 몰아치며 바이킹 망자들이 깨어났다.',
    quote: '「추워! 무서워! 그래도 이 보석은 못 줘!」',
    controls: null,
    hint: '미끄러운 빙판, 강풍, 고드름, 발판 스위치, 점프대, 거대 눈덩이 연쇄를 활용하자.',
    clearStory:
      '덜덜 떨면서도 푸른 보석을 들고 나온 그림. 지도가 가리키는 마지막 보물은 무려 명계에 있었다.',
  },
  lava: {
    story:
      '마지막 보물을 찾아 마침내 명계까지 내려온 그림. 흑요석 비보를 움켜쥔 순간, 명계가 흔들리며 분노한 명계의 왕이 일어섰다!',
    quote: '「평생 놀고먹을 수만 있다면, 지옥이라도 털어 주지!」',
    controls: null,
    hint: '간헐천, 회전 화염봉, 용암 파도, 거대 해골 손, 종반의 화염구를 활용하자.',
    clearStory:
      '일곱 보물이 모두 모였다! 보랏빛 빛이 지도를 비추며 비밀 대보물전으로 가는 길이 열렸다. 하지만 보물 자루 안에서는 저주가 불길하게 맥동하고 있었다.',
    clearStoryPartial:
      '흑요석 비보를 들고 탈출한 그림! 하지만 보물 자루 안에서는 고대의 저주가 불길하게 맥동하고 있었다.',
    nextAction: '최후의 보물전으로',
  },
  vault: {
    story:
      '일곱 보물로 마침내 비밀 대보물전이 열렸다! 하지만 최후의 방어 장치가 발동하며, 지금까지 격퇴했던 여덟 망자가 다시 집결했다. 이번만큼은 보물도 그림도 절대 놓치지 않을 기세다!',
    quote: '「이번에야말로 식은 죽 먹기지! ……너희들, 또야?!」',
    controls: null,
    hint: '지금까지의 함정을 모두 활용하라! 여덟 망자를 전원 격퇴하고 막대한 보물과 함께 출구로 탈출하라!',
    clearStory: null,
  },
};

const ENDING_STORIES = {
  ja: {
    eyebrow: '全8ステージクリア',
    heading: '懲りない墓荒らし',
    epilogue:
      'ついに呪いを解き、莫大な財宝を手に入れたグリム。これで一生、働かずに暮らせる！ しかし、財宝の中には別の呪いが眠っていた……。',
    quote: '「次もきっと、楽な仕事だ！」',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: 'タイトルへ',
  },
  en: {
    eyebrow: 'ALL 8 STAGES CLEARED',
    heading: 'The Tomb Raider Who Never Learns',
    epilogue:
      'At last, the curse is broken and Grim has a mountain of treasure — enough to never work another day! Too bad another cursed skull is already hiding inside his loot…',
    quote: '"Next time, it\'ll be easy money!"',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: 'BACK TO TITLE',
  },
  es: {
    eyebrow: '8 STAGES COMPLETADOS',
    heading: 'El Saqueador Incorregible',
    epilogue:
      '¡Al fin rompió la maldición y consiguió una montaña de tesoros para no trabajar jamás! Lástima que otra calavera maldita ya se esconda en su botín…',
    quote: '«¡La próxima será dinero fácil!»',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: 'AL TÍTULO',
  },
  'pt-BR': {
    eyebrow: '8 FASES CONCLUÍDAS',
    heading: 'O Saqueador que Nunca Aprende',
    epilogue:
      'Enfim Grim quebrou a maldição e garantiu uma montanha de tesouros para nunca mais trabalhar! Pena que outra caveira amaldiçoada já esteja no meio do saque…',
    quote: '“Da próxima vez também é dinheiro fácil!”',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: 'TÍTULO',
  },
  'zh-TW': {
    eyebrow: '全 8 關通關',
    heading: '死性不改的盜墓賊',
    epilogue:
      '格林終於解除詛咒，抱走堆積如山的龐大寶藏——這輩子再也不用工作啦！然而，寶藏堆裡卻藏著另一個新的詛咒……。',
    quote: '「下次也一定是輕鬆活！」',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: '回標題',
  },
  'ko-KR': {
    eyebrow: '전 8스테이지 클리어',
    heading: '정신 못 차리는 도굴꾼',
    epilogue:
      '마침내 저주를 풀고 막대한 보물을 손에 넣은 그림. 이제 평생 일하지 않고 놀며 살 수 있다! 하지만 보물 더미 속에는 또 다른 저주가 잠들어 있었다…….',
    quote: '「다음에도 분명 식은 죽 먹기겠지!」',
    finale: 'THE END...?',
    credit: 'Developed by Tovrinea Studio',
    action: '타이틀로',
  },
};

export const ENDING_STORY = {
  get eyebrow() { return getEndingStory().eyebrow; },
  get heading() { return getEndingStory().heading; },
  get epilogue() { return getEndingStory().epilogue; },
  get quote() { return getEndingStory().quote; },
  get finale() { return getEndingStory().finale; },
  get credit() { return getEndingStory().credit; },
  get action() { return getEndingStory().action; },
};

export function getEndingStory(lang = getLang()) {
  return ENDING_STORIES[lang] || ENDING_STORIES.ja;
}

export function getStageStory(theme, lang = getLang()) {
  const base = STAGE_STORIES[theme];
  if (!base) return null;
  if (lang === 'en' && STAGE_STORIES_EN[theme]) {
    return { ...base, ...STAGE_STORIES_EN[theme] };
  }
  if (lang === 'es' && STAGE_STORIES_ES[theme]) {
    return { ...base, ...STAGE_STORIES_ES[theme] };
  }
  if (lang === 'pt-BR' && STAGE_STORIES_PT_BR[theme]) {
    return { ...base, ...STAGE_STORIES_PT_BR[theme] };
  }
  if (lang === 'zh-TW' && STAGE_STORIES_ZH_TW[theme]) {
    return { ...base, ...STAGE_STORIES_ZH_TW[theme] };
  }
  if (lang === 'ko-KR' && STAGE_STORIES_KO_KR[theme]) {
    return { ...base, ...STAGE_STORIES_KO_KR[theme] };
  }
  return base;
}

/**
 * Counts unique cleared stages among the 7 Sealed Relics (ST1-ST7 only).
 * Never uses the current stage number directly and never includes FINAL STAGE (vault).
 */
export function countCollectedRelics(clearedIndices, stages) {
  const unique = new Set();
  for (const idx of clearedIndices ?? []) {
    const st = stages?.[idx];
    if (st && STAGE_STORIES[st.theme]?.isSealRelic) {
      unique.add(idx);
    }
  }
  return { collected: unique.size, total: SEAL_RELIC_TOTAL };
}
