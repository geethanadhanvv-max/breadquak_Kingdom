const state = {
  bread: 0,
  totalBread: 0,
  feathers: 0,
  clicks: 0,
  bestCombo: 0,
  rebirths: 0,
  lastClickTime: 0,
  comboCount: 0,
  soundEnabled: true,
  autoSave: true,
  disableTrading: false,
  autoFeedEnabled: false,
  autoFeedThreshold: 50,
  hungryWarningShown: false,
  upgrades: [],
  ducks: [],
  currentDuckIndex: 0,
  hatchPoints: 0,
  food: 100,
  maxFood: 100,
  isDead: false,
  achievements: [],
  currentUser: null,
  currentEvent: null,
  eventEndTime: 0,
  nextEventTime: Date.now() + 600000, // 10 min
};

const shopItems = [
  {
    id: 'baby-duck',
    name: 'Baby Duck',
    description: '+1 bread/sec',
    baseCost: 25,
    costGrowth: 1.18,
    count: 0,
    effect: () => ({ breadPerSec: 1 }),
    icon: '🍼',
  },
  {
    id: 'bread-farm',
    name: 'Bread Farm',
    description: '+10 bread/sec',
    baseCost: 220,
    costGrowth: 1.2,
    count: 0,
    effect: () => ({ breadPerSec: 10 }),
    icon: '🌾',
  },
  {
    id: 'duck-school',
    name: 'Duck School',
    description: '2x multiplier',
    baseCost: 1200,
    costGrowth: 1.4,
    count: 0,
    effect: () => ({ multiplier: 2 }),
    icon: '🎓',
  },
  {
    id: 'golden-pond',
    name: 'Golden Pond',
    description: '3x multiplier',
    baseCost: 5600,
    costGrowth: 1.5,
    count: 0,
    effect: () => ({ multiplier: 3 }),
    icon: '🏞️',
  },
  {
    id: 'duck-army',
    name: 'Duck Army',
    description: '+100 bread/sec',
    baseCost: 21000,
    costGrowth: 1.22,
    count: 0,
    effect: () => ({ breadPerSec: 100 }),
    icon: '🛡️',
  },
];

const duckVariants = [
  { id: 'common-duck', name: 'Common Duck', rarity: 'Common', hatchCost: 20, desc: 'A friendly starter duck.', badge: '🦆', color: 'radial-gradient(circle at top, #fff5b7 0%, #ffde7c 60%, #f5c434 100%)', multiplier: 1.02 },
  { id: 'mud-duck', name: 'Mud Duck', rarity: 'Uncommon', hatchCost: 45, desc: 'Loves puddles.', badge: '🟤', color: 'radial-gradient(circle at top, #d8c19c 0%, #8b6f48 60%, #5a3c1d 100%)', multiplier: 1.05 },
  { id: 'snow-duck', name: 'Snow Duck', rarity: 'Rare', hatchCost: 95, desc: 'Chilly and crisp.', badge: '❄️', color: 'radial-gradient(circle at top, #f8fcff 0%, #d1e6ff 55%, #9abbf0 100%)', multiplier: 1.1 },
  { id: 'forest-duck', name: 'Forest Duck', rarity: 'Legendary', hatchCost: 220, desc: 'Woodland wanderer.', badge: '🌲', color: 'radial-gradient(circle at top, #c9f4a4 0%, #72c069 55%, #2f5d34 100%)', multiplier: 1.18 },
  { id: 'cool-duck', name: 'Cool Duck', rarity: 'Mythical', hatchCost: 520, desc: 'Shades and swagger.', badge: '😎', color: 'radial-gradient(circle at top, #ffe4a4 0%, #ffd26e 55%, #d9923b 100%)', multiplier: 1.28 },
  { id: 'robo-duck', name: 'Robo Duck', rarity: 'Secret', hatchCost: 1300, desc: 'Mechanical quack.', badge: '🤖', color: 'radial-gradient(circle at top, #c8d8ff 0%, #7c9cff 55%, #24386e 100%)', multiplier: 1.42 },
  { id: 'galaxy-duck', name: 'Galaxy Duck', rarity: 'Devine', hatchCost: 3300, desc: 'Star-born champion.', badge: '🌌', color: 'radial-gradient(circle at top, #b597ff 0%, #5d35df 55%, #180f3b 100%)', multiplier: 1.7 },
  { id: 'godly-duck', name: 'Godly Duck', rarity: 'Godly', hatchCost: 9000, desc: 'A divine champion of bread.', badge: '👑', color: 'radial-gradient(circle at top, #ffe5d8 0%, #ffb85a 55%, #b86b1b 100%)', multiplier: 2.2 },
  // Mutations
  { id: 'fire-duck', name: 'Fire Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Blazing hot mutation.', badge: '🔥', color: 'radial-gradient(circle at top, #ffadad 0%, #ff6b6b 60%, #cc0000 100%)', multiplier: 1.5 },
  { id: 'water-duck', name: 'Water Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Aqua mutation.', badge: '💧', color: 'radial-gradient(circle at top, #add8ff 0%, #6bb6ff 60%, #0066cc 100%)', multiplier: 1.5 },
  { id: 'earth-duck', name: 'Earth Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Grounded mutation.', badge: '🌍', color: 'radial-gradient(circle at top, #d8ffad 0%, #b6ff6b 60%, #66cc00 100%)', multiplier: 1.5 },
  { id: 'air-duck', name: 'Air Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Windy mutation.', badge: '💨', color: 'radial-gradient(circle at top, #ffffff 0%, #e6f7ff 60%, #b3e0ff 100%)', multiplier: 1.5 },
  { id: 'lightning-duck', name: 'Lightning Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Electric mutation.', badge: '⚡', color: 'radial-gradient(circle at top, #ffffad 0%, #ffff6b 60%, #cccc00 100%)', multiplier: 2.0 },
  { id: 'ice-duck', name: 'Ice Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Frozen mutation.', badge: '🧊', color: 'radial-gradient(circle at top, #e6f7ff 0%, #b3e0ff 60%, #4d94ff 100%)', multiplier: 2.0 },
  { id: 'shadow-duck', name: 'Shadow Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Dark mutation.', badge: '🌑', color: 'radial-gradient(circle at top, #4d4d4d 0%, #333333 60%, #000000 100%)', multiplier: 2.5 },
  { id: 'light-duck', name: 'Light Duck', rarity: 'Mutation', hatchCost: 0, desc: 'Radiant mutation.', badge: '☀️', color: 'radial-gradient(circle at top, #ffffe6 0%, #ffffb3 60%, #ffff66 100%)', multiplier: 2.5 },
];

