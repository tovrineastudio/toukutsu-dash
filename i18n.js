// =============================================================================
// Centralized JP / EN Localization & Language Preference Manager
// Ver.10.0 GAME JAM EDITION — Independent from game save data (progress.js)
// =============================================================================

export const LANG_STORAGE_KEY = 'tovrinea.project-grim.lang.v1';
export const SUPPORTED_LANGS = ['ja', 'en', 'es', 'pt-BR', 'zh-TW'];

let currentLang = readSavedLang();
const listeners = new Set();

function normalizeLang(value) {
  if (value === 'en' || value === 'es' || value === 'pt-BR' || value === 'zh-TW') return value;
  return 'ja';
}

export function readSavedLang() {
  try {
    const raw = globalThis.localStorage?.getItem(LANG_STORAGE_KEY);
    return normalizeLang(raw);
  } catch {
    return 'ja';
  }
}

export function getLang() {
  return currentLang;
}

export function isEn() {
  return currentLang === 'en';
}

export function isEs() {
  return currentLang === 'es';
}

export function isPtBr() {
  return currentLang === 'pt-BR';
}

export function isZhTw() {
  return currentLang === 'zh-TW';
}

export function setLang(nextLang) {
  const normalized = normalizeLang(nextLang);
  const changed = normalized !== currentLang;
  currentLang = normalized;
  try {
    globalThis.localStorage?.setItem(LANG_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors (private browsing / restricted iframes)
  }
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = normalized;
    document.documentElement.dataset.lang = normalized;
  }
  if (changed) {
    for (const fn of listeners) {
      try {
        fn(normalized);
      } catch {
        // Keep listener dispatch resilient
      }
    }
  }
  return normalized;
}

export function onLangChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Initialize <html lang> attribute immediately in browser environments
if (typeof document !== 'undefined' && document.documentElement) {
  document.documentElement.lang = currentLang;
  document.documentElement.dataset.lang = currentLang;
}

// =============================================================================
// Stage Names, Loot Names, Enemy Names & Trap Labels (JP -> EN dictionaries)
// Keeps stages.js and engine.js 100% untouched (zero physics/balance risk).
// =============================================================================

export const STAGE_NAMES_EN = {
  tomb: "The Pharaoh's Crypt",
  jungle: 'The Cursed Jungle Temple',
  crypt: 'The Medieval Catacombs',
  wreck: "The Pirates' Ship Graveyard",
  palace: "The Emperor's Mausoleum",
  ice: 'The Frozen Tomb',
  lava: 'Tomb of the Underworld King',
  vault: 'Revenge of the Dead',
};

export const LOOT_NAMES_EN = {
  tomb: 'Cursed Golden Scarab',
  jungle: 'Jade Idol',
  crypt: "Knight's Holy Grail",
  wreck: 'Golden Crown',
  palace: 'Imperial Jade Seal',
  ice: 'Legendary Blue Gem',
  lava: 'Obsidian Relic',
  vault: "Grim's Grand Hoard",
};

export const ACTOR_NAMES_EN = {
  'グリム・バックリー': 'Grim Buckley',
  '古代のミイラ': 'Ancient Mummy',
  '骸骨兵士': 'Skeleton Soldier',
  '怒れるファラオ': 'Furious Pharaoh',
  '古代の槍兵': 'Ancient Spearman',
  '仮面の戦士': 'Masked Warrior',
  '神殿の呪術師': 'Temple Shaman',
  '神殿の守護者': 'Temple Guardian',
  '重装甲の骸骨騎士': 'Armored Skeleton Knight',
  '下級骸骨騎士': 'Lesser Skeleton Knight',
  '首なし騎士': 'Headless Knight',
  '骸骨船長': 'Skeleton Captain',
  '片腕の海賊': 'One-Armed Pirate',
  '骸骨砲手': 'Skeleton Gunner',
  '亡霊航海士': 'Phantom Navigator',
  '骸骨船員': 'Skeleton Sailor',
  'キョンシー': 'Jiangshi',
  '下級キョンシー': 'Lesser Jiangshi',
  '死者の武将': 'Undead Warlord',
  '怒れる皇帝': 'Furious Emperor',
  '骸骨ヴァイキング': 'Skeleton Viking',
  '不死の戦士': 'Undying Warrior',
  '亡霊の祭司': 'Phantom Priest',
  '死者の族長': 'Undead Chieftain',
  '死者の魔術師': 'Undead Sorcerer',
  '骸骨の死刑執行人': 'Skeleton Executioner',
  '冥界の番人': 'Underworld Warden',
  '冥界の王': 'Underworld King',
};

