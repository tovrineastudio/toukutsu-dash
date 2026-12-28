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