const achievementTemplates = [
  { id: 'first-click', name: 'First Click', description: 'Click the duck once.', condition: s => s.clicks >= 1 },
  { id: 'bread-beginner', name: 'Bread Beginner', description: 'Collect 100 bread.', condition: s => s.totalBread >= 100 },
  { id: 'auto-ducker', name: 'Auto Ducker', description: 'Own 5 auto income upgrades.', condition: s => shopItems[0].count + shopItems[1].count + shopItems[4].count >= 5 },
  { id: 'millionaire', name: 'Bread Millionaire', description: 'Gain 1,000,000 total bread.', condition: s => s.totalBread >= 1000000 },
  { id: 'combo-king', name: 'Combo King', description: 'Reach a 10-click combo.', condition: s => s.bestCombo >= 10 },
  { id: 'rebirth-beginner', name: 'Rebirth Beginner', description: 'Rebirth once.', condition: s => s.rebirths >= 1 },
];

const eventTemplates = [
  { id: 'double-luck', name: '2x Luck Event', duration: 300000, desc: 'Double critical chance!', effect: { luckMultiplier: 2 }, mutationChance: 0 },
  { id: 'quad-luck', name: '4x Luck Event', duration: 300000, desc: 'Quadruple critical chance!', effect: { luckMultiplier: 4 }, mutationChance: 0 },
  { id: 'galaxy-event', name: 'Galaxy Event', duration: 300000, desc: 'Galaxy mutations and 2x multiplier!', effect: { multiplier: 2 }, mutationChance: 0.2, mutationType: 'galaxy' },
  { id: 'alien-invasion', name: 'Alien Invasion', duration: 300000, desc: 'Alien mutations and 4x multiplier!', effect: { multiplier: 4 }, mutationChance: 0.03, mutationType: 'alien' },
  { id: 'party-time', name: 'Duck Party', duration: 300000, desc: '5x luck for party time!', effect: { luckMultiplier: 5 }, mutationChance: 0 },
  { id: 'time-warp', name: 'Time Warp', duration: 300000, desc: '10x multiplier for 5 minutes!', effect: { multiplier: 10 }, mutationChance: 0 },
  { id: 'bread-rain', name: 'Bread Rain', duration: 300000, desc: 'Extra bread per click!', effect: { clickBonus: 10 }, mutationChance: 0 },
  { id: 'golden-hour', name: 'Golden Hour', duration: 300000, desc: 'Everything is golden!', effect: { multiplier: 3, luckMultiplier: 2 }, mutationChance: 0.1, mutationType: 'golden' },
];

const selectors = {
  breadValue: document.getElementById('breadValue'),
  breadRate: document.getElementById('breadRate'),
  featherValue: document.getElementById('featherValue'),
  shopList: document.getElementById('shopList'),
  duckGrid: document.getElementById('duckGrid'),
  duckButton: document.getElementById('duckButton'),
  foodBar: document.getElementById('foodBar'),
  hatchBar: document.getElementById('hatchBar'),
  foodValue: document.getElementById('foodValue'),
  hatchValue: document.getElementById('hatchValue'),
  feedBtn: document.getElementById('feedBtn'),
  hatchBtn: document.getElementById('hatchBtn'),
  deathOverlay: document.getElementById('deathOverlay'),
  retryBtn: document.getElementById('retryBtn'),
  toastContainer: document.getElementById('toastContainer'),
  particleLayer: document.getElementById('particleLayer'),
  achievementsModal: document.getElementById('achievementsModal'),
  achievementList: document.getElementById('achievementList'),
  statsModal: document.getElementById('statsModal'),
  settingsModal: document.getElementById('settingsModal'),
  achievementsBtn: document.getElementById('achievementsBtn'),
  statsBtn: document.getElementById('statsBtn'),
  settingsBtn: document.getElementById('settingsBtn'),
  soundToggle: document.getElementById('soundToggle'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  autoSaveBtn: document.getElementById('autoSaveBtn'),
  statClicks: document.getElementById('statClicks'),
  statTotalBread: document.getElementById('statTotalBread'),
  statRebirths: document.getElementById('statRebirths'),
  statCombo: document.getElementById('statCombo'),
  nextFeathers: document.getElementById('nextFeathers'),
  rebirthBtn: document.getElementById('rebirthBtn'),
  navBtns: document.querySelectorAll('.nav-btn'),
  tabBtns: document.querySelectorAll('.tab-btn'),
  loginOverlay: document.getElementById('loginOverlay'),
  loadingOverlay: document.getElementById('loadingOverlay'),
  gameShell: document.getElementById('gameShell'),
  usernameInput: document.getElementById('usernameInput'),
  loginBtn: document.getElementById('loginBtn'),
  loginError: document.getElementById('loginError'),
  userStatus: document.getElementById('userStatus'),
  currentUserDisplay: document.getElementById('currentUserDisplay'),
  tradeSearchInput: document.getElementById('tradeSearchInput'),
  tradeUserList: document.getElementById('tradeUserList'),
  tradeDetail: document.getElementById('tradeDetail'),
  myTradeDucks: document.getElementById('myTradeDucks'),
  helpBtn: document.getElementById('helpBtn'),
  disableTradingBtn: document.getElementById('disableTradingBtn'),
  autoFeedBtn: document.getElementById('autoFeedBtn'),
  autoFeedThreshold: document.getElementById('autoFeedThreshold'),
  autoFeedThresholdValue: document.getElementById('autoFeedThresholdValue'),
  logoutBtn: document.getElementById('logoutBtn'),
  tutorialPromptOverlay: document.getElementById('tutorialPromptOverlay'),
  tutorialOverlay: document.getElementById('tutorialOverlay'),
  tutorialYesBtn: document.getElementById('tutorialYesBtn'),
  tutorialNoBtn: document.getElementById('tutorialNoBtn'),
  tutorialDoneBtn: document.getElementById('tutorialDoneBtn'),
  username: document.getElementById('username'),
  password: document.getElementById('password'),
  signupBtn: document.getElementById('signupBtn'),
  loginError: document.getElementById('loginError'),
  eventTimer: document.getElementById('eventTimer'),
  modals: document.querySelectorAll('.modal'),
};

const saveKey = 'breadquack_kingdom_v1';
const profilesKey = 'breadquack_kingdom_users_v1';
let currentUser = null;
let allUsers = [];

function getBreadPerSecond() {
  let income = 0;
  shopItems.forEach(item => {
    const effect = item.effect();
    if (effect.breadPerSec) income += effect.breadPerSec * item.count;
  });
  const multiplier = getMultiplier();
  return income * multiplier;
}

function getCollectionMultiplier() {
  return state.ducks.reduce((mult, id) => {
    const variant = duckVariants.find(v => v.id === id);
    return variant ? mult * variant.multiplier : mult;
  }, 1);
}

function getMultiplier() {
  let result = 1;
  shopItems.forEach(item => {
    const effect = item.effect();
    if (effect.multiplier) {
      result *= Math.pow(effect.multiplier, item.count);
    }
  });
  if (state.feathers > 0) result *= 1 + state.feathers * 0.02;
  result *= getCollectionMultiplier();
  result *= getEventMultiplier();
  return result;
}

function getClickPower() {
  return Math.max(1, 1 + Math.floor(state.feathers * 0.1));
}

function getCurrentTargetDuck() {
  return duckVariants.find(variant => !state.ducks.includes(variant.id));
}

function canHatchNextDuck() {
  const target = getCurrentTargetDuck();
  return target && state.hatchPoints >= target.hatchCost;
}

function loadUsers() {
  const saved = localStorage.getItem(profilesKey);
  allUsers = [];
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (Array.isArray(data)) {
      allUsers = data;
    }
  } catch (error) {
    console.warn('Failed to load user list', error);
  }
}