export const TRAP_LABELS_EN = {
  '地面トゲ': 'Floor Spikes',
  '頭上トゲ': 'Ceiling Spikes',
  '回転刃': 'Spinning Blade',
  '巨大歯車': 'Giant Gear',
  '障害物': 'Obstacle',
  '段差': 'Stone Ledge',
  '床槍': 'Floor Spear',
  '落とし穴': 'Pitfall',
  '崩れた甲板': 'Broken Deck',
  '溶岩裂け目': 'Lava Pit',
  '崩落床': 'Crumbling Floor',
  '石柱プレス': 'Crusher Pillar',
  '振り子罠': 'Pendulum Trap',
  '振り子ハンマー': 'Swinging Hammer',
  '振り子船具': 'Swinging Rigging',
  '振り子斧': 'Swinging Axe',
  '回転火炎棒': 'Fire Bar',
  '食虫植物': 'Man-Eating Plant',
  '巨大蛇': 'Giant Snake',
  '巨大な手': 'Giant Skeletal Hand',
  'ミミック': 'Mimic',
  '火柱': 'Flame Pillar',
  '溶岩の波': 'Lava Wave',
  '矢': 'Arrow',
  '毒矢': 'Poison Arrow',
  '槍': 'Flying Spear',
  '戦斧': 'Battle Axe',
  'ブーメラン': 'Boomerang',
  '砲弾': 'Cannonball',
  '火球': 'Fireball',
  '大岩': 'Boulder',
  '鉄球': 'Iron Ball',
  '大樽': 'Rolling Barrel',
  '雪玉': 'Giant Snowball',
  '骸骨の頭': 'Bouncing Skull',
  '溶岩弾': 'Magma Shot',
  '落石': 'Falling Rock',
  '氷柱': 'Falling Icicle',
  '矢の雨': 'Arrow Rain',
  '落下石像': 'Falling Statue',
  '落雷': 'Lightning Bolt',
  '幽霊の群れ': 'Ghost Swarm',
  'ドミノ石柱': 'Domino Pillar',
  '爆発樽': 'Powder Keg',
  '爆発する樽': 'Powder Keg',
  '踏みスイッチ': 'Floor Switch',
  'シーソー床': 'Seesaw Deck',
  '流砂': 'Quicksand',
  'コンベア': 'Conveyor',
  '氷床': 'Slippery Ice',
  '強風': 'Gale Wind',
  '間欠泉': 'Geyser',
  '飛来物': 'Projectile',
  '罠': 'Trap',
};

export const STAGE_NAMES_ES = {
  tomb: 'La Cripta del Faraón',
  jungle: 'Templo de la Jungla',
  crypt: 'Catacumbas Medievales',
  wreck: 'Cementerio de Barcos',
  palace: 'Mausoleo del Emperador',
  ice: 'La Tumba Helada',
  lava: 'Tumba del Rey Infernal',
  vault: 'Venganza de los Muertos',
};

export const LOOT_NAMES_ES = {
  tomb: 'Escarabajo de Oro',
  jungle: 'Ídolo de Jade',
  crypt: 'Cáliz Sagrado',
  wreck: 'Corona de Oro',
  palace: 'Sello Imperial de Jade',
  ice: 'Gema Azul Legendaria',
  lava: 'Reliquia de Obsidiana',
  vault: 'El Gran Botín de Grim',
};

export const ACTOR_NAMES_ES = {
  'グリム・バックリー': 'Grim Buckley',
  '古代のミイラ': 'Momia Antigua',
  '骸骨兵士': 'Soldado Esqueleto',
  '怒れるファラオ': 'Faraón Furioso',
  '古代の槍兵': 'Lancero Antiguo',
  '仮面の戦士': 'Guerrero Enmascarado',
  '神殿の呪術師': 'Chamán del Templo',
  '神殿の守護者': 'Guardián del Templo',
  '重装甲の骸骨騎士': 'Caballero Esqueleto',
  '下級骸骨騎士': 'Escudero Esqueleto',
  '首なし騎士': 'Caballero sin Cabeza',
  '骸骨船長': 'Capitán Esqueleto',
  '片腕の海賊': 'Pirata Manco',
  '骸骨砲手': 'Artillero Esqueleto',
  '亡霊航海士': 'Navegante Fantasma',
  '骸骨船員': 'Marinero Esqueleto',
  'キョンシー': 'Jiangshi',
  '下級キョンシー': 'Jiangshi Menor',
  '死者の武将': 'General No-Muerto',
  '怒れる皇帝': 'Emperador Furioso',
  '骸骨ヴァイキング': 'Vikingo Esqueleto',
  '不死の戦士': 'Guerrero Inmortal',
  '亡霊の祭司': 'Sacerdote Fantasma',
  '死者の族長': 'Jefe No-Muerto',
  '死者の魔術師': 'Hechicero No-Muerto',
  '骸骨の死刑執行人': 'Verdugo Esqueleto',
  '冥界の番人': 'Carcelero Infernal',
  '冥界の王': 'Rey del Inframundo',
};

export const TRAP_LABELS_ES = {
  '地面トゲ': 'Pinchos',
  '頭上トゲ': 'Pinchos de Techo',
  '回転刃': 'Sierra Giratoria',
  '巨大歯車': 'Engranaje',
  '障害物': 'Obstáculo',
  '段差': 'Muro',
  '床槍': 'Lanza de Suelo',
  '落とし穴': 'Foso',
  '崩れた甲板': 'Cubierta Rota',
  '溶岩裂け目': 'Grieta de Lava',
  '崩落床': 'Suelo Frágil',
  '石柱プレス': 'Pilar Prensa',
  '振り子罠': 'Péndulo',
  '振り子ハンマー': 'Martillo Péndulo',
  '振り子船具': 'Mástil Péndulo',
  '振り子斧': 'Hacha Péndulo',
  '回転火炎棒': 'Barra de Fuego',
  '食虫植物': 'Planta Carnívora',
  '巨大蛇': 'Serpiente Gigante',
  '巨大な手': 'Mano Esquelética',
  'ミミック': 'Cofre Mímico',
  '火柱': 'Pilar de Llamas',
  '溶岩の波': 'Ola de Lava',
  '矢': 'Flecha',
  '毒矢': 'Flecha Venenosa',
  '槍': 'Lanza Voladora',
  '戦斧': 'Hacha de Guerra',
  'ブーメラン': 'Bumerán',
  '砲弾': 'Bala de Cañón',
  '火球': 'Bola de Fuego',
  '大岩': 'Roca Rodante',
  '鉄球': 'Bola de Hierro',
  '大樽': 'Barril Rodante',
  '雪玉': 'Bola de Nieve',
  '骸骨の頭': 'Calavera Saltarina',
  '溶岩弾': 'Bola de Magma',
  '落石': 'Roca Cayendo',
  '氷柱': 'Carámbano',
  '矢の雨': 'Lluvia de Flechas',
  '落下石像': 'Estatua Cayendo',
  '落雷': 'Rayo',
  '幽霊の群れ': 'Enjambre Fantasma',
  'ドミノ石柱': 'Pilar Dominó',
  '爆発樽': 'Barril de Pólvora',
  '爆発する樽': 'Barril Explosivo',
  '踏みスイッチ': 'Interruptor',
  'シーソー床': 'Balancín',
  '流砂': 'Arena Movediza',
  'コンベア': 'Cinta Móvil',
  '氷床': 'Hielo Resbaloso',
  '強風': 'Vendaval',
  '間欠泉': 'Géiser',
  '飛来物': 'Proyectil',
  '罠': 'Trampa',
};

