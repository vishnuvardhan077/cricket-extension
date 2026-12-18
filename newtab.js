// Cricket Master Hub - Stadium Edition New Tab Portal Script

document.addEventListener('DOMContentLoaded', () => {
  // --- UI Elements ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const optionsBtn = document.getElementById('options-btn');
  const favTeamBadge = document.getElementById('header-fav-team-badge');

  // --- Clock & Date DOM ---
  const clockLabel = document.getElementById('dashboard-clock');
  const dateLabel = document.getElementById('dashboard-date');

  // --- Wallpaper Swapper DOM ---
  const newtabBg = document.getElementById('newtab-bg');
  const swapBgBtn = document.getElementById('swap-bg-btn');

  // --- Dhoni Record Book DOM ---
  const statsTabBtns = document.querySelectorAll('.stats-tab-btn');
  const statsMetricsContainer = document.getElementById('stats-metrics-container');
  const dhoniQuoteLabel = document.getElementById('dhoni-quote');

  // --- Stadium Crowd Atmosphere DOM ---
  const cheerBtn = document.getElementById('cheer-btn');
  const dbValueLabel = document.getElementById('db-value');
  const dbMeterFill = document.getElementById('db-fill');
  const flashOverlay = document.getElementById('stadium-flash-overlay');
  const flashTitle = document.getElementById('flash-title');
  const flashSubtitle = document.getElementById('flash-subtitle');

  // --- Shortcuts Panel DOM ---
  const shortcutsBtn = document.getElementById('shortcuts-btn');
  const shortcutsOverlay = document.getElementById('shortcuts-overlay');
  const closeShortcutsBtn = document.getElementById('close-shortcuts-btn');
  const chromeLinks = document.querySelectorAll('.chrome-link');

  // --- Audio Synth Toggle ---
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  let audioEnabled = true;

  // --- Fan Poll DOM ---
  const pollOptButtons = document.querySelectorAll('.poll-opt-btn');
  const pollResultsStack = document.getElementById('poll-results');

  // --- Daily Trivia Quiz DOM ---
  const quizOptionsList = document.getElementById('quiz-options-list');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizScoreLabel = document.getElementById('quiz-score');
  let quizScore = 0;

  // --- Initialize App State ---
  let appSettings = {
    favoriteTeam: 'India',
    theme: 'turf-green',
    notificationsEnabled: true
  };

  // Load Settings
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['favoriteTeam', 'theme', 'notificationsEnabled'], (data) => {
      if (data.favoriteTeam) appSettings.favoriteTeam = data.favoriteTeam;
      if (data.theme) appSettings.theme = data.theme;
      if (data.notificationsEnabled !== undefined) appSettings.notificationsEnabled = data.notificationsEnabled;
      
      applyTheme(appSettings.theme);
      favTeamBadge.textContent = `Fav Team: ${appSettings.favoriteTeam}`;
    });
  } else {
    applyTheme(appSettings.theme);
  }

  // Options shortcut
  optionsBtn.addEventListener('click', () => {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      alert("Settings page is configured in options page context.");
    }
  });

  // Cycle themes
  themeToggleBtn.addEventListener('click', () => {
    const themes = ['turf-green', 'midnight-dark', 'sunset-neon'];
    let currentIndex = themes.indexOf(appSettings.theme);
    let nextIndex = (currentIndex + 1) % themes.length;
    appSettings.theme = themes[nextIndex];
    
    applyTheme(appSettings.theme);
    
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set({ theme: appSettings.theme });
    }
  });

  function applyTheme(themeName) {
    document.body.className = ''; 
    if (themeName !== 'turf-green') {
      document.body.classList.add(themeName);
    }
  }

  // ==========================================
  // DIGITAL CLOCK & DATE WIDGET
  // ==========================================
  function updateTime() {
    const now = new Date();
    let hrs = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();
    
    // Formatting
    hrs = hrs < 10 ? '0' + hrs : hrs;
    mins = mins < 10 ? '0' + mins : mins;
    
    clockLabel.textContent = `${hrs}:${mins}`;
    
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    dateLabel.textContent = now.toLocaleDateString(undefined, options);
  }

  setInterval(updateTime, 1000);
  updateTime();

  // ==========================================
  // WALLPAPER ENGINE (AUTO SWAP ON LOAD/REFRESH)
  // ==========================================
  const wallpapers = [
    'images/stadium_bg.jpg',
    'images/dhoni_csk.jpg',
    'images/dhoni_keeping.jpg',
    'images/dhoni_wickets.jpg'
  ];

  let currentBgIndex = 0;

  function loadRandomWallpaper() {
    // Choose a random wallpaper index on page load
    const randomIndex = Math.floor(Math.random() * wallpapers.length);
    currentBgIndex = randomIndex;
    setWallpaper(wallpapers[randomIndex]);
  }

  function setWallpaper(url) {
    newtabBg.style.backgroundImage = `url('${url}')`;
  }

  // Manual Wallpaper cycle trigger
  swapBgBtn.addEventListener('click', () => {
    currentBgIndex = (currentBgIndex + 1) % wallpapers.length;
    setWallpaper(wallpapers[currentBgIndex]);
  });

  loadRandomWallpaper();

  // ==========================================
  // DHONI MUSEUM & STATS TABS
  // ==========================================
  const DHONI_RECORDS = {
    odi: {
      "Matches": "350",
      "Runs": "10,773",
      "Bat Average": "50.57",
      "Strike Rate": "87.56",
      "Centuries (100s)": "10",
      "Half-Centuries (50s)": "73",
      "Catches": "321",
      "Stumpings": "123"
    },
    t20: {
      "Matches": "98",
      "Runs": "1,617",
      "Bat Average": "37.60",
      "Strike Rate": "126.13",
      "Centuries (100s)": "0",
      "Half-Centuries (50s)": "2",
      "Catches": "57",
      "Stumpings": "34"
    },
    test: {
      "Matches": "90",
      "Runs": "4,876",
      "Bat Average": "38.09",
      "Strike Rate": "59.11",
      "Centuries (100s)": "6",
      "Half-Centuries (50s)": "33",
      "Catches": "256",
      "Stumpings": "38"
    },
    ipl: {
      "Matches": "264",
      "Runs": "5,243",
      "Bat Average": "39.12",
      "Strike Rate": "137.54",
      "Centuries (100s)": "0",
      "Half-Centuries (50s)": "24",
      "Catches": "154",
      "Stumpings": "43"
    }
  };

  const DHONI_QUOTES = [
    "\"Process is more important than the result. If you take care of the process, you will get the results.\"",
    "\"Until the game is not over, you are alive. Keep fighting till the last ball.\"",
    "\"I believe in giving more than 100% on the field, and I don't really worry about the result if there's commitment.\"",
    "\"You learn more from defeats than you do from victories.\"",
    "\"It's important to remain calm. Calms heads make correct decisions under pressure.\""
  ];

  function loadDhoniQuote() {
    const randomQuote = DHONI_QUOTES[Math.floor(Math.random() * DHONI_QUOTES.length)];
    dhoniQuoteLabel.textContent = randomQuote;
  }

  function renderDhoniStats(formatKey) {
    statsMetricsContainer.innerHTML = '';
    const records = DHONI_RECORDS[formatKey];
    for (const [metric, value] of Object.entries(records)) {
      const box = document.createElement('div');
      box.className = 'metric-box';
      box.innerHTML = `
        <span class="metric-label">${metric}</span>
        <span class="metric-value">${value}</span>
      `;
      statsMetricsContainer.appendChild(box);
    }
  }

  // Bind stats tab clicks
  statsTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      statsTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const formatKey = btn.getAttribute('data-stats');
      renderDhoniStats(formatKey);
    });
  });

  loadDhoniQuote();
  renderDhoniStats('odi');

  // ==========================================
  // SHORTCUTS OVERLAY MANAGEMENT
  // ==========================================
  shortcutsBtn.addEventListener('click', () => {
    shortcutsOverlay.classList.remove('hidden');
  });

  closeShortcutsBtn.addEventListener('click', () => {
    shortcutsOverlay.classList.add('hidden');
  });

  shortcutsOverlay.addEventListener('click', (e) => {
    if (e.target === shortcutsOverlay) {
      shortcutsOverlay.classList.add('hidden');
    }
  });

  chromeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetUrl = link.getAttribute('data-chrome-url');
      shortcutsOverlay.classList.add('hidden'); 

      if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url: targetUrl });
      } else {
        alert(`Opening Chrome Page: ${targetUrl} (Requires extension context).`);
      }
    });
  });

  // ==========================================
  // WEB AUDIO SYNTHESIZED SOUND EFFECTS ENGINE
  // ==========================================
  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  audioToggleBtn.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    audioToggleBtn.textContent = audioEnabled ? '🔊' : '🔇';
  });

  function playSynthCrowdCheer(volumeScale = 0.5) {
    if (!audioEnabled) return;
    try {
      initAudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const bufferSize = audioCtx.sampleRate * 1.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = audioCtx.createBufferSource();
      noiseSource.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 650;
      filter.Q.value = 1.8;

      const gainNode = audioCtx.createGain();
      const now = audioCtx.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volumeScale * 0.22, now + 0.15); 
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      noiseSource.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      noiseSource.start(now);
      noiseSource.stop(now + 1.5);
    } catch (e) {}
  }

  function playSynthBatHit() {
    if (!audioEnabled) return;
    try {
      initAudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = 'sine';
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.04);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.35, now + 0.005);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }

  function playSynthWicketCrash() {
    if (!audioEnabled) return;
    try {
      initAudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;

      // Noise element
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 400;
      filter.Q.value = 2.0;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start(now);

      // Triangle oscillator sweep
      const osc = audioCtx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.1);

      const oscGain = audioCtx.createGain();
      oscGain.gain.setValueAtTime(0.3, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(oscGain);
      oscGain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {}
  }

  // ==========================================
  // STADIUM ATMOSPHERE ENGINE
  // ==========================================
  let currentDb = 75; 
  let targetDb = 75;
  let decaySpeed = 0.08;

  function updateDecibelMeter() {
    if (currentDb < targetDb) {
      currentDb += (targetDb - currentDb) * 0.15; 
    } else {
      currentDb -= (currentDb - targetDb) * decaySpeed; 
    }

    if (targetDb > 75) {
      targetDb -= 0.3; 
    } else {
      targetDb = 74 + (Math.random() * 4); 
    }

    dbValueLabel.textContent = `${Math.round(currentDb)} dB`;
    const pct = Math.min(100, Math.max(0, ((currentDb - 40) / 80) * 100));
    dbMeterFill.style.width = `${pct}%`;

    requestAnimationFrame(updateDecibelMeter);
  }

  requestAnimationFrame(updateDecibelMeter);

  cheerBtn.addEventListener('click', () => {
    triggerStadiumRoar(98 + Math.floor(Math.random() * 10));
    createCheerEffects();
  });

  function triggerStadiumRoar(level) {
    targetDb = level;
    if (currentDb < level) currentDb = level - 5; 
    
    const vol = (level - 80) / 40;
    playSynthCrowdCheer(Math.max(0.1, Math.min(0.9, vol)));
  }

  function createCheerEffects() {
    const container = document.querySelector('.stadium-atmosphere-bar');
    const cheers = ['👏 CLAP!', '🙌 YAY!', '🏟️ GOOO!', '🔥 HOWZAT!'];
    const p = document.createElement('div');
    p.textContent = cheers[Math.floor(Math.random() * cheers.length)];
    p.style.position = 'absolute';
    p.style.right = '20px';
    p.style.top = '0px';
    p.style.fontSize = '9px';
    p.style.fontWeight = 'bold';
    p.style.color = 'var(--accent-color)';
    p.style.pointerEvents = 'none';
    p.style.transition = 'all 1s ease-out';
    p.style.zIndex = '50';
    container.appendChild(p);

    setTimeout(() => {
      p.style.transform = 'translateY(-30px)';
      p.style.opacity = '0';
    }, 20);

    setTimeout(() => {
      p.remove();
    }, 1000);
  }

  function flashStadiumBoard(title, subtitle) {
    flashTitle.textContent = title;
    flashSubtitle.textContent = subtitle;
    flashOverlay.classList.remove('hidden');

    if (title.includes('SIX')) {
      flashTitle.style.color = 'var(--color-six)';
      flashTitle.style.textShadow = '0 0 10px rgba(241, 196, 15, 0.8)';
    } else if (title.includes('FOUR')) {
      flashTitle.style.color = 'var(--color-four)';
      flashTitle.style.textShadow = '0 0 10px rgba(52, 152, 219, 0.8)';
    } else {
      flashTitle.style.color = 'var(--color-wicket)';
      flashTitle.style.textShadow = '0 0 10px rgba(231, 76, 60, 0.8)';
    }

    setTimeout(() => {
      flashOverlay.classList.add('hidden');
    }, 1800);
  }

  // ==========================================
  // FAN POLL LOGIC
  // ==========================================
  pollOptButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.poll-options-stack').classList.add('hidden');
      pollResultsStack.classList.remove('hidden');

      let a = 50 + Math.floor(Math.random() * 15);
      let b = 15 + Math.floor(Math.random() * 10);
      let c = 100 - (a + b);

      document.getElementById('res-fill-a').style.width = `${a}%`;
      document.getElementById('res-fill-b').style.width = `${b}%`;
      document.getElementById('res-fill-c').style.width = `${c}%`;

      document.getElementById('res-val-a').textContent = `${a}%`;
      document.getElementById('res-val-b').textContent = `${b}%`;
      document.getElementById('res-val-c').textContent = `${c}%`;
    });
  });

  // ==========================================
  // MULTI-LEAGUE STADIUM MATCH SIMULATOR
  // ==========================================
  const leagueTabBtns = document.querySelectorAll('.league-tab-btn');
  const battingTeamName = document.getElementById('batting-team-name');
  const battingFlag = document.getElementById('batting-flag');
  const bowlingTeamName = document.getElementById('bowling-team-name');
  const bowlingFlag = document.getElementById('bowling-flag');
  const matchScoreLabel = document.getElementById('match-score');
  const bowlingScoreLabel = document.getElementById('bowling-team-score');
  const matchOversLabel = document.getElementById('match-overs');
  const crrLabel = document.getElementById('current-runrate');
  const batsman1Name = document.getElementById('batsman-1-name');
  const batsman1Stats = document.getElementById('batsman-1-stats');
  const bowlerName = document.getElementById('bowler-name');
  const bowlerStats = document.getElementById('bowler-stats');

  const simToggleBtn = document.getElementById('sim-toggle-btn');
  const speedButtons = document.querySelectorAll('.speed-btn');
  const recentBallsList = document.getElementById('recent-balls');
  const commentaryList = document.getElementById('commentary-list');

  const LEAGUE_MATCH_DATA = {
    ipl: {
      venue: "IPL LIVE - CHIDAMBARAM STADIUM",
      batting: "Chennai Super Kings", battingFlag: "💛",
      bowling: "Mumbai Indians", bowlingFlag: "💙",
      target: null, limitOvers: 20,
      batters: ["MS Dhoni", "Ruturaj Gaikwad", "Shivam Dube", "Ravindra Jadeja"],
      bowlers: ["Jasprit Bumrah", "Gerald Coetzee", "Piyush Chawla", "Hardik Pandya"]
    },
    bbl: {
      venue: "BBL LIVE - SYDNEY CRICKET GROUND",
      batting: "Sydney Sixers", battingFlag: "💗",
      bowling: "Perth Scorchers", bowlingFlag: "🧡",
      target: 172, limitOvers: 20,
      batters: ["Steve Smith", "Moises Henriques", "Josh Philippe", "Jordan Silk"],
      bowlers: ["Jason Behrendorff", "Jhye Richardson", "Andrew Tye", "Lance Morris"]
    },
    cpl: {
      venue: "CPL LIVE - KENSINGTON OVAL",
      batting: "Trinbago Knight Riders", battingFlag: "❤️",
      bowling: "Guyana Amazon Warriors", bowlingFlag: "💚",
      target: null, limitOvers: 20,
      batters: ["Kieron Pollard", "Nicholas Pooran", "Andre Russell", "Sunil Narine"],
      bowlers: ["Imran Tahir", "Shamar Joseph", "Gudakesh Motie", "Dwaine Pretorius"]
    },
    psl: {
      venue: "PSL LIVE - GADDAFI STADIUM",
      batting: "Lahore Qalandars", battingFlag: "💚",
      bowling: "Karachi Kings", bowlingFlag: "💙",
      target: 194, limitOvers: 20,
      batters: ["Fakhar Zaman", "Shaheen Afridi", "Rassie van der Dussen", "Sikandar Raza"],
      bowlers: ["Hasan Ali", "Tabraiz Shamsi", "Mir Hamza", "Daniel Sams"]
    },
    icc: {
      venue: "ICC LIVE - MELBOURNE STADIUM",
      batting: "India", battingFlag: "🇮🇳",
      bowling: "Pakistan", bowlingFlag: "🇵🇰",
      target: null, limitOvers: 50,
      batters: ["Virat Kohli", "Rohit Sharma", "KL Rahul", "Hardik Pandya"],
      bowlers: ["Shaheen Afridi", "Naseem Shah", "Haris Rauf", "Shadab Khan"]
    }
  };

  let simInterval = null;
  let simSpeed = 3000;
  let isSimPlaying = true;
  let currentLeagueKey = 'ipl';
  
  // States
  let score = 0;
  let wickets = 0;
  let balls = 0;
  let currentOverBalls = [];
  let battingPlayerIndex = 0;
  let batterRuns = 0;
  let batterBalls = 0;
  let bowlerRunsConceded = 0;
  let bowlerOvers = 0.0;
  let bowlerWickets = 0;

  function initLeagueSimulation(leagueKey) {
    currentLeagueKey = leagueKey;
    const config = LEAGUE_MATCH_DATA[leagueKey];

    // Reset simulator parameters
    score = Math.floor(Math.random() * 30) + 120;
    wickets = Math.floor(Math.random() * 3) + 1;
    balls = Math.floor(Math.random() * 20) + 80; // late overs action
    currentOverBalls = [];
    battingPlayerIndex = 0;
    batterRuns = Math.floor(score * 0.35);
    batterBalls = Math.floor(balls * 0.4);
    bowlerRunsConceded = Math.floor(score * 0.25);
    bowlerWickets = Math.max(0, wickets - 1);
    bowlerOvers = parseFloat((Math.floor((balls * 0.25) / 6) + ((balls * 0.25) % 6) / 10).toFixed(1));

    // UI Updates
    document.getElementById('stadium-live-label').textContent = config.venue;
    battingTeamName.textContent = config.batting;
    battingFlag.textContent = config.battingFlag;
    bowlingTeamName.textContent = config.bowling;
    bowlingFlag.textContent = config.bowlingFlag;

    if (config.target) {
      bowlingScoreLabel.textContent = `Target: ${config.target}`;
      bowlingScoreLabel.classList.remove('inactive-led');
    } else {
      bowlingScoreLabel.textContent = "Yet to Bat";
      bowlingScoreLabel.classList.add('inactive-led');
    }

    renderScorecard();
    commentaryList.innerHTML = `<div class="commentary-item"><span class="commentary-over">0.0</span>Stadium announcement: Welcome to the live coverage of ${config.batting} vs ${config.bowling}!</div>`;
    
    restartSimulationTimer();
  }

  function renderScorecard() {
    const config = LEAGUE_MATCH_DATA[currentLeagueKey];
    const oversText = `${Math.floor(balls / 6)}.${balls % 6}`;
    matchScoreLabel.textContent = `${score}/${wickets}`;
    matchOversLabel.textContent = oversText;
    
    const totalOvers = (balls / 6) || 0.1;
    const crr = (score / totalOvers).toFixed(2);
    crrLabel.textContent = crr;

    batsman1Name.textContent = `${config.batters[battingPlayerIndex]}*`;
    let fours = Math.floor(batterRuns * 0.08);
    let sixes = Math.floor(batterRuns * 0.04);
    batsman1Stats.textContent = `${batterRuns} (${batterBalls}) [4x${fours}, 6x${sixes}]`;

    const currentBowler = config.bowlers[Math.floor((balls / 6) % config.bowlers.length)];
    bowlerName.textContent = currentBowler;
    bowlerStats.textContent = `${bowlerOvers.toFixed(1)} - 0 - ${bowlerRunsConceded} - ${bowlerWickets}`;

    recentBallsList.innerHTML = '';
    currentOverBalls.forEach(b => {
      const ballSpan = document.createElement('span');
      ballSpan.className = 'ball-run';
      ballSpan.textContent = b;
      if (b === 0) ballSpan.classList.add('dot');
      else if (b === 4) ballSpan.classList.add('boundary-four');
      else if (b === 6) ballSpan.classList.add('boundary-six');
      else if (b === 'W') ballSpan.classList.add('wicket');
      else ballSpan.classList.add('regular');
      recentBallsList.appendChild(ballSpan);
    });
  }

  function playNextBall() {
    const config = LEAGUE_MATCH_DATA[currentLeagueKey];
    const totalOvers = config.limitOvers;

    if (balls >= totalOvers * 6 || wickets >= 10 || (config.target && score >= config.target)) {
      isSimPlaying = false;
      simToggleBtn.textContent = "Restart Match";
      clearInterval(simInterval);
      
      let endMessage = "";
      if (config.target && score >= config.target) {
        endMessage = `🏁 MATCH OVER! ${config.batting} won by ${10 - wickets} wickets!`;
        flashStadiumBoard("🏆 VICTORY!", `${config.batting.toUpperCase()} WINS THE MATCH!`);
      } else if (wickets >= 10) {
        endMessage = `🚨 ALL OUT! ${config.batting} finished at ${score} runs.`;
        flashStadiumBoard("🏁 ALL OUT!", `INNINGS ENDS AT ${score}/${wickets}`);
      } else {
        endMessage = `🏁 INNINGS ENDED! ${config.batting} scored ${score}/${wickets} in ${totalOvers} overs.`;
        flashStadiumBoard("🏁 INNINGS END", `${config.batting.toUpperCase()} SCORES ${score}/${wickets}`);
      }
      
      const finishItem = document.createElement('div');
      finishItem.className = 'commentary-item';
      finishItem.style.fontWeight = 'bold';
      finishItem.style.color = 'var(--accent-color)';
      finishItem.innerHTML = `<span class="commentary-over">END</span> ${endMessage}`;
      commentaryList.insertBefore(finishItem, commentaryList.firstChild);
      return;
    }

    balls++;
    const currentBowler = config.bowlers[Math.floor((balls / 6) % config.bowlers.length)];
    const currentBatter = config.batters[battingPlayerIndex];
    const overString = `${Math.floor((balls - 1) / 6)}.${((balls - 1) % 6) + 1}`;

    const rng = Math.random();
    let runResult = 0;
    let commentaryText = "";
    let isWicket = false;

    if (rng < 0.42) {
      runResult = 0;
      const dotComments = [
        `Solid defensive block on the front foot.`,
        `Played with a straight bat, no run.`,
        `Slashes and misses! Beats the outside edge.`,
        `Grip and turn! Beats the batsman.`
      ];
      commentaryText = `${currentBowler} to ${currentBatter}, no run. ${dotComments[Math.floor(Math.random() * dotComments.length)]}`;
      currentOverBalls.push(0);
      triggerStadiumRoar(75 + Math.floor(Math.random() * 5));
    } else if (rng < 0.76) {
      const runChance = Math.random();
      if (runChance < 0.7) {
        runResult = 1;
        commentaryText = `${currentBowler} to ${currentBatter}, 1 run. Tucked away onto the leg side for a quick single.`;
      } else if (runChance < 0.92) {
        runResult = 2;
        commentaryText = `${currentBowler} to ${currentBatter}, 2 runs. Pushed wide of sweeper cover, excellent running between wickets!`;
      } else {
        runResult = 3;
        commentaryText = `${currentBowler} to ${currentBatter}, 3 runs. Superb cover drive, cut off just before the boundary rope.`;
      }
      currentOverBalls.push(runResult);
      triggerStadiumRoar(85 + (runResult * 3));
    } else if (rng < 0.90) {
      if (Math.random() < 0.75) {
        runResult = 4;
        commentaryText = `${currentBowler} to ${currentBatter}, FOUR! Struck with absolute precision through the covers! Outfield is lightning fast!`;
        triggerStadiumRoar(105);
        flashStadiumBoard("💥 FOUR! 💥", `${currentBatter.toUpperCase()} CRACKS IT FOR FOUR!`);
      } else {
        runResult = 6;
        commentaryText = `${currentBowler} to ${currentBatter}, SIX! Clean strike! High, handsome, and deep into the stands! Maximum!`;
        triggerStadiumRoar(112);
        flashStadiumBoard("🔥 SIX! 🔥", `CRACK! ${currentBatter.toUpperCase()} SMASHES A HUGE SIX!`);
      }
      currentOverBalls.push(runResult);
    } else {
      isWicket = true;
      wickets++;
      bowlerWickets++;
      currentOverBalls.push('W');
      
      const wicketComments = [
        `OUT! Caught! Tried to loft it over long-off but sliced it straight to the fielder!`,
        `OUT! Bowled! Cleaned him up! Stumps shattered by a brilliant yorker!`,
        `OUT! LBW! Trapped right in front of the stumps. No hesitation from the umpire!`
      ];
      commentaryText = `${currentBowler} to ${currentBatter}, ${wicketComments[Math.floor(Math.random() * wicketComments.length)]}`;
      
      triggerStadiumRoar(116);
      flashStadiumBoard("🚨 OUT! 🚨", `${currentBatter.toUpperCase()} IS OUT! STADIUM ROARS!`);

      if (appSettings.notificationsEnabled) {
        triggerDesktopNotification("🏟️ Match Alert!", `${currentBatter} dismissed by ${currentBowler}!`);
      }
    }

    score += runResult;
    batterRuns += runResult;
    batterBalls++;
    bowlerRunsConceded += runResult;

    if (balls % 6 === 0) {
      bowlerOvers += 0.5;
      setTimeout(() => {
        currentOverBalls = [];
      }, 800);
    } else {
      bowlerOvers = parseFloat((bowlerOvers + 0.1).toFixed(1));
    }

    if (isWicket) {
      battingPlayerIndex = (battingPlayerIndex + 1) % config.batters.length;
      batterRuns = 0;
      batterBalls = 0;
    }

    const commItem = document.createElement('div');
    commItem.className = 'commentary-item';
    if (isWicket) {
      commItem.style.borderLeft = '3px solid var(--color-wicket)';
      commItem.style.paddingLeft = '6px';
    } else if (runResult === 6 || runResult === 4) {
      commItem.style.borderLeft = '3px solid var(--accent-color)';
      commItem.style.paddingLeft = '6px';
    }
    commItem.innerHTML = `<span class="commentary-over">${overString}</span> ${commentaryText}`;
    
    commentaryList.insertBefore(commItem, commentaryList.firstChild);
    
    if (commentaryList.children.length > 25) {
      commentaryList.removeChild(commentaryList.lastChild);
    }

    renderScorecard();
  }

  function restartSimulationTimer() {
    clearInterval(simInterval);
    if (isSimPlaying) {
      simInterval = setInterval(playNextBall, simSpeed);
    }
  }

  simToggleBtn.addEventListener('click', () => {
    if (simToggleBtn.textContent === "Restart Match") {
      isSimPlaying = true;
      simToggleBtn.textContent = "Pause Stadium Board";
      initLeagueSimulation(currentLeagueKey);
      return;
    }

    isSimPlaying = !isSimPlaying;
    if (isSimPlaying) {
      simToggleBtn.textContent = "Pause Stadium Board";
      simToggleBtn.classList.remove('btn-secondary');
      simToggleBtn.classList.add('btn-primary');
      restartSimulationTimer();
    } else {
      simToggleBtn.textContent = "Resume Stadium Board";
      simToggleBtn.classList.remove('btn-primary');
      simToggleBtn.classList.add('btn-secondary');
      clearInterval(simInterval);
    }
  });

  speedButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      speedButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      simSpeed = parseInt(btn.getAttribute('data-speed'));
      restartSimulationTimer();
    });
  });

  leagueTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      leagueTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const leagueKey = btn.getAttribute('data-league');
      initLeagueSimulation(leagueKey);
    });
  });

  initLeagueSimulation('ipl');

  // ==========================================
  // Daily Trivia Quiz logic
  // ==========================================
  const quizQuestions = [
    {
      q: "Which year did MS Dhoni debut in international ODI matches?",
      opts: [
        { text: "2003", correct: false },
        { text: "2004", correct: true },
        { text: "2005", correct: false },
        { text: "2006", correct: false }
      ],
      desc: "Correct! Dhoni made his international debut in December 2004 in an ODI against Bangladesh."
    },
    {
      q: "MS Dhoni leads Chennai Super Kings. How many IPL titles have CSK won under Dhoni?",
      opts: [
        { text: "3 Titles", correct: false },
        { text: "4 Titles", correct: false },
        { text: "5 Titles", correct: true },
        { text: "6 Titles", correct: false }
      ],
      desc: "Correct! Under MS Dhoni, CSK have won the IPL title 5 times (2010, 2011, 2018, 2021, and 2023)."
    },
    {
      q: "Dhoni hit a six to seal the 2011 World Cup victory. Who was the bowler?",
      opts: [
        { text: "Lasith Malinga", correct: false },
        { text: "Nuwan Kulasekara", correct: true },
        { text: "Muttiah Muralitharan", correct: false },
        { text: "Thisara Perera", correct: false }
      ],
      desc: "Correct! MS Dhoni hit Nuwan Kulasekara over long-on for the legendary winning six."
    }
  ];

  let currentQuizIndex = 0;

  function loadQuizQuestion(index) {
    const qData = quizQuestions[index];
    document.getElementById('quiz-question').textContent = qData.q;
    quizOptionsList.innerHTML = '';
    quizFeedback.classList.add('hidden');

    qData.opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        const allOpts = quizOptionsList.querySelectorAll('.quiz-opt');
        allOpts.forEach(o => o.disabled = true);

        if (opt.correct) {
          btn.classList.add('correct-ans');
          quizScore += 10;
          quizScoreLabel.textContent = quizScore;
          quizFeedback.textContent = qData.desc;
        } else {
          btn.classList.add('incorrect-ans');
          allOpts.forEach((o, i) => {
            if (qData.opts[i].correct) o.classList.add('correct-ans');
          });
          quizFeedback.textContent = "Oops! That's incorrect. Keep practicing!";
        }
        quizFeedback.classList.remove('hidden');

        setTimeout(() => {
          currentQuizIndex = (currentQuizIndex + 1) % quizQuestions.length;
          loadQuizQuestion(currentQuizIndex);
        }, 4000);
      });
      quizOptionsList.appendChild(btn);
    });
  }

  loadQuizQuestion(0);

  // ==========================================
  // SCHEDULE TAB SUBTAB CONTROLLERS
  // ==========================================
  const btnShowFixtures = document.getElementById('btn-show-fixtures');
  const btnShowStandings = document.getElementById('btn-show-standings');
  const scheduleFixturesPanel = document.getElementById('schedule-fixtures-panel');
  const scheduleStandingsPanel = document.getElementById('schedule-standings-panel');
  const scheduleSearch = document.getElementById('schedule-search');
  const scheduleList = document.getElementById('schedule-list');

  btnShowFixtures.addEventListener('click', () => {
    btnShowFixtures.classList.add('active');
    btnShowStandings.classList.remove('active');
    scheduleFixturesPanel.classList.remove('hidden');
    scheduleStandingsPanel.classList.add('hidden');
  });

  btnShowStandings.addEventListener('click', () => {
    btnShowStandings.classList.add('active');
    btnShowFixtures.classList.remove('active');
    scheduleStandingsPanel.classList.remove('hidden');
    scheduleFixturesPanel.classList.add('hidden');
  });

  let scheduleData = [
    { series: "IPL 2026", teams: "Chennai Super Kings vs Mumbai Indians", date: "April 12, 2026", venue: "Chidambaram Stadium, Chennai" },
    { series: "IPL 2026", teams: "Royal Challengers Bengaluru vs Kolkata Knight Riders", date: "April 15, 2026", venue: "Chinnaswamy, Bengaluru" },
    { series: "BBL 2026", teams: "Sydney Sixers vs Perth Scorchers", date: "Dec 18, 2026", venue: "SCG, Sydney" }
  ];

  scheduleSearch.addEventListener('input', (e) => {
    loadSchedule(e.target.value.toLowerCase());
  });

  function loadSchedule(filterText = '') {
    scheduleList.innerHTML = '';
    const filtered = scheduleData.filter(item => 
      item.series.toLowerCase().includes(filterText) ||
      item.teams.toLowerCase().includes(filterText) ||
      item.venue.toLowerCase().includes(filterText)
    );

    if (filtered.length === 0) {
      scheduleList.innerHTML = `<p style="font-size:10px; color:var(--text-secondary); text-align:center; padding: 20px;">No matches found.</p>`;
      return;
    }

    filtered.forEach(match => {
      const card = document.createElement('div');
      card.className = 'schedule-card';
      card.innerHTML = `
        <span class="schedule-series">${match.series}</span>
        <span class="schedule-teams">${match.teams}</span>
        <div class="schedule-meta-row">
          <span>📅 ${match.date}</span>
          <span>📍 ${match.venue}</span>
        </div>
      `;
      scheduleList.appendChild(card);
    });
  }

  loadSchedule();

  // ==========================================
  // CALCULATORS (DLS & NRR)
  // ==========================================
  const toolsSubtabBtns = document.querySelectorAll('.tools-card .subtab-btn');
  const toolsSubtabPanels = document.querySelectorAll('.tools-card .subtab-panel');

  toolsSubtabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toolsSubtabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetSubtab = btn.getAttribute('data-subtab');
      toolsSubtabPanels.forEach(panel => {
        if (panel.id === `subtab-${targetSubtab}`) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  const nrrRunsScored = document.getElementById('nrr-runs-scored');
  const nrrOversFaced = document.getElementById('nrr-overs-faced');
  const nrrRunsConceded = document.getElementById('nrr-runs-conceded');
  const nrrOversBowled = document.getElementById('nrr-overs-bowled');
  const calculateNrrBtn = document.getElementById('calculate-nrr-btn');
  const nrrResultBox = document.getElementById('nrr-result-box');
  const nrrResultValue = document.getElementById('nrr-result-value');

  calculateNrrBtn.addEventListener('click', () => {
    const runsS = parseFloat(nrrRunsScored.value);
    const oversF = parseFloat(nrrOversFaced.value);
    const runsC = parseFloat(nrrRunsConceded.value);
    const oversB = parseFloat(nrrOversBowled.value);

    if (isNaN(runsS) || isNaN(oversF) || isNaN(runsC) || isNaN(oversB) || oversF <= 0 || oversB <= 0) {
      alert("Invalid numeric values.");
      return;
    }

    const convertToDecimalOvers = (oversVal) => {
      const wholeOvers = Math.floor(oversVal);
      const ballsFraction = Math.round((oversVal - wholeOvers) * 10);
      return wholeOvers + (ballsFraction / 6);
    };

    const decOversFaced = convertToDecimalOvers(oversF);
    const decOversBowled = convertToDecimalOvers(oversB);

    const scoredRunrate = runsS / decOversFaced;
    const concededRunrate = runsC / decOversBowled;
    const nrr = scoredRunrate - concededRunrate;

    const sign = nrr >= 0 ? "+" : "";
    nrrResultValue.textContent = `${sign}${nrr.toFixed(3)}`;
    nrrResultBox.classList.remove('hidden');
  });

  const dlsT1Score = document.getElementById('dls-team1-score');
  const dlsOrigOvers = document.getElementById('dls-original-overs');
  const dlsRedOvers = document.getElementById('dls-reduced-overs');
  const dlsWickets = document.getElementById('dls-wickets-lost');
  const calculateDlsBtn = document.getElementById('calculate-dls-btn');
  const dlsResultBox = document.getElementById('dls-result-box');
  const dlsResultValue = document.getElementById('dls-result-value');

  calculateDlsBtn.addEventListener('click', () => {
    const t1Score = parseInt(dlsT1Score.value);
    const origOvers = parseInt(dlsOrigOvers.value);
    const redOvers = parseInt(dlsRedOvers.value);
    const wicketsLost = parseInt(dlsWickets.value);

    if (isNaN(t1Score) || isNaN(origOvers) || isNaN(redOvers) || isNaN(wicketsLost)) {
      alert("Please check DLS inputs.");
      return;
    }

    const origResource = 100.0;
    const resourceFactor = (redOvers / origOvers);
    const wicketDeduction = (1.0 - (wicketsLost * 0.075));
    const finalResourcePct = Math.min(100.0, resourceFactor * wicketDeduction * 100.0);

    let revisedTarget = Math.ceil(t1Score * (finalResourcePct / origResource));
    if (revisedTarget <= 0) revisedTarget = 1;
    if (revisedTarget === Math.ceil(t1Score * (finalResourcePct / origResource))) {
      revisedTarget += 1;
    }

    dlsResultValue.textContent = `${revisedTarget} Runs`;
    dlsResultBox.classList.remove('hidden');
  });

  // ==========================================
  // BATTING REFLEX GAME ENGINE
  // ==========================================
  const gameRunsLabel = document.getElementById('game-runs');
  const gameWicketsLabel = document.getElementById('game-wickets');
  const gameHighScoreLabel = document.getElementById('game-high-score');
  const gameStartBtn = document.getElementById('game-start-btn');
  const gameActionButtons = document.getElementById('game-action-buttons');
  const gameBall = document.getElementById('game-ball');
  const gameBatter = document.getElementById('game-batter');
  const gameBowler = document.getElementById('game-bowler');
  const gameMessage = document.getElementById('game-message');
  const timingBarContainer = document.getElementById('timing-bar-container');
  const timingIndicator = document.getElementById('timing-indicator');
  const hitButtons = document.querySelectorAll('.game-card .game-action-btn');

  let gameRuns = 0;
  let gameWickets = 0;
  let gameHighScore = 0;
  let gameActive = false;
  let ballThrowing = false;
  let ballTimer = null;
  let progress = 0; 
  let ballSpeed = 1.8; 
  let currentDeliveryType = 'fast'; 
  let deliveryResultHandled = false;

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get('gameHighScore', (data) => {
      if (data.gameHighScore) {
        gameHighScore = data.gameHighScore;
        gameHighScoreLabel.textContent = gameHighScore;
      }
    });
  }

  function initMiniGame() {
    gameBatter.className = "game-character batter idle";
    gameBall.classList.add('hidden');
    timingBarContainer.classList.add('hidden');
  }

  gameStartBtn.addEventListener('click', () => {
    if (!gameActive) {
      gameRuns = 0;
      gameWickets = 0;
      gameActive = true;
      gameRunsLabel.textContent = gameRuns;
      gameWicketsLabel.textContent = gameWickets;
      gameStartBtn.textContent = "Bowl Next Ball";
      gameMessage.classList.add('hidden');
    }

    if (ballThrowing) return;
    bowlBall();
  });

  function bowlBall() {
    ballThrowing = true;
    deliveryResultHandled = false;
    progress = 0;
    gameBall.style.top = '10px';
    gameBall.style.left = '48%';
    gameBall.style.width = '8px';
    gameBall.style.height = '8px';
    gameBall.classList.remove('hidden');
    
    gameBatter.className = "game-character batter idle";
    
    currentDeliveryType = Math.random() < 0.35 ? 'spin' : 'fast';
    ballSpeed = currentDeliveryType === 'spin' ? 1.4 : 2.2;
    
    gameActionButtons.classList.remove('hidden');
    gameStartBtn.classList.add('hidden');
    timingBarContainer.classList.remove('hidden');
    gameMessage.classList.add('hidden');

    gameBowler.style.transform = 'translateX(-50%) translateY(-5px) scale(1.1)';
    setTimeout(() => {
      gameBowler.style.transform = 'translateX(-50%) translateY(0) scale(1)';
    }, 150);

    clearInterval(ballTimer);
    ballTimer = setInterval(() => {
      progress += ballSpeed;
      
      const topY = 10 + (progress * 1.05); 
      let leftX = 48; 
      
      if (currentDeliveryType === 'spin' && progress > 40) {
        leftX = 48 + (Math.sin((progress - 40) / 10) * 8);
      }

      gameBall.style.top = `${topY}px`;
      gameBall.style.left = `${leftX}%`;
      
      const size = 8 + (progress * 0.1);
      gameBall.style.width = `${size}px`;
      gameBall.style.height = `${size}px`;

      timingIndicator.style.top = `${progress}%`;

      if (progress >= 100) {
        clearInterval(ballTimer);
        ballThrowing = false;
        
        if (!deliveryResultHandled) {
          handleSwing(null); 
        }
      }
    }, 20);
  }

  hitButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!ballThrowing || deliveryResultHandled) return;
      const dir = btn.id.replace('hit-', '').replace('-btn', ''); 
      handleSwing(dir);
    });
  });

  document.addEventListener('keydown', (e) => {
    const activeTab = document.querySelector('.tab-btn.active');
    if (!activeTab || activeTab.getAttribute('data-tab') !== 'game') return;
    if (!ballThrowing || deliveryResultHandled) return;

    if (e.key === 'ArrowLeft' || e.key === 'a') {
      e.preventDefault();
      handleSwing('left');
    } else if (e.key === 'ArrowUp' || e.key === 'Spacebar' || e.key === ' ' || e.key === 'w') {
      e.preventDefault();
      handleSwing('center');
    } else if (e.key === 'ArrowRight' || e.key === 'd') {
      e.preventDefault();
      handleSwing('right');
    }
  });

  function handleSwing(direction) {
    deliveryResultHandled = true;
    clearInterval(ballTimer);
    ballThrowing = false;
    
    gameActionButtons.classList.add('hidden');
    gameStartBtn.classList.remove('hidden');
    timingBarContainer.classList.add('hidden');

    if (!direction) {
      triggerBallResult('missed');
      return;
    }

    gameBatter.className = `game-character batter swing-${direction}`;

    if (progress >= 78 && progress <= 88) {
      triggerBallResult('perfect', direction);
    } else if (progress >= 70 && progress <= 93) {
      triggerBallResult('good', direction);
    } else if (progress < 70) {
      triggerBallResult('early');
    } else {
      triggerBallResult('late');
    }
  }

  function triggerBallResult(timing, direction = 'center') {
    gameBall.classList.add('hidden');
    let runsScored = 0;
    let wicketFallen = false;
    let messageText = "DOT BALL";
    let messageColor = "white";

    if (timing === 'perfect') {
      runsScored = Math.random() < 0.65 ? 6 : 4;
      messageText = runsScored === 6 ? "🏏 SIX! HELICOPTER STRIKE!" : "🏏 FOUR! TIMED BOUNDARY!";
      messageColor = runsScored === 6 ? "var(--color-six)" : "var(--color-four)";
      
      triggerStadiumRoar(runsScored === 6 ? 116 : 108);
      flashStadiumBoard(
        runsScored === 6 ? "🔥 HELICOPTER SIX! 🔥" : "💥 FOUR! 💥",
        runsScored === 6 ? "MSD LOFTS IT OVER DEEP MID-WICKET!" : "DRIVEN PAST SWEPT COVER FOR FOUR!"
      );
      
      playSynthBatHit();
      animateHitAway(direction);
    } 
    else if (timing === 'good') {
      const runsOptions = [1, 1, 2, 2, 3];
      runsScored = runsOptions[Math.floor(Math.random() * runsOptions.length)];
      messageText = `👍 GOOD HIT! (${runsScored} Run${runsScored > 1 ? 's' : ''})`;
      messageColor = "var(--text-primary)";
      
      triggerStadiumRoar(85 + (runsScored * 4));
      playSynthBatHit();
      animateHitAway(direction, true);
    } 
    else if (timing === 'early') {
      if (Math.random() < 0.45) {
        wicketFallen = true;
        messageText = "❌ OUT! Caught at Sweep!";
        messageColor = "var(--color-wicket)";
        triggerStadiumRoar(110);
        flashStadiumBoard("🚨 OUT! 🚨", "CAUGHT ON THE BOUNDARY ROPE!");
        playSynthWicketCrash();
      } else {
        messageText = "⏱ TOO EARLY! (Dot Ball)";
        messageColor = "var(--color-dot)";
      }
    } 
    else if (timing === 'late') {
      wicketFallen = true;
      messageText = "🔴 OUT! Bowled!";
      messageColor = "var(--color-wicket)";
      triggerStadiumRoar(112);
      flashStadiumBoard("🚨 OUT! 🚨", "STUMPS RATTLED! LATE SWING!");
      playSynthWicketCrash();
    } 
    else if (timing === 'missed') {
      wicketFallen = true;
      messageText = "🎳 BOWLED! Missed it.";
      messageColor = "var(--color-wicket)";
      triggerStadiumRoar(114);
      flashStadiumBoard("🚨 OUT! 🚨", "CLEAN BOWLED! HE MISSED, BALL HITS STUMPS!");
      playSynthWicketCrash();
    }

    if (wicketFallen) {
      gameWickets++;
      gameWicketsLabel.textContent = gameWickets;
    } else {
      gameRuns += runsScored;
      gameRunsLabel.textContent = gameRuns;
    }

    gameMessage.textContent = messageText;
    gameMessage.style.color = messageColor;
    gameMessage.classList.remove('hidden');

    if (gameWickets >= 3) {
      gameActive = false;
      gameStartBtn.textContent = "Bowl Next Ball";
      gameMessage.innerHTML = `🏆 MATCH OVER!<br>Final Score: ${gameRuns}/${gameWickets}<br>Tap to play again.`;
      gameMessage.style.color = "var(--color-six)";
      
      if (gameRuns > gameHighScore) {
        gameHighScore = gameRuns;
        gameHighScoreLabel.textContent = gameHighScore;
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ gameHighScore: gameHighScore });
        }
      }
    }
  }

  function animateHitAway(direction, shortHit = false) {
    gameBall.classList.remove('hidden');
    gameBall.style.top = '120px';
    gameBall.style.left = '48%';

    let endX = 48;
    if (direction === 'left') endX = 15;
    else if (direction === 'right') endX = 80;

    let endY = shortHit ? 50 : -25; 

    let step = 0;
    const startX = 48;
    const startY = 120;

    const animTimer = setInterval(() => {
      step += 5;
      const currentX = startX + ((endX - startX) * (step / 100));
      const currentY = startY + ((endY - startY) * (step / 100));
      
      gameBall.style.left = `${currentX}%`;
      gameBall.style.top = `${currentY}px`;

      const sizeVal = 18 - (step * 0.1);
      gameBall.style.width = `${Math.max(4, sizeVal)}px`;
      gameBall.style.height = `${Math.max(4, sizeVal)}px`;

      if (step >= 100) {
        clearInterval(animTimer);
        gameBall.classList.add('hidden');
      }
    }, 15);
  }

  initMiniGame();

});