function saveUsers() {
  localStorage.setItem(profilesKey, JSON.stringify(allUsers));
}

function saveCurrentProfile() {
  if (!currentUser) return;
  currentUser.saveData = {
    bread: state.bread,
    totalBread: state.totalBread,
    feathers: state.feathers,
    clicks: state.clicks,
    bestCombo: state.bestCombo,
    rebirths: state.rebirths,
    comboCount: state.comboCount,
    soundEnabled: state.soundEnabled,
    autoSave: state.autoSave,
    achievements: state.achievements,
    ducks: state.ducks,
    currentDuckIndex: state.currentDuckIndex,
    hatchPoints: state.hatchPoints,
    food: state.food,
    disableTrading: state.disableTrading,
    autoFeedEnabled: state.autoFeedEnabled,
    autoFeedThreshold: state.autoFeedThreshold,
    currentEvent: state.currentEvent,
    eventEndTime: state.eventEndTime,
    nextEventTime: state.nextEventTime,
    upgrades: shopItems.map(item => item.count),
  };
  saveUsers();
}

function validatePassword(password) {
  if (typeof password !== 'string') return 'Enter a valid password.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  return null;
}

function hashPassword(password) {
  // Simple hash for demo purposes; in production, use proper hashing
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
}

function getUserProfile(username) {
  return allUsers.find(profile => profile.username.toLowerCase() === username.toLowerCase());
}

function showLoginError(message) {
  selectors.loginError.textContent = message;
}

function showLoading(show) {
  selectors.loadingOverlay.classList.toggle('hidden', !show);
}

function setActiveUser(profile) {
  currentUser = profile;
  if (!currentUser) return;
  if (currentUser.firstTime === undefined) currentUser.firstTime = false;
  selectors.currentUserDisplay.textContent = currentUser.username;
  selectors.userStatus.classList.add('online');
  selectors.userStatus.classList.remove('offline');
  currentUser.lastSeen = Date.now();
  saveUsers();
}

function showTutorialPrompt() {
  selectors.tutorialPromptOverlay.classList.remove('hidden');
}

function openTutorial() {
  selectors.tutorialPromptOverlay.classList.add('hidden');
  selectors.tutorialOverlay.classList.remove('hidden');
}

function closeTutorial() {
  selectors.tutorialPromptOverlay.classList.add('hidden');
  selectors.tutorialOverlay.classList.add('hidden');
  if (currentUser) {
    currentUser.firstTime = false;
    saveUsers();
  }
}

function completeTutorial() {
  closeTutorial();
  startGameplay();
}

function startGameplay() {
  selectors.tabBtns.forEach(btn => btn.classList.remove('active'));
  const defaultTab = document.querySelector('.tab-btn[data-tab="gameplayTab"]');
  if (defaultTab) defaultTab.classList.add('active');
  switchTab('gameplayTab');
  updateAll();
}

function logout() {
  saveCurrentProfile();
  currentUser = null;
  selectors.gameShell.classList.add('hidden');
  selectors.loginOverlay.classList.remove('hidden');
  selectors.usernameInput.value = '';
  selectors.currentUserDisplay.textContent = 'Guest';
  selectors.userStatus.classList.add('offline');
  selectors.userStatus.classList.remove('online');
}