export const STAGE_NAMES_PT_BR = {
  tomb: 'A Cripta do Faraó',
  jungle: 'Templo da Selva',
  crypt: 'Catacumbas Medievais',
  wreck: 'Cemitério de Navios',
  palace: 'Mausoléu do Imperador',
  ice: 'A Tumba Congelada',
  lava: 'Tumba do Rei do Submundo',
  vault: 'Vingança dos Mortos',
};

export const LOOT_NAMES_PT_BR = {
  tomb: 'Escaravelho Dourado',
  jungle: 'Ídolo de Jade',
  crypt: 'Cálice Sagrado',
  wreck: 'Coroa de Ouro',
  palace: 'Selo Imperial de Jade',
  ice: 'Joia Azul Lendária',
  lava: 'Relíquia de Obsidiana',
  vault: 'Grande Tesouro do Grim',
};

export const ACTOR_NAMES_PT_BR = {
  'グリム・バックリー': 'Grim Buckley',
  '古代のミイラ': 'Múmia Antiga',
  '骸骨兵士': 'Soldado Esqueleto',
  '怒れるファラオ': 'Faraó Furioso',
  '古代の槍兵': 'Lanceiro Antigo',
  '仮面の戦士': 'Guerreiro Mascarado',
  '神殿の呪術師': 'Xamã do Templo',
  '神殿の守護者': 'Guardião do Templo',
  '重装甲の骸骨騎士': 'Cavaleiro Esqueleto',
  '下級骸骨騎士': 'Escudeiro Esqueleto',
  '首なし騎士': 'Cavaleiro sem Cabeça',
  '骸骨船長': 'Capitão Esqueleto',
  '片腕の海賊': 'Pirata de Um Braço',
  '骸骨砲手': 'Artilheiro Esqueleto',
  '亡霊航海士': 'Navegador Fantasma',
  '骸骨船員': 'Marujo Esqueleto',
  'キョンシー': 'Jiangshi',
  '下級キョンシー': 'Jiangshi Menor',
  '死者の武将': 'General Morto-Vivo',
  '怒れる皇帝': 'Imperador Furioso',
  '骸骨ヴァイキング': 'Viking Esqueleto',
  '不死の戦士': 'Guerreiro Imortal',
  '亡霊の祭司': 'Sacerdote Fantasma',
  '死者の族長': 'Chefe Morto-Vivo',
  '死者の魔術師': 'Feiticeiro Morto-Vivo',
  '骸骨の死刑執行人': 'Carrasco Esqueleto',
  '冥界の番人': 'Carcereiro Infernal',
  '冥界の王': 'Rei do Submundo',
};

export const TRAP_LABELS_PT_BR = {
  '地面トゲ': 'Espinhos',
  '頭上トゲ': 'Espinhos no Teto',
  '回転刃': 'Serra Giratória',
  '巨大歯車': 'Engrenagem',
  '障害物': 'Obstáculo',
  '段差': 'Mureta',
  '床槍': 'Lança de Chão',
  '落とし穴': 'Buraco',
  '崩れた甲板': 'Convés Quebrado',
  '溶岩裂け目': 'Fenda de Lava',
  '崩落床': 'Piso Frágil',
  '石柱プレス': 'Pilar Prensa',
  '振り子罠': 'Pêndulo',
  '振り子ハンマー': 'Martelo Pêndulo',
  '振り子船具': 'Mastro Pêndulo',
  '振り子斧': 'Machado Pêndulo',
  '回転火炎棒': 'Barra de Fogo',
  '食虫植物': 'Planta Carnívora',
  '巨大蛇': 'Cobra Gigante',
  '巨大な手': 'Mão Esquelética',
  'ミミック': 'Baú Mímico',
  '火柱': 'Pilar de Fogo',
  '溶岩の波': 'Onda de Lava',
  '矢': 'Flecha',
  '毒矢': 'Flecha Venenosa',
  '槍': 'Lança Voadora',
  '戦斧': 'Machado de Guerra',
  'ブーメラン': 'Bumerangue',
  '砲弾': 'Bala de Canhão',
  '火球': 'Bola de Fogo',
  '大岩': 'Pedra Rolante',
  '鉄球': 'Bola de Ferro',
  '大樽': 'Barril Rolante',
  '雪玉': 'Bola de Neve',
  '骸骨の頭': 'Caveira Saltitante',
  '溶岩弾': 'Bola de Magma',
  '落石': 'Pedra Caindo',
  '氷柱': 'Estalactite',
  '矢の雨': 'Chuva de Flechas',
  '落下石像': 'Estátua Caindo',
  '落雷': 'Raio',
  '幽霊の群れ': 'Bando Fantasma',
  'ドミノ石柱': 'Pilar Dominó',
  '爆発樽': 'Barril de Pólvora',
  '爆発する樽': 'Barril Explosivo',
  '踏みスイッチ': 'Botão de Chão',
  'シーソー床': 'Gangorra',
  '流砂': 'Areia Movediça',
  'コンベア': 'Esteira',
  '氷床': 'Gelo Escorregadio',
  '強風': 'Ventania',
  '間欠泉': 'Gêiser',
  '飛来物': 'Projétil',
  '罠': 'Armadilha',
};

