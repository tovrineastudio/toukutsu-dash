// =============================================================================
// Centralized JP / EN Localization & Language Preference Manager
// Ver.10.0 GAME JAM EDITION — Independent from game save data (progress.js)
// =============================================================================

export const LANG_STORAGE_KEY = 'tovrinea.project-grim.lang.v1';
export const SUPPORTED_LANGS = ['ja', 'en'];

let currentLang = readSavedLang();
const listeners = new Set();

function normalizeLang(value) {
  return value === 'en' ? 'en' : 'ja';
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

export function tStageName(stage, lang = currentLang) {
  if (!stage) return '';
  if (lang === 'en') return STAGE_NAMES_EN[stage.theme] || stage.name;
  return stage.name;
}

export function tLootName(stage, lang = currentLang) {
  if (!stage) return '';
  if (lang === 'en') return LOOT_NAMES_EN[stage.theme] || stage.loot;
  return stage.loot;
}

export function tActorName(name, lang = currentLang) {
  if (!name) return '';
  if (lang === 'en') return ACTOR_NAMES_EN[name] || name;
  return name;
}

export function tTrapLabel(label, lang = currentLang) {
  if (!label) return '';
  if (lang === 'en') return TRAP_LABELS_EN[label] || label;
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
};

export function sys(lang = currentLang) {
  return SYSTEM_COPY[lang] || SYSTEM_COPY.ja;
}