function startUserSession(username) {
  const existing = getUserProfile(username);
  if (existing) {
    setActiveUser(existing);
    loadGame(existing.saveData || {});
  } else {
    const newProfile = {
      username,
      password: hashPassword(selectors.password.value),
      lastSeen: Date.now(),
      saveData: null,
      firstTime: true,
    };
    allUsers.push(newProfile);
    setActiveUser(newProfile);
    loadGame({});
    saveUsers();
  }
  renderTradeUsers();
  renderMyTradeDucks();
}

function handleLogin() {
  const username = selectors.username.value.trim();
  const password = selectors.password.value;
  const userError = validateUsername(username);
  if (userError) {
    showLoginError(userError);
    return;
  }
  const passError = validatePassword(password);
  if (passError) {
    showLoginError(passError);
    return;
  }
  const profile = getUserProfile(username);
  if (!profile) {
    showLoginError('User not found. Click Sign Up to create an account.');
    return;
  }
  if (profile.password !== hashPassword(password)) {
    showLoginError('Incorrect password.');
    return;
  }
  startUserSession(username);
  selectors.loginOverlay.classList.add('hidden');
  selectors.gameShell.classList.remove('hidden');
  showLoginError('');
  showLoading(true);
  setTimeout(() => {
    showLoading(false);
    if (currentUser && currentUser.firstTime) {
      showTutorialPrompt();
    } else {
      startGameplay();
    }
  }, 1200);
}

function handleSignup() {
  const username = selectors.username.value.trim();
  const password = selectors.password.value;
  const userError = validateUsername(username);
  if (userError) {
    showLoginError(userError);
    return;
  }
  const passError = validatePassword(password);
  if (passError) {
    showLoginError(passError);
    return;
  }
  const existing = getUserProfile(username);
  if (existing) {
    showLoginError('Username already exists.');
    return;
  }
  startUserSession(username);
  selectors.loginOverlay.classList.add('hidden');
  selectors.gameShell.classList.remove('hidden');
  showLoginError('');
  showLoading(true);
  setTimeout(() => {
    showLoading(false);
    if (currentUser && currentUser.firstTime) {
      showTutorialPrompt();
    } else {
      startGameplay();
    }
  }, 1200);
}

function updatePresence() {
  if (!currentUser) return;
  currentUser.lastSeen = Date.now();
  saveUsers();
  renderTradeUsers();
}

function isUserOnline(profile) {
  return Date.now() - profile.lastSeen < 12000;
}

function renderTradeUsers(filter = '') {
  if (!selectors.tradeUserList) return;
  if (state.disableTrading) {
    selectors.tradeUserList.innerHTML = '<div class="toast">Trading is disabled. Enable it in settings to use the trade plaza.</div>';
    return;
  }
  const search = filter.trim().toLowerCase();
  selectors.tradeUserList.innerHTML = '';
  const candidates = allUsers.filter(profile => !currentUser || profile.username !== currentUser.username)
    .filter(profile => !search || profile.username.toLowerCase().includes(search));
  if (candidates.length === 0) {
    selectors.tradeUserList.innerHTML = '<div class="toast">No players found.</div>';
    return;
  }
  candidates.forEach(profile => {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.innerHTML = `
      <div class="user-meta">
        <div><span class="status-dot ${isUserOnline(profile) ? 'online' : ''}"></span>${profile.username}</div>
        <div>${profile.saveData && profile.saveData.ducks ? profile.saveData.ducks.length : 0} pets</div>
      </div>
      <button class="action-btn trade-btn" data-user="${profile.username}">View</button>
    `;
    selectors.tradeUserList.appendChild(card);
  });
}

function renderTradeDetail(username) {
  const profile = getUserProfile(username);
  if (!profile) return;
  const online = isUserOnline(profile);
  selectors.tradeDetail.innerHTML = `
    <h3>${profile.username}</h3>
    <p>Status: <span class="status-dot ${online ? 'online' : ''}"></span>${online ? 'Online' : 'Offline'}</p>
    <p>Pets available: ${profile.saveData && profile.saveData.ducks ? profile.saveData.ducks.length : 0}</p>
    <p class="trade-note">This is the public trading board. To trade, compare pets and chat with other players.</p>
  `;
}

function renderMyTradeDucks() {
  if (!selectors.myTradeDucks) return;
  selectors.myTradeDucks.innerHTML = '';
  if (!currentUser || !currentUser.saveData) return;
  const ducks = currentUser.saveData.ducks || [];
  if (ducks.length === 0) {
    selectors.myTradeDucks.innerHTML = '<div class="toast">No hatched pets yet.</div>';
    return;
  }
  ducks.forEach(id => {
    const variant = duckVariants.find(d => d.id === id);
    const card = document.createElement('div');
    card.className = 'duck-card unlocked';
    card.innerHTML = `
      <div class="duck-icon">${variant.badge}</div>
      <div class="duck-name">${variant.name}</div>
      <p>${variant.rarity}</p>
    `;
    selectors.myTradeDucks.appendChild(card);
  });
}

function switchTab(tabId) {
  if (tabId === 'tradeTab' && state.disableTrading) {
    createToast('Trading is disabled in settings.');
    return;
  }
  document.querySelectorAll('.tab-content').forEach(section => {
    section.classList.toggle('hidden', section.id !== tabId);
  });
}

function handleTradeClick(event) {
  const button = event.target.closest('[data-user]');
  if (!button) return;
  renderTradeDetail(button.dataset.user);
}

function isUsernameTaken(username) {
  return allUsers.some(profile => profile.username.toLowerCase() === username.toLowerCase());
}

function startGameFromProfile(profile) {
  setActiveUser(profile);
  loadGame(profile.saveData || {});
}