export const STAGE_NAMES_ZH_TW = {
  tomb: '法老的古墓',
  jungle: '受詛咒的叢林神殿',
  crypt: '中世紀地下墓穴',
  wreck: '海盜沉船墓場',
  palace: '東方皇帝陵',
  ice: '冰封古代墳墓',
  lava: '冥界之王陵墓',
  vault: '亡靈大反撲',
};

export const LOOT_NAMES_ZH_TW = {
  tomb: '受詛咒的黃金聖甲蟲',
  jungle: '翡翠偶像',
  crypt: '騎士聖杯',
  wreck: '黃金王冠',
  palace: '皇帝的翡翠玉璽',
  ice: '傳說藍寶石',
  lava: '黑曜石秘寶',
  vault: '格林的大批寶藏',
};

export const ACTOR_NAMES_ZH_TW = {
  'グリム・バックリー': '格林‧巴克利',
  '古代のミイラ': '古代木乃伊',
  '骸骨兵士': '骷髏士兵',
  '怒れるファラオ': '暴怒法老',
  '古代の槍兵': '古代槍兵',
  '仮面の戦士': '面具戰士',
  '神殿の呪術師': '神殿巫師',
  '神殿の守護者': '神殿守護者',
  '重装甲の骸骨騎士': '重甲骷髏騎士',
  '下級骸骨騎士': '下級骷髏騎士',
  '首なし騎士': '無頭騎士',
  '骸骨船長': '骷髏船長',
  '片腕の海賊': '獨臂海盜',
  '骸骨砲手': '骷髏砲手',
  '亡霊航海士': '幽靈航海士',
  '骸骨船員': '骷髏船員',
  'キョンシー': '殭屍',
  '下級キョンシー': '下級殭屍',
  '死者の武将': '亡靈武將',
  '怒れる皇帝': '暴怒皇帝',
  '骸骨ヴァイキング': '骷髏維京人',
  '不死の戦士': '不死戰士',
  '亡霊の祭司': '幽靈祭司',
  '死者の族長': '亡靈族長',
  '死者の魔術師': '亡靈魔術師',
  '骸骨の死刑執行人': '骷髏劊子手',
  '冥界の番人': '冥界守衛',
  '冥界の王': '冥界之王',
};

export const TRAP_LABELS_ZH_TW = {
  '地面トゲ': '地面尖刺',
  '頭上トゲ': '頭頂尖刺',
  '回転刃': '旋轉刀刃',
  '巨大歯車': '巨大齒輪',
  '障害物': '障礙物',
  '段差': '石階',
  '床槍': '地板長槍',
  '落とし穴': '陷阱坑',
  '崩れた甲板': '破損甲板',
  '溶岩裂け目': '熔岩裂縫',
  '崩落床': '崩塌地板',
  '石柱プレス': '壓頂石柱',
  '振り子罠': '擺錘陷阱',
  '振り子ハンマー': '擺錘巨鎚',
  '振り子船具': '擺盪船具',
  '振り子斧': '擺錘巨斧',
  '回転火炎棒': '旋轉火炎棒',
  '食虫植物': '食人花',
  '巨大蛇': '巨蛇',
  '巨大な手': '巨大骨手',
  'ミミック': '寶箱怪',
  '火柱': '火柱',
  '溶岩の波': '熔岩浪潮',
  '矢': '箭矢',
  '毒矢': '毒箭',
  '槍': '飛槍',
  '戦斧': '戰斧',
  'ブーメラン': '迴力鏢',
  '砲弾': '砲彈',
  '火球': '火球',
  '大岩': '巨岩',
  '鉄球': '鐵球',
  '大樽': '滾動木桶',
  '雪玉': '巨大雪球',
  '骸骨の頭': '彈跳骷髏頭',
  '溶岩弾': '熔岩彈',
  '落石': '落石',
  '氷柱': '冰柱',
  '矢の雨': '箭雨',
  '落下石像': '墜落石像',
  '落雷': '落雷',
  '幽霊の群れ': '幽靈群',
  'ドミノ石柱': '骨牌石柱',
  '爆発樽': '火藥桶',
  '爆発する樽': '炸藥桶',
  '踏みスイッチ': '踩踏開關',
  'シーソー床': '蹺蹺板甲板',
  '流砂': '流沙',
  'コンベア': '輸送帶',
  '氷床': '冰面地板',
  '強風': '強風',
  '間欠泉': '間歇泉',
  '飛来物': '飛來物',
  '罠': '陷阱',
};

export function tStageName(stage, lang = currentLang) {
  if (!stage) return '';
  if (lang === 'en') return STAGE_NAMES_EN[stage.theme] || stage.name;
  if (lang === 'es') return STAGE_NAMES_ES[stage.theme] || stage.name;
  if (lang === 'pt-BR') return STAGE_NAMES_PT_BR[stage.theme] || stage.name;
  if (lang === 'zh-TW') return STAGE_NAMES_ZH_TW[stage.theme] || stage.name;
  return stage.name;
}