function saveCurrentProfile() {
  if (!currentUser) return;
  currentUser.saveData = {
    bread: state.bread,
    totalBread: state.totalBread,
    feathers: state.feathers,
    clicks: state.clicks,
    bestCombo: state.bestCombo,
    rebirths: state.rebirths,
    comboCount: state.comboCount,
    soundEnabled: state.soundEnabled,
    autoSave: state.autoSave,
    disableTrading: state.disableTrading,
    autoFeedEnabled: state.autoFeedEnabled,
    autoFeedThreshold: state.autoFeedThreshold,
    upgrades: shopItems.map(item => item.count),
    achievements: state.achievements,
    ducks: state.ducks,
    currentDuckIndex: state.currentDuckIndex,
    hatchPoints: state.hatchPoints,
    food: state.food,
  };
  saveUsers();
}

function saveGame(force = false) {
  if (!currentUser) return;
  if (!state.autoSave && !force) return;
  saveCurrentProfile();
}

function loadGame(data = {}) {
  if (!data) data = {};
  state.bread = data.bread || 0;
  state.totalBread = data.totalBread || 0;
  state.feathers = data.feathers || 0;
  state.clicks = data.clicks || 0;
  state.bestCombo = data.bestCombo || 0;
  state.rebirths = data.rebirths || 0;
  state.comboCount = data.comboCount || 0;
  state.soundEnabled = data.soundEnabled !== false;
  state.autoSave = data.autoSave !== false;
  state.achievements = data.achievements || [];
  state.ducks = Array.isArray(data.ducks) ? data.ducks : [];
  state.currentDuckIndex = typeof data.currentDuckIndex === 'number' ? data.currentDuckIndex : 0;
  state.hatchPoints = data.hatchPoints || 0;
  state.food = typeof data.food === 'number' ? data.food : state.maxFood;
  state.disableTrading = data.disableTrading || false;
  state.autoFeedEnabled = data.autoFeedEnabled || false;
  state.autoFeedThreshold = typeof data.autoFeedThreshold === 'number' ? data.autoFeedThreshold : 50;
  state.hungryWarningShown = false;
  state.currentEvent = data.currentEvent || null;
  state.eventEndTime = data.eventEndTime || 0;
  state.nextEventTime = data.nextEventTime || (Date.now() + 600000);
  if (data.upgrades && Array.isArray(data.upgrades)) {
    data.upgrades.forEach((count, index) => { shopItems[index].count = count || 0; });
  }
}

function hatchDuck() {
  const target = getCurrentTargetDuck();
  if (!target) {
    createToast('All ducks are already hatched!');
    return;
  }
  if (state.hatchPoints < target.hatchCost) {
    createToast('You need more hatch energy. Click the duck to gather eggs!');
    return;
  }
  state.hatchPoints -= target.hatchCost;
  state.ducks.push(target.id);
  state.currentDuckIndex = duckVariants.findIndex(v => v.id === target.id);
  createToast(`Hatched ${target.name} (${target.rarity})!`);
  playSound('buy');
  updateAll();
}

function feedDuck(isAuto = false) {
  if (state.food >= state.maxFood) {
    createToast('Your duck is already full.');
    return;
  }
  const cost = 35;
  if (state.bread < cost) {
    if (!isAuto) createToast('Not enough Bread to feed the duck.');
    return;
  }
  if (state.food > state.maxFood - 20) {
    handleDuckDeath('exploded');
    return;
  }
  state.bread -= cost;
  state.food = Math.min(state.maxFood, state.food + 60);
  state.hungryWarningShown = false;
  createToast(isAuto ? 'Auto feed triggered.' : 'Your duck is fed and happy!');
  playSound('buy');
  updateAll();
}

function resetGameProgress() {
  state.bread = 0;
  state.totalBread = 0;
  state.feathers = 0;
  state.clicks = 0;
  state.bestCombo = 0;
  state.rebirths = 0;
  state.comboCount = 0;
  state.ducks = [];
  state.currentDuckIndex = 0;
  state.hatchPoints = 0;
  state.food = state.maxFood;
  state.isDead = false;
  shopItems.forEach(item => item.count = 0);
  state.achievements = [];
}

function handleDuckDeath(reason) {
  if (state.isDead) return;
  state.isDead = true;
  if (currentUser) {
    currentUser.saveData = null;
    saveUsers();
  }
  const message = reason === 'exploded'
    ? 'Your duck exploded from overeating! Progress is lost.'
    : 'Your duck starved! All progress is lost.';
  createToast(message);
  selectors.deathOverlay.classList.remove('hidden');
}

function retryGame() {
  selectors.deathOverlay.classList.add('hidden');
  resetGameProgress();
  saveGame(true);
  updateAll();
}

function formatNumber(value) {
  const suffixes = ['','K','M','B','T','Qa','Qi'];
  const absValue = Math.abs(value);
  if (absValue < 1000) return Math.round(value).toString();
  const power = Math.min(suffixes.length - 1, Math.floor(Math.log10(absValue) / 3));
  const shortValue = value / Math.pow(1000, power);
  return `${shortValue.toFixed(shortValue < 10 ? 1 : 0)}${suffixes[power]}`;
}

function calculateCost(item) {
  return Math.ceil(item.baseCost * Math.pow(item.costGrowth, item.count));
}

function createToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  selectors.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function playSound(type) {
  if (!state.soundEnabled || !window.AudioContext) return;
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = type === 'click' ? 560 : type === 'buy' ? 330 : 220;
    gain.gain.value = 0.08;
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
  } catch (error) {
    console.warn('Audio not supported', error);
  }
}

function createParticle(x, y, text) {
  const particle = document.createElement('div');
  particle.className = 'float-text';
  particle.textContent = text;
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;
  selectors.particleLayer.appendChild(particle);
  setTimeout(() => particle.remove(), 900);
}

function updateCounters() {
  selectors.breadValue.textContent = formatNumber(state.bread);
  selectors.breadRate.textContent = `${formatNumber(getBreadPerSecond())} / sec`;
  selectors.featherValue.textContent = formatNumber(state.feathers);
  selectors.statClicks.textContent = state.clicks;
  selectors.statTotalBread.textContent = formatNumber(state.totalBread);
  selectors.statRebirths.textContent = state.rebirths;
  selectors.statCombo.textContent = state.bestCombo;
  selectors.nextFeathers.textContent = formatNumber(calculateRebirthGain());
  const foodPct = Math.max(0, Math.min(100, Math.round((state.food / state.maxFood) * 100)));
  selectors.foodBar.style.width = `${foodPct}%`;
  selectors.foodValue.textContent = `${formatNumber(state.food)} / ${state.maxFood}`;
  const nextDuck = getCurrentTargetDuck();
  if (nextDuck) {
    const hatchPct = Math.min(100, Math.round((state.hatchPoints / nextDuck.hatchCost) * 100));
    selectors.hatchBar.style.width = `${hatchPct}%`;
    selectors.hatchValue.textContent = `${formatNumber(state.hatchPoints)} / ${formatNumber(nextDuck.hatchCost)} eggs to hatch ${nextDuck.name}`;
  } else {
    selectors.hatchBar.style.width = '100%';
    selectors.hatchValue.textContent = 'All ducks hatched!';
  }
}

function buildShop() {
  selectors.shopList.innerHTML = '';
  shopItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'shop-card';
    card.innerHTML = `
      <div class="card-line">
        <div>
          <div class="card-title">${item.icon} ${item.name}</div>
          <div class="card-meta">${item.description}</div>
        </div>
        <div class="cost">${formatNumber(calculateCost(item))}</div>
      </div>
      <div class="card-line">
        <div class="card-meta">Owned: ${item.count}</div>
        <button class="buy-btn" data-id="${item.id}">Buy</button>
      </div>
    `;
    selectors.shopList.appendChild(card);
  });
}

function buildDucks() {
  selectors.duckGrid.innerHTML = '';
  duckVariants.forEach(variant => {
    const count = state.ducks.filter(id => id === variant.id).length;
    const isUnlocked = count > 0;
    const card = document.createElement('div');
    card.className = `duck-card${isUnlocked ? ' unlocked' : ' locked'}`;
    card.dataset.duckId = variant.id;
    let countText = '';
    if (count > 1) countText = ` x${count}`;
    card.innerHTML = `
      <div class="duck-icon">${variant.badge}</div>
      <div class="duck-name">${variant.name}${countText}</div>
      <p>${variant.desc}</p>
      <p>${isUnlocked ? `Unlocked (${variant.rarity})` : `Hatch cost ${formatNumber(variant.hatchCost)} eggs`}</p>
    `;
    if (isUnlocked) {
      card.addEventListener('click', () => switchDuck(variant.id));
    }
    selectors.duckGrid.appendChild(card);
  });
}

function switchDuck(duckId) {
  const count = state.ducks.filter(id => id === duckId).length;
  if (count > 1) {
    const index = duckVariants.findIndex(v => v.id === duckId);
    if (index >= 0) {
      state.currentDuckIndex = index;
      renderDuckAppearance();
      createToast(`Switched to ${duckVariants[index].name}!`);
    }
  } else {
    createToast('You need more than one of this duck to switch.');
  }
}

function renderDuckAppearance() {
  const current = duckVariants[state.currentDuckIndex] || duckVariants[0];
  selectors.duckButton.style.background = current.color;
  const bubble = selectors.duckButton.querySelector('.duck-bubble');
  if (bubble) bubble.textContent = `${current.badge} ${current.name}`;
}

function buildAchievements() {
  selectors.achievementList.innerHTML = '';
  achievementTemplates.forEach(item => {
    const unlocked = state.achievements.includes(item.id) || item.condition(state);
    if (unlocked && !state.achievements.includes(item.id)) {
      state.achievements.push(item.id);
      createToast(`Achievement unlocked: ${item.name}`);
    }
    const card = document.createElement('div');
    card.className = 'stat-row';
    card.innerHTML = `
      <span>${item.name}</span>
      <span>${unlocked ? 'Unlocked' : 'Locked'}</span>
    `;
    selectors.achievementList.appendChild(card);
  });
}

function calculateRebirthGain() {
  return Math.floor(state.totalBread / 500000) - state.feathers;
}

function performRebirth() {
  const gain = calculateRebirthGain();
  if (gain <= 0) {
    createToast('You need more Bread to rebirth.');
    return;
  }
  state.feathers += gain;
  state.rebirths += 1;
  state.bread = 0;
  state.totalBread = 0;
  shopItems.forEach(item => item.count = 0);
  createToast(`Rebirth! +${gain} Feathers`);
  playSound('buy');
  updateAll();
}

function processClick() {
  if (state.isDead) return;
  const now = Date.now();
  const diff = now - state.lastClickTime;
  state.lastClickTime = now;
  if (diff <= 1200) {
    state.comboCount += 1;
  } else {
    state.comboCount = 1;
  }
  state.bestCombo = Math.max(state.bestCombo, state.comboCount);

  const critical = Math.random() < Math.min(0.2, state.comboCount * 0.01);
  let amount = getClickPower();
  amount = Math.ceil(amount * getCollectionMultiplier());
  if (critical) amount *= 3;
  amount += Math.floor(state.feathers * 0.05);

  state.bread += amount;
  state.totalBread += amount;
  state.clicks += 1;
  state.hatchPoints += 1;

  const clickText = critical ? `CRIT +${formatNumber(amount)}!` : `+${formatNumber(amount)}`;
  createFloatingText(clickText);
  playSound('click');
  updateAll();
}

function createFloatingText(message) {
  const rect = selectors.duckButton.getBoundingClientRect();
  const parentRect = document.body.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + 32;
  const text = document.createElement('div');
  text.className = 'float-text';
  text.textContent = message;
  text.style.left = `${x}px`;
  text.style.top = `${y}px`;
  selectors.particleLayer.appendChild(text);
  requestAnimationFrame(() => {
    text.style.transform = 'translate(-50%, -120px) scale(1.05)';
    text.style.opacity = '0';
  });
  setTimeout(() => text.remove(), 900);
}