export function tLootName(stage, lang = currentLang) {
  if (!stage) return '';
  if (lang === 'en') return LOOT_NAMES_EN[stage.theme] || stage.loot;
  if (lang === 'es') return LOOT_NAMES_ES[stage.theme] || stage.loot;
  if (lang === 'pt-BR') return LOOT_NAMES_PT_BR[stage.theme] || stage.loot;
  if (lang === 'zh-TW') return LOOT_NAMES_ZH_TW[stage.theme] || stage.loot;
  return stage.loot;
}

export function tActorName(name, lang = currentLang) {
  if (!name) return '';
  if (lang === 'en') return ACTOR_NAMES_EN[name] || name;
  if (lang === 'es') return ACTOR_NAMES_ES[name] || name;
  if (lang === 'pt-BR') return ACTOR_NAMES_PT_BR[name] || name;
  if (lang === 'zh-TW') return ACTOR_NAMES_ZH_TW[name] || name;
  return name;
}

export function tTrapLabel(label, lang = currentLang) {
  if (!label) return '';
  if (lang === 'en') return TRAP_LABELS_EN[label] || label;
  if (lang === 'es') return TRAP_LABELS_ES[label] || label;
  if (lang === 'pt-BR') return TRAP_LABELS_PT_BR[label] || label;
  if (lang === 'zh-TW') return TRAP_LABELS_ZH_TW[label] || label;
  return label;
}

// =============================================================================
// Static DOM / Settings / Canvas / PWA / Orientation Text Dictionary
// =============================================================================