function buyUpgrade(itemId) {
  const item = shopItems.find(x => x.id === itemId);
  if (!item) return;
  const cost = calculateCost(item);
  if (state.bread < cost) {
    createToast('Not enough Bread.');
    return;
  }
  state.bread -= cost;
  item.count += 1;
  item.lastBought = Date.now();
  createToast(`Bought ${item.name}!`);
  playSound('buy');
  updateAll();
}

function updateAll() {
  renderDuckAppearance();
  updateCounters();
  buildShop();
  buildDucks();
  buildAchievements();
  refreshSettingsUI();
}

function refreshSettingsUI() {
  if (selectors.disableTradingBtn) selectors.disableTradingBtn.textContent = state.disableTrading ? 'On' : 'Off';
  if (selectors.autoFeedBtn) selectors.autoFeedBtn.textContent = state.autoFeedEnabled ? 'On' : 'Off';
  if (selectors.autoFeedThresholdValue) selectors.autoFeedThresholdValue.textContent = `${state.autoFeedThreshold}%`;
  if (selectors.autoFeedThreshold) selectors.autoFeedThreshold.value = state.autoFeedThreshold;
}

function updateEventTimer() {
  const now = Date.now();
  if (state.currentEvent && now < state.eventEndTime) {
    const remaining = Math.ceil((state.eventEndTime - now) / 1000);
    const min = Math.floor(remaining / 60);
    const sec = remaining % 60;
    selectors.eventTimer.textContent = `${state.currentEvent.name} ends in ${min}:${sec.toString().padStart(2, '0')}`;
  } else if (now >= state.nextEventTime) {
    startRandomEvent();
  } else {
    const remaining = Math.ceil((state.nextEventTime - now) / 1000);
    const min = Math.floor(remaining / 60);
    const sec = remaining % 60;
    selectors.eventTimer.textContent = `Next Event: ${min}:${sec.toString().padStart(2, '0')}`;
  }
}

function startRandomEvent() {
  const event = eventTemplates[Math.floor(Math.random() * eventTemplates.length)];
  state.currentEvent = event;
  state.eventEndTime = Date.now() + event.duration;
  state.nextEventTime = state.eventEndTime + 600000; // 10 min later
  createToast(`Event started: ${event.name}! ${event.desc}`);
  updateEventTimer();
}

function endEvent() {
  if (state.currentEvent) {
    createToast(`${state.currentEvent.name} has ended.`);
    state.currentEvent = null;
    updateEventTimer();
  }
}

function getEventMultiplier() {
  if (!state.currentEvent) return 1;
  return state.currentEvent.effect.multiplier || 1;
}

function getEventLuckMultiplier() {
  if (!state.currentEvent) return 1;
  return state.currentEvent.effect.luckMultiplier || 1;
}

function getEventClickBonus() {
  if (!state.currentEvent) return 0;
  return state.currentEvent.effect.clickBonus || 0;
}

function checkMutation() {
  if (!state.currentEvent || state.currentEvent.mutationChance <= 0) return;
  if (Math.random() < state.currentEvent.mutationChance) {
    const mutations = duckVariants.filter(v => v.rarity === 'Mutation');
    const mutation = mutations[Math.floor(Math.random() * mutations.length)];
    if (mutation && !state.ducks.includes(mutation.id)) {
      state.ducks.push(mutation.id);
      createToast(`Mutation! You got ${mutation.name}!`);
      updateAll();
    }
  }
}

function processClick() {
  const now = Date.now();
  const diff = now - state.lastClickTime;
  state.lastClickTime = now;
  if (diff <= 1200) {
    state.comboCount += 1;
  } else {
    state.comboCount = 1;
  }
  state.bestCombo = Math.max(state.bestCombo, state.comboCount);

  const luckMultiplier = getEventLuckMultiplier();
  const critical = Math.random() < Math.min(0.2 * luckMultiplier, state.comboCount * 0.01);
  let amount = getClickPower() + getEventClickBonus();
  if (critical) amount *= 3;
  amount += Math.floor(state.feathers * 0.05);

  state.bread += amount;
  state.totalBread += amount;
  state.clicks += 1;
  state.hatchPoints += 1; // Assuming click gives hatch points

  checkMutation();

  const clickText = critical ? `CRIT +${formatNumber(amount)}!` : `+${formatNumber(amount)}`;
  createFloatingText(clickText);
  playSound('click');
  updateAll();
}

function bindEvents() {
  selectors.duckButton.addEventListener('click', () => {
    selectors.duckButton.classList.add('active-click');
    processClick();
    setTimeout(() => selectors.duckButton.classList.remove('active-click'), 120);
  });

  selectors.shopList.addEventListener('click', event => {
    const target = event.target.closest('[data-id]');
    if (target) buyUpgrade(target.dataset.id);
  });

  selectors.rebirthBtn.addEventListener('click', performRebirth);
  if (selectors.feedBtn) selectors.feedBtn.addEventListener('click', feedDuck);
  if (selectors.hatchBtn) selectors.hatchBtn.addEventListener('click', hatchDuck);
  if (selectors.retryBtn) selectors.retryBtn.addEventListener('click', retryGame);

  selectors.achievementsBtn.addEventListener('click', () => openModal('achievementsModal'));
  selectors.statsBtn.addEventListener('click', () => openModal('statsModal'));
  selectors.settingsBtn.addEventListener('click', () => openModal('settingsModal'));
  if (selectors.helpBtn) selectors.helpBtn.addEventListener('click', () => openModal('helpModal'));
  selectors.soundToggle.addEventListener('click', toggleSound);
  selectors.soundToggleBtn.addEventListener('click', toggleSound);
  selectors.autoSaveBtn.addEventListener('click', toggleAutoSave);
  if (selectors.disableTradingBtn) selectors.disableTradingBtn.addEventListener('click', () => toggleSetting('disableTrading'));
  if (selectors.autoFeedBtn) selectors.autoFeedBtn.addEventListener('click', () => toggleSetting('autoFeedEnabled'));
  if (selectors.autoFeedThreshold) selectors.autoFeedThreshold.addEventListener('input', event => {
    state.autoFeedThreshold = Number(event.target.value);
    selectors.autoFeedThresholdValue.textContent = `${state.autoFeedThreshold}%`;
    saveGame(true);
  });
  if (selectors.logoutBtn) selectors.logoutBtn.addEventListener('click', logout);
  selectors.loginBtn.addEventListener('click', handleLogin);
  selectors.username.addEventListener('keydown', event => {
    if (event.key === 'Enter') handleLogin();
  });
  selectors.password.addEventListener('keydown', event => {
    if (event.key === 'Enter') handleLogin();
  });
  if (selectors.tradeSearchInput) {
    selectors.tradeSearchInput.addEventListener('input', event => renderTradeUsers(event.target.value));
  }
  if (selectors.tradeUserList) {
    selectors.tradeUserList.addEventListener('click', handleTradeClick);
  }
  if (selectors.tutorialYesBtn) selectors.tutorialYesBtn.addEventListener('click', openTutorial);
  if (selectors.tutorialNoBtn) selectors.tutorialNoBtn.addEventListener('click', () => {
    closeTutorial();
    startGameplay();
  });
  if (selectors.tutorialDoneBtn) selectors.tutorialDoneBtn.addEventListener('click', completeTutorial);
  selectors.tabBtns.forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.tab === 'tradeTab' && state.disableTrading) {
        createToast('Trading is disabled. Turn it on in settings to access the trade plaza.');
        return;
      }
      selectors.tabBtns.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      switchTab(button.dataset.tab);
    });
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  selectors.logoutBtn.addEventListener('click', logout);
  selectors.loginBtn.addEventListener('click', handleLogin);
  selectors.signupBtn.addEventListener('click', handleSignup);

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function toggleSetting(key) {
  state[key] = !state[key];
  if (key === 'disableTrading') {
    if (selectors.disableTradingBtn) selectors.disableTradingBtn.textContent = state.disableTrading ? 'On' : 'Off';
    renderTradeUsers(selectors.tradeSearchInput ? selectors.tradeSearchInput.value : '');
  }
  if (key === 'autoFeedEnabled') {
    if (selectors.autoFeedBtn) selectors.autoFeedBtn.textContent = state.autoFeedEnabled ? 'On' : 'Off';
  }
  saveGame(true);
  updateAll();
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  selectors.soundToggle.textContent = state.soundEnabled ? '🔊' : '🔇';
  selectors.soundToggleBtn.textContent = state.soundEnabled ? 'On' : 'Off';
  saveGame();
}

function toggleAutoSave() {
  state.autoSave = !state.autoSave;
  selectors.autoSaveBtn.textContent = state.autoSave ? 'On' : 'Off';
  saveGame();
}

function idleIncomeTick() {
  if (state.isDead) return;
  const income = getBreadPerSecond();
  if (income > 0) {
    state.bread += income;
    state.totalBread += income;
  }
  const hungryDrain = state.food <= 20 ? 1 : 3;
  state.food -= hungryDrain;
  if (state.food <= 20 && !state.hungryWarningShown) {
    state.hungryWarningShown = true;
    createToast('Your duck is hungry! Food slow down activated.');
  }
  if (state.food <= 0) {
    state.food = 0;
    handleDuckDeath('starved');
  }
  if (state.autoFeedEnabled && state.food <= state.autoFeedThreshold) {
    if (state.bread < 35) {
      createToast('Auto feed tried to activate, but you need more bread.');
    } else {
      feedDuck(true);
    }
  }
  updateAll();
}

function init() {
  loadUsers();
  bindEvents();
  selectors.loginOverlay.classList.remove('hidden');
  selectors.gameShell.classList.add('hidden');
  selectors.soundToggle.textContent = state.soundEnabled ? '🔊' : '🔇';
  selectors.soundToggleBtn.textContent = state.soundEnabled ? 'On' : 'Off';
  selectors.autoSaveBtn.textContent = state.autoSave ? 'On' : 'Off';
  setInterval(() => saveGame(), 5000);
  setInterval(updatePresence, 5000);
  setInterval(idleIncomeTick, 1000);
  window.addEventListener('beforeunload', () => saveGame(true));
  window.addEventListener('storage', () => {
    loadUsers();
    renderTradeUsers(selectors.tradeSearchInput ? selectors.tradeSearchInput.value : '');
  });
}

init();

/* Styles injected dynamically for floating text animation */
const style = document.createElement('style');
style.textContent = `
.float-text {
  position: absolute;
  transform: translate(-50%, 0);
  color: #ffe67f;
  font-weight: 800;
  text-shadow: 0 0 18px rgba(255,236,143,0.8);
  pointer-events: none;
  transition: transform 0.9s ease, opacity 0.9s ease;
  opacity: 1;
  font-size: 1rem;
}
`;
document.head.appendChild(style);

function init() {
  loadUsers();
  if (currentUser) {
    selectors.loginOverlay.classList.add('hidden');
    selectors.gameShell.classList.remove('hidden');
    loadGame(currentUser.saveData || {});
    startGameplay();
  } else {
    selectors.loginOverlay.classList.remove('hidden');
    selectors.gameShell.classList.add('hidden');
  }
  setInterval(() => { if (state.autoSave && currentUser) saveCurrentProfile(); }, 5000);
  setInterval(idleIncomeTick, 1000);
  setInterval(updateEventTimer, 1000);
  setInterval(() => {
    if (state.currentEvent && Date.now() >= state.eventEndTime) endEvent();
    if (!state.currentEvent && Date.now() >= state.nextEventTime) startRandomEvent();
  }, 1000);
}

init();