export const SYSTEM_COPY = {
  ja: {
    docTitle: '盗掘ダッシュ！ — Ver.10.0 GAME JAM EDITION | Tovrinea Studio',
    gameAria: '盗掘ダッシュ！',
    canvasAria: 'グリムと死者が走るコース',
    settingsAria: 'サウンド・演出・表示設定',
    stageSelectAria: 'ステージ選択',
    langSwitchAria: '言語切替',
    pauseTitleAttr: '一時停止 (P / ESC)',
    btnTitle: 'タイトルへ',
    btnTitleAttr: 'タイトル画面へ戻る',
    muteTitleAttr: 'ミュート切替',
    bgmTitleAttr: 'BGM音量',
    sfxTitleAttr: '効果音音量',
    shakeOn: '揺れON',
    shakeOff: '揺れOFF',
    shakeTitleAttr: '画面揺れ切替',
    fsEnterAttr: '全画面表示に切り替え',
    fsExitAttr: '全画面表示を解除',
    fsExitError: '全画面表示を解除できませんでした。ESCキーなどをお試しください。',
    fsStandaloneNotice: 'ホーム画面Webアプリとして全画面表示中です。',
    fsIosUnsupported: 'iPhoneでは共有メニューの「ホーム画面に追加」から全画面で起動できます（通常表示のままプレイ可能です）。',
    fsUnsupported: 'このブラウザーは全画面表示に非対応です（通常表示のままプレイできます）。',
    fsFailed: '全画面表示に切り替えられませんでした（通常表示のままプレイできます）。',
    progressLabel: '出口まで',
    remainingLabel: '残りの死者',
    jumpAria: 'ジャンプ',
    controlHtml: '<kbd>SPACE</kbd> / クリック / タップ',
    objective: '死者のHPを全員ゼロにして出口へ',
    calloutControls: '基本操作',
    calloutHint: '攻略ヒント',
    stageLocked: name => `${name}（未解放）`,
    installAppLabel: 'アプリとしてインストール',
    installAppAttr: 'ホーム画面やPCにアプリとしてインストール',
    installStarted: 'ホーム画面へのインストールを開始しました。',
    installDone: '盗掘ダッシュ！ をインストールしました！',
    iosModalTitle: 'ホーム画面へ追加する方法',
    iosModalLead: 'iPhone / iPad では Safari の共有メニューからアプリとしてインストールできます。',
    iosStep1: 'Safari の <strong>共有ボタン（□に↑）</strong> をタップ',
    iosStep2: 'メニューをスクロールして <strong>「ホーム画面に追加」</strong> を選択',
    iosStep3: '右上の <strong>「追加」</strong> をタップすると、次回からホーム画面より全画面で起動できます',
    iosModalClose: '閉じる',
    pwaUpdateText: '最新バージョンが利用可能です',
    pwaUpdateNow: '今すぐ更新',
    pwaUpdating: '更新中…',
    pwaUpdateLater: 'あとで',
    offlineBadge: 'オフラインモード（キャッシュでプレイ可能）',
    orientRecommended: '横画面でのプレイを推奨します',
    orientPwaPortrait: '端末を横向きにしてください',
    // Canvas in-game callouts
    canvasExit: '出口',
    canvasWaitOverhead: 'まだ跳ぶな…',
    canvasMultiTag: n => `×${n} 同時`,
    canvasJumpNow: '今だ！跳べ！',
    canvasStepSwitch: '跳ばずに踏め！',
    canvasRetryOverhead: '前回素通り・通過後に跳ぶ',
    canvasRetrySwitch: '前回未作動・跳ばずに踏む',
    canvasRetryGround: '前回素通り・早跳び狙い',
    canvasKillSync: '同調ジャンプで撃破！',
    canvasKillSwitch: 'スイッチ連鎖で撃破！',
    canvasKillBait: '避けた罠で撃破！',
    canvasHitFatal: label => `${label}で撃破！`,
    canvasHitDamage: label => `-1 ${label}`,
    canvasAllDefeatedFallback: '死者全滅！出口へ走れ！',
    canvasChainFallback: '連鎖発動!',
    canvasLastOneFallback: 'あと1体！仕留めろ！',
  },
  en: {
    docTitle: 'Tomb Dash! — Ver.10.0 GAME JAM EDITION | Tovrinea Studio',
    gameAria: 'Tomb Dash!',
    canvasAria: 'Course where Grim and the dead run',
    settingsAria: 'Audio, visual, and display settings',
    stageSelectAria: 'Stage select',
    langSwitchAria: 'Language switcher',
    pauseTitleAttr: 'Pause (P / ESC)',
    btnTitle: 'TITLE',
    btnTitleAttr: 'Back to Title',
    muteTitleAttr: 'Toggle Mute',
    bgmTitleAttr: 'BGM Volume',
    sfxTitleAttr: 'SFX Volume',
    shakeOn: 'SHAKE ON',
    shakeOff: 'SHAKE OFF',
    shakeTitleAttr: 'Toggle Screen Shake',
    fsEnterAttr: 'Enter Fullscreen',
    fsExitAttr: 'Exit Fullscreen',
    fsExitError: 'Could not exit fullscreen. Try pressing ESC.',
    fsStandaloneNotice: 'Running fullscreen as an installed Home Screen web app.',
    fsIosUnsupported: 'On iPhone, use Share -> "Add to Home Screen" for fullscreen play (you can keep playing right here too).',
    fsUnsupported: 'Fullscreen is not supported in this browser (you can play normally right here).',
    fsFailed: 'Could not switch to fullscreen (you can keep playing normally).',
    progressLabel: 'TO EXIT',
    remainingLabel: 'DEAD LEFT',
    jumpAria: 'Jump',
    controlHtml: '<kbd>SPACE</kbd> / Click / Tap',
    objective: "Drop every pursuer's HP to 0 before the exit",
    calloutControls: 'CONTROLS',
    calloutHint: 'PRO TIP',
    stageLocked: name => `${name} (Locked)`,
    installAppLabel: 'INSTALL APP',
    installAppAttr: 'Install as an app on your Home Screen or PC',
    installStarted: 'Starting app installation…',
    installDone: 'Installed Tomb Dash!',
    iosModalTitle: 'Add to Home Screen',
    iosModalLead: 'On iPhone / iPad, install this game from Safari’s Share menu.',
    iosStep1: 'Tap the <strong>Share button (□↑)</strong> in Safari',
    iosStep2: 'Scroll down and choose <strong>"Add to Home Screen"</strong>',
    iosStep3: 'Tap <strong>"Add"</strong> at the top right to launch fullscreen from your Home Screen',
    iosModalClose: 'Close',
    pwaUpdateText: 'A new version is available',
    pwaUpdateNow: 'Update Now',
    pwaUpdating: 'Updating…',
    pwaUpdateLater: 'Later',
    offlineBadge: 'Offline Mode (Playable from Cache)',
    orientRecommended: 'Landscape mode recommended',
    orientPwaPortrait: 'Please rotate your device to landscape',
    // Canvas in-game callouts
    canvasExit: 'EXIT',
    canvasWaitOverhead: 'HOLD IT…',
    canvasMultiTag: n => `×${n} MULTI`,
    canvasJumpNow: 'JUMP NOW!',
    canvasStepSwitch: 'STEP — NO JUMP!',
    canvasRetryOverhead: 'MISSED · JUMP AFTER IT PASSES',
    canvasRetrySwitch: 'SKIPPED · STEP ON SWITCH',
    canvasRetryGround: 'MISSED · JUMP EARLY',
    canvasKillSync: 'SYNC-JUMP KO!',
    canvasKillSwitch: 'SWITCH CHAIN KO!',
    canvasKillBait: 'TRAP BAIT KO!',
    canvasHitFatal: label => `${label} KO!`,
    canvasHitDamage: label => `-1 ${label}`,
    canvasAllDefeatedFallback: 'ALL DEAD DOWN! RUN FOR THE EXIT!',
    canvasChainFallback: 'CHAIN TRIGGERED!',
    canvasLastOneFallback: '1 LEFT! FINISH THEM!',
  },
  es: {
    docTitle: 'Tomb Dash! — Ver.10.0 GAME JAM EDITION | Tovrinea Studio',
    gameAria: 'Tomb Dash!',
    canvasAria: 'Recorrido donde corren Grim y los muertos',
    settingsAria: 'Ajustes de sonido, efectos y pantalla',
    stageSelectAria: 'Selección de nivel',
    langSwitchAria: 'Cambiar idioma',
    pauseTitleAttr: 'Pausa (P / ESC)',
    btnTitle: 'TÍTULO',
    btnTitleAttr: 'Volver al título',
    muteTitleAttr: 'Silenciar / activar sonido',
    bgmTitleAttr: 'Volumen de música',
    sfxTitleAttr: 'Volumen de efectos',
    shakeOn: 'VIBRA ON',
    shakeOff: 'VIBRA OFF',
    shakeTitleAttr: 'Activar/desactivar sacudida',
    fsEnterAttr: 'Pantalla completa',
    fsExitAttr: 'Salir de pantalla completa',
    fsExitError: 'No se pudo salir de pantalla completa. Prueba con ESC.',
    fsStandaloneNotice: 'En pantalla completa como app desde tu pantalla de inicio.',
    fsIosUnsupported: 'En iPhone, usa Compartir → «Añadir a pantalla de inicio» para jugar a pantalla completa.',
    fsUnsupported: 'Este navegador no soporta pantalla completa (puedes jugar normalmente).',
    fsFailed: 'No se pudo activar la pantalla completa (puedes seguir jugando así).',
    progressLabel: 'META',
    remainingLabel: 'MUERTOS',
    jumpAria: 'Saltar',
    controlHtml: '<kbd>SPACE</kbd> / Clic / Toque',
    objective: 'Deja a 0 el HP de todos los muertos y llega a la salida',
    calloutControls: 'CONTROLES',
    calloutHint: 'CONSEJO',
    stageLocked: name => `${name} (Bloqueado)`,
    installAppLabel: 'INSTALAR APP',
    installAppAttr: 'Instalar como app en tu dispositivo',
    installStarted: 'Iniciando instalación de la app…',
    installDone: '¡Tomb Dash! instalado!',
    iosModalTitle: 'Añadir a pantalla de inicio',
    iosModalLead: 'En iPhone / iPad, instala el juego desde el menú Compartir de Safari.',
    iosStep1: 'Toca el botón <strong>Compartir (□↑)</strong> en Safari',
    iosStep2: 'Desliza y elige <strong>«Añadir a pantalla de inicio»</strong>',
    iosStep3: 'Toca <strong>«Añadir»</strong> arriba a la derecha para abrirlo a pantalla completa',
    iosModalClose: 'Cerrar',
    pwaUpdateText: 'Hay una nueva versión disponible',
    pwaUpdateNow: 'Actualizar',
    pwaUpdating: 'Actualizando…',
    pwaUpdateLater: 'Luego',
    offlineBadge: 'Modo sin conexión (jugable desde caché)',
    orientRecommended: 'Se recomienda jugar en horizontal',
    orientPwaPortrait: 'Gira tu dispositivo en horizontal',
    // Canvas in-game callouts (concise to avoid clipping)
    canvasExit: 'SALIDA',
    canvasWaitOverhead: 'ESPERA…',
    canvasMultiTag: n => `×${n} MULTI`,
    canvasJumpNow: '¡SALTA YA!',
    canvasStepSwitch: '¡PISA, NO SALTES!',
    canvasRetryOverhead: 'FALLADO · SALTA TRAS PASAR',
    canvasRetrySwitch: 'OMITIDO · PISA EL BOTÓN',
    canvasRetryGround: 'FALLADO · SALTA ANTES',
    canvasKillSync: '¡KO EN SYNC!',
    canvasKillSwitch: '¡KO CADENA!',
    canvasKillBait: '¡KO TRAMPA!',
    canvasHitFatal: label => `¡KO: ${label}!`,
    canvasHitDamage: label => `-1 ${label}`,
    canvasAllDefeatedFallback: '¡TODOS CAÍDOS! ¡A LA SALIDA!',
    canvasChainFallback: '¡CADENA!',
    canvasLastOneFallback: '¡QUEDA 1! ¡REMÁTALO!',
  },
  'pt-BR': {
    docTitle: 'Tomb Dash! — Ver.10.0 GAME JAM EDITION | Tovrinea Studio',
    gameAria: 'Tomb Dash!',
    canvasAria: 'Percurso onde Grim e os mortos correm',
    settingsAria: 'Ajustes de som, efeitos e tela',
    stageSelectAria: 'Seleção de fase',
    langSwitchAria: 'Mudar idioma',
    pauseTitleAttr: 'Pausar (P / ESC)',
    btnTitle: 'TÍTULO',
    btnTitleAttr: 'Voltar ao título',
    muteTitleAttr: 'Ativar/desativar som',
    bgmTitleAttr: 'Volume da música',
    sfxTitleAttr: 'Volume dos efeitos',
    shakeOn: 'TREME ON',
    shakeOff: 'TREME OFF',
    shakeTitleAttr: 'Ativar/desativar tremor de tela',
    fsEnterAttr: 'Tela cheia',
    fsExitAttr: 'Sair da tela cheia',
    fsExitError: 'Não foi possível sair da tela cheia. Tente pressionar ESC.',
    fsStandaloneNotice: 'Rodando em tela cheia como app da tela inicial.',
    fsIosUnsupported: 'No iPhone, use Compartilhar → “Adicionar à Tela de Início” para jogar em tela cheia.',
    fsUnsupported: 'Este navegador não suporta tela cheia (você pode jogar normalmente aqui).',
    fsFailed: 'Não foi possível ativar a tela cheia (você pode continuar jogando normalmente).',
    progressLabel: 'SAÍDA',
    remainingLabel: 'MORTOS',
    jumpAria: 'Pular',
    controlHtml: '<kbd>SPACE</kbd> / Clique / Toque',
    objective: 'Zere o HP de todos os mortos e chegue à saída',
    calloutControls: 'CONTROLES',
    calloutHint: 'DICA',
    stageLocked: name => `${name} (Bloqueada)`,
    installAppLabel: 'INSTALAR APP',
    installAppAttr: 'Instalar como app no celular ou PC',
    installStarted: 'Iniciando instalação do app…',
    installDone: 'Tomb Dash! instalado!',
    iosModalTitle: 'Adicionar à Tela de Início',
    iosModalLead: 'No iPhone / iPad, instale o jogo pelo menu Compartilhar do Safari.',
    iosStep1: 'Toque no botão <strong>Compartilhar (□↑)</strong> no Safari',
    iosStep2: 'Role e selecione <strong>“Adicionar à Tela de Início”</strong>',
    iosStep3: 'Toque em <strong>“Adicionar”</strong> no topo direito para abrir em tela cheia',
    iosModalClose: 'Fechar',
    pwaUpdateText: 'Nova versão disponível',
    pwaUpdateNow: 'Atualizar',
    pwaUpdating: 'Atualizando…',
    pwaUpdateLater: 'Depois',
    offlineBadge: 'Modo offline (jogável pelo cache)',
    orientRecommended: 'Recomendamos jogar na horizontal',
    orientPwaPortrait: 'Gire o aparelho para a horizontal',
    // Canvas in-game callouts (concise to avoid clipping)
    canvasExit: 'SAÍDA',
    canvasWaitOverhead: 'ESPERA…',
    canvasMultiTag: n => `×${n} MULTI`,
    canvasJumpNow: 'PULA AGORA!',
    canvasStepSwitch: 'PISA, NÃO PULA!',
    canvasRetryOverhead: 'ERROU · PULE APÓS PASSAR',
    canvasRetrySwitch: 'PULOU · PISE NO BOTÃO',
    canvasRetryGround: 'ERROU · PULE ANTES',
    canvasKillSync: 'KO NO SYNC!',
    canvasKillSwitch: 'KO EM CADEIA!',
    canvasKillBait: 'KO NA ARMADILHA!',
    canvasHitFatal: label => `KO: ${label}!`,
    canvasHitDamage: label => `-1 ${label}`,
    canvasAllDefeatedFallback: 'TODOS DERROTADOS! PARA A SAÍDA!',
    canvasChainFallback: 'CADEIA!',
    canvasLastOneFallback: 'FALTA 1! ACABE COM ELE!',
  },
  'zh-TW': {
    docTitle: '盜墓衝刺！ — Ver.10.0 GAME JAM EDITION | Tovrinea Studio',
    gameAria: '盜墓衝刺！',
    canvasAria: '格林與亡靈奔跑的關卡路線',
    settingsAria: '音效、演出與顯示設定',
    stageSelectAria: '選擇關卡',
    langSwitchAria: '切換語言',
    pauseTitleAttr: '暫停 (P / ESC)',
    btnTitle: '回標題',
    btnTitleAttr: '返回標題畫面',
    muteTitleAttr: '切換靜音',
    bgmTitleAttr: '背景音樂音量',
    sfxTitleAttr: '音效音量',
    shakeOn: '震動開',
    shakeOff: '震動關',
    shakeTitleAttr: '切換畫面震動',
    fsEnterAttr: '切換為全螢幕顯示',
    fsExitAttr: '退出全螢幕顯示',
    fsExitError: '無法退出全螢幕顯示，請嘗試按下 ESC 鍵。',
    fsStandaloneNotice: '目前正以主畫面網頁應用程式全螢幕模式執行。',
    fsIosUnsupported: '在 iPhone 上，可透過 Safari 分享選單的「加入主畫面」以全螢幕啟動（也可直接在此遊玩）。',
    fsUnsupported: '此瀏覽器不支援全螢幕顯示（可直接以一般畫面遊玩）。',
    fsFailed: '無法切換至全螢幕顯示（可直接以一般畫面繼續遊玩）。',
    progressLabel: '距離出口',
    remainingLabel: '剩餘亡靈',
    jumpAria: '跳躍',
    controlHtml: '<kbd>SPACE</kbd> / 點擊 / 輕觸',
    objective: '將所有亡靈的 HP 歸零並逃往出口',
    calloutControls: '基本操作',
    calloutHint: '攻略提示',
    stageLocked: name => `${name}（尚未解鎖）`,
    installAppLabel: '安裝應用程式',
    installAppAttr: '安裝至主畫面或電腦作為應用程式遊玩',
    installStarted: '正在開始安裝應用程式…',
    installDone: '已安裝「盜墓衝刺！」！',
    iosModalTitle: '加入主畫面的方法',
    iosModalLead: '在 iPhone / iPad 上，可透過 Safari 的分享選單安裝為應用程式。',
    iosStep1: '輕觸 Safari 的 <strong>分享按鈕（□↑）</strong>',
    iosStep2: '捲動選單並選擇 <strong>「加入主畫面」</strong>',
    iosStep3: '輕觸右上角的 <strong>「新增」</strong>，之後即可從主畫面全螢幕啟動',
    iosModalClose: '關閉',
    pwaUpdateText: '已有最新版本可供更新',
    pwaUpdateNow: '立即更新',
    pwaUpdating: '更新中…',
    pwaUpdateLater: '稍後再說',
    offlineBadge: '離線模式（可透過快取遊玩）',
    orientRecommended: '建議使用橫向畫面遊玩',
    orientPwaPortrait: '請將裝置轉為橫向',
    // Canvas in-game callouts
    canvasExit: '出口',
    canvasWaitOverhead: '先別跳…',
    canvasMultiTag: n => `×${n} 同時`,
    canvasJumpNow: '就是現在！跳！',
    canvasStepSwitch: '別跳、直接踩！',
    canvasRetryOverhead: '上次擦身‧通過後再跳',
    canvasRetrySwitch: '上次未觸發‧別跳直接踩',
    canvasRetryGround: '上次擦身‧提早起跳',
    canvasKillSync: '同步跳躍擊破！',
    canvasKillSwitch: '開關連鎖擊破！',
    canvasKillBait: '陷阱誘殺擊破！',
    canvasHitFatal: label => `${label}擊破！`,
    canvasHitDamage: label => `-1 ${label}`,
    canvasAllDefeatedFallback: '亡靈全滅！衝向出口！',
    canvasChainFallback: '連鎖發動！',
    canvasLastOneFallback: '剩最後 1 隻！解決牠！',
  },
};

export function sys(lang = currentLang) {
  return SYSTEM_COPY[lang] || SYSTEM_COPY.ja;
}
