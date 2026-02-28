// ============================================================
// CÂU HỎI THEO TỪNG MÔN
// ============================================================
const SUBJECT_QS = {
  math: [
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '🔢 Giá trị của 2⁸ bằng bao nhiêu?',
      opts: ['A. 64', 'B. 128', 'C. 256', 'D. 512'], ans: 2
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '📐 Tổng các góc trong một tam giác bằng 180°.',
      ans: true
    },
    {
      type: 'short', tag: 'Điền Từ',
      q: '🔢 Số Pi (π) làm tròn 4 chữ số thập phân đầu là 3.____\n(Điền 4 chữ số vào 4 ô)',
      hint: '💡 π = 3.14159...',
      len: 4, ans: '1415'
    },
    {
      type: 'matching', tag: 'Nối Cột',
      q: '➕ Nối phép tính với ký hiệu tiếng Anh tương ứng:',
      colA: ['Cộng', 'Nhân', 'Chia'],
      colB: ['Multiply', 'Divide', 'Add'],
      correct: { 'Cộng': 'Add', 'Nhân': 'Multiply', 'Chia': 'Divide' }
    },
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '📏 Căn bậc hai của 144 bằng bao nhiêu?',
      opts: ['A. 10', 'B. 11', 'C. 12', 'D. 13'], ans: 2
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '0️⃣ Số 0 là số chẵn.',
      ans: true
    }
  ],

  physics: [
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '⚡ Theo định luật Ohm: U = I × R\nNếu I = 2A, R = 5Ω thì U bằng bao nhiêu?',
      opts: ['A. 2.5V', 'B. 7V', 'C. 10V', 'D. 15V'], ans: 2
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '🌍 Mặt Trời quay xung quanh Trái Đất.',
      ans: false
    },
    {
      type: 'short', tag: 'Điền Từ',
      q: '💡 Đơn vị đo công suất điện trong tiếng Anh là gì?\n(Điền 4 ký tự)',
      hint: '💡 Gợi ý: James ___ (nhà khoa học người Scotland)',
      len: 4, ans: 'WATT'
    },
    {
      type: 'matching', tag: 'Nối Cột',
      q: '🔬 Nối đại lượng vật lý với đơn vị đo:',
      colA: ['Lực', 'Điện trở', 'Tần số'],
      colB: ['Ohm', 'Hertz', 'Newton'],
      correct: { 'Lực': 'Newton', 'Điện trở': 'Ohm', 'Tần số': 'Hertz' }
    },
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '🚀 F = m × a. Nếu m = 5kg, a = 3 m/s² thì F bằng:',
      opts: ['A. 2N', 'B. 8N', 'C. 15N', 'D. 20N'], ans: 2
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '🌡️ Nước sôi ở 100°C tại áp suất khí quyển tiêu chuẩn.',
      ans: true
    }
  ],

  chem: [
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '🧪 H₂O là công thức hóa học của chất nào?',
      opts: ['A. Muối ăn', 'B. Nước', 'C. Axit clohidric', 'D. Khí Oxy'], ans: 1
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '💧 CO₂ là công thức hóa học của khí carbon dioxide.',
      ans: true
    },
    {
      type: 'short', tag: 'Điền Từ',
      q: '🧂 Công thức hóa học của muối ăn là gì?\n(Điền 4 ký tự: Ký hiệu natri + clo)',
      hint: '💡 Na + Cl = ?',
      len: 4, ans: 'NACL'
    },
    {
      type: 'matching', tag: 'Nối Cột',
      q: '⚗️ Nối nguyên tố với ký hiệu hóa học:',
      colA: ['Oxy', 'Hydro', 'Carbon'],
      colB: ['H', 'C', 'O'],
      correct: { 'Oxy': 'O', 'Hydro': 'H', 'Carbon': 'C' }
    },
    {
      type: 'multiple', tag: 'Trắc Nghiệm',
      q: '⚖️ Nguyên tố nào nhẹ nhất trong bảng tuần hoàn?',
      opts: ['A. Helium', 'B. Oxy', 'C. Hydro', 'D. Lithi'], ans: 2
    },
    {
      type: 'truefalse', tag: 'Đúng / Sai',
      q: '🔥 Kim loại Natri (Na) có thể phản ứng mạnh với nước.',
      ans: true
    }
  ]
};

// Câu hỏi đang active (được set bởi pickSubject)
let Qs = [];
let currentSubject = null;

// ============================================================
// DỮ LIỆU THẺ BỘ SƯU TẬP
// ============================================================
const CARDS = {
  math: {
    icon: '🧮', name: 'Thiên Tài Số Học',
    rarity: 'legendary', rarityLabel: '✨ HUYỀN THOẠI',
    desc: 'Bộ não bạn hoạt động như máy tính lượng tử. Euler và Gauss sẽ phải xin chữ ký!',
    color: 'blue'
  },
  physics: {
    icon: '⚡', name: 'Bậc Thầy Vật Lý',
    rarity: 'epic', rarityLabel: '🔥 SỬ THI',
    desc: 'Newton thả táo, Einstein cong không-thời gian, còn bạn — phá Boss vật lý. Huyền thoại!',
    color: 'orange'
  },
  chem: {
    icon: '🧪', name: 'Phù Thủy Hóa Học',
    rarity: 'rare', rarityLabel: '💎 HIẾM',
    desc: 'Bạn nhìn thấy thế giới bằng mắt của nguyên tử. Phòng lab là ngôi nhà thứ hai của bạn!',
    color: 'green'
  }
};

// ============================================================
// TRẠNG THÁI GAME
// ============================================================
const BOSS_MAX = 100, PLAYER_MAX = 50;
const HIT_BOSS = 20, HIT_PLAYER = 10;

let st = {};

function initState() {
  st = {
    qi: 0,
    bossHP: BOSS_MAX,
    playerHP: PLAYER_MAX,
    score: 0,
    done: false,
    mSelA: null,
    mPairs: {}
  };
}

// ============================================================
// ĐIỀU HƯỚNG MÀN HÌNH
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() { showScreen('home-screen'); }

// ============================================================
// KHỞI ĐỘNG
// ============================================================
function startGame() {
  initState();
  document.getElementById('q-tot').textContent = Qs.length;
  updateBars();
  showScreen('battle-screen');
  renderQ();
}

// ============================================================
// CẬP NHẬT THANH MÁU & THÔNG SỐ
// ============================================================
function updateBars() {
  const bp = Math.max(0, st.bossHP / BOSS_MAX * 100);
  const pp = Math.max(0, st.playerHP / PLAYER_MAX * 100);
  document.getElementById('boss-bar').style.width = bp + '%';
  document.getElementById('player-bar').style.width = pp + '%';
  document.getElementById('boss-hp-txt').textContent = `${Math.max(0,st.bossHP)}/${BOSS_MAX}`;
  document.getElementById('player-hp-txt').textContent = `${Math.max(0,st.playerHP)}/${PLAYER_MAX}`;
  document.getElementById('score-val').textContent = st.score;
  document.getElementById('q-cur').textContent = st.qi + 1;
}

// ============================================================
// RENDER CÂU HỎI
// ============================================================
function renderQ() {
  if (st.qi >= Qs.length) { endGame('complete'); return; }
  st.done = false; st.mSelA = null; st.mPairs = {};

  const q = Qs[st.qi];
  const card = document.getElementById('q-card');
  let html = `<div class="q-tag">${q.tag}</div><div class="q-text">${q.q}</div>`;
  if (q.hint) html += `<div class="q-hint">${q.hint}</div>`;

  if (q.type === 'multiple') {
    html += `<div class="choices">`;
    q.opts.forEach((o, i) => {
      html += `<button class="choice" id="ch${i}" onclick="ansMulti(${i})">${o}</button>`;
    });
    html += `</div>`;
  }
  else if (q.type === 'truefalse') {
    html += `<div class="tf-row">
      <button class="tf-btn tf-true" onclick="ansTF(true)">✅ ĐÚNG</button>
      <button class="tf-btn tf-false" onclick="ansTF(false)">❌ SAI</button>
    </div>`;
  }
  else if (q.type === 'short') {
    html += `<div class="char-row">`;
    for (let i = 0; i < q.len; i++) {
      html += `<input class="char-box" id="cb${i}" maxlength="1" type="text" autocomplete="off"
        oninput="cbInput(${i},${q.len})" onkeydown="cbKey(event,${i},${q.len})">`;
    }
    html += `</div>`;
    html += `<div class="submit-area"><button class="btn btn-primary" onclick="ansShort(${q.len})">⚔️ Tấn Công!</button></div>`;
  }
  else if (q.type === 'matching') {
    html += `<div class="match-grid">
      <div class="match-col">
        <div class="match-col-title">Cột A</div>`;
    q.colA.forEach((a, i) => {
      html += `<div class="match-item" id="mA${i}" onclick="selA('${a}',${i})">${a}</div>`;
    });
    html += `</div><div class="match-col">
        <div class="match-col-title">Cột B</div>`;
    q.colB.forEach((b, i) => {
      html += `<div class="match-item" id="mB${i}" onclick="selB('${b}',${i})">${b}</div>`;
    });
    html += `</div></div>
    <div class="pairs-list" id="pairs-list"></div>
    <div class="submit-area" id="match-sub" style="display:none">
      <button class="btn btn-success" onclick="ansMatch()">✅ Xác Nhận Nối</button>
    </div>`;
  }

  card.innerHTML = html;
  if (q.type === 'short') setTimeout(() => document.getElementById('cb0')?.focus(), 80);
}

// ============================================================
// TRẢ LỜI: TRẮC NGHIỆM
// ============================================================
function ansMulti(idx) {
  if (st.done) return; st.done = true;
  const q = Qs[st.qi];
  document.querySelectorAll('.choice').forEach((b, i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('correct');
    else if (i === idx) b.classList.add('wrong');
  });
  process(idx === q.ans);
}

// ============================================================
// TRẢ LỜI: ĐÚNG/SAI
// ============================================================
function ansTF(val) {
  if (st.done) return; st.done = true;
  document.querySelectorAll('.tf-btn').forEach(b => b.disabled = true);
  process(val === Qs[st.qi].ans);
}

// ============================================================
// TRẢ LỜI: ĐIỀN TỪ (ô ký tự)
// ============================================================
function cbInput(i, len) {
  const el = document.getElementById(`cb${i}`);
  el.value = el.value.toUpperCase();
  if (el.value && i < len - 1) document.getElementById(`cb${i+1}`)?.focus();
}
function cbKey(e, i, len) {
  if (e.key === 'Backspace' && !e.target.value && i > 0) document.getElementById(`cb${i-1}`)?.focus();
  if (e.key === 'Enter') ansShort(len);
}
function ansShort(len) {
  if (st.done) return;
  let val = '';
  for (let i = 0; i < len; i++) val += (document.getElementById(`cb${i}`)?.value || '');
  if (val.length < len) {
    document.querySelectorAll('.char-box').forEach(b => b.style.borderColor = 'var(--neon-red)');
    setTimeout(() => document.querySelectorAll('.char-box').forEach(b => b.style.borderColor = ''), 600);
    return;
  }
  st.done = true;
  const ok = val.toUpperCase() === Qs[st.qi].ans.toUpperCase();
  document.querySelectorAll('.char-box').forEach(b => {
    b.disabled = true;
    b.style.borderColor = ok ? 'var(--neon-green)' : 'var(--neon-red)';
  });
  process(ok);
}

// ============================================================
// TRẢ LỜI: NỐI CỘT
// ============================================================
function selA(item, idx) {
  if (st.mPairs[item]) return;
  const q = Qs[st.qi];
  if (st.mSelA) {
    const pi = q.colA.indexOf(st.mSelA);
    const pe = document.getElementById(`mA${pi}`);
    if (pe && !st.mPairs[st.mSelA]) pe.classList.remove('selected');
  }
  st.mSelA = item;
  document.getElementById(`mA${idx}`).classList.add('selected');
}
function selB(item, idx) {
  if (!st.mSelA) return;
  if (Object.values(st.mPairs).includes(item)) return;
  const q = Qs[st.qi];
  const a = st.mSelA;
  st.mPairs[a] = item;
  const ai = q.colA.indexOf(a);
  document.getElementById(`mA${ai}`)?.classList.remove('selected');
  document.getElementById(`mA${ai}`)?.classList.add('paired');
  document.getElementById(`mB${idx}`)?.classList.add('paired');
  st.mSelA = null;
  const plist = document.getElementById('pairs-list');
  if (plist) {
    plist.innerHTML = Object.entries(st.mPairs).map(([a,b]) =>
      `<div class="pair-row"><span>${a}</span><span class="pair-arrow"> → </span><span>${b}</span></div>`
    ).join('');
  }
  if (Object.keys(st.mPairs).length === q.colA.length) {
    const sub = document.getElementById('match-sub');
    if (sub) sub.style.display = 'block';
  }
}
function ansMatch() {
  if (st.done) return; st.done = true;
  const q = Qs[st.qi];
  const ok = Object.entries(st.mPairs).every(([a,b]) => q.correct[a] === b);
  process(ok);
}

// ============================================================
// XỬ LÝ KẾT QUẢ & HIỆU ỨNG
// ============================================================
function process(correct) {
  if (correct) {
    st.bossHP -= HIT_BOSS;
    st.score += 100;
    showFb('💥');
    spawnDmg(`-${HIT_BOSS} HP`, true);
    shakeBoss();
  } else {
    st.playerHP -= HIT_PLAYER;
    showFb('💀');
    spawnDmg(`-${HIT_PLAYER} HP`, false);
    shakeScreen();
  }
  updateBars();
  setTimeout(() => {
    if (st.bossHP <= 0) endGame('win');
    else if (st.playerHP <= 0) endGame('lose');
    else { st.qi++; renderQ(); }
  }, 1300);
}

function showFb(emoji) {
  const el = document.getElementById('feedback');
  el.textContent = emoji;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 900);
}
function spawnDmg(txt, toBoss) {
  const el = document.createElement('div');
  el.className = 'dmg-num ' + (toBoss ? 'dmg-boss' : 'dmg-player');
  el.textContent = txt;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
function shakeBoss() {
  const el = document.getElementById('boss-area');
  el.classList.add('boss-shake');
  setTimeout(() => el.classList.remove('boss-shake'), 600);
}
function shakeScreen() {
  const el = document.getElementById('battle-screen');
  el.classList.add('screen-shake');
  setTimeout(() => el.classList.remove('screen-shake'), 500);
}

// ============================================================
// KẾT THÚC GAME & THẺ MEME
// ============================================================
function endGame(reason) {
  showScreen('end-screen');
  const correct = st.score / 100;
  const pct = correct / Qs.length;
  const bossKilled = st.bossHP <= 0;
  const survived = st.playerHP > 0;

  // Trao thẻ bộ sưu tập nếu thắng Boss
  let justEarned = false;
  if (bossKilled && currentSubject && CARDS[currentSubject]) {
    const alreadyOwned = loadCollection()[currentSubject];
    if (!alreadyOwned) {
      saveCard(currentSubject);
      justEarned = true;
    }
  }

  let titleTxt, memeClass, memeRarity, memeIcon, memeTitle, memeDesc;

  if (bossKilled) {
    titleTxt = '🏆 BOSS ĐÃ BỊ TIÊU DIỆT!';
    memeClass = 'legendary'; memeRarity = '✨ HUYỀN THOẠI ✨';
    memeIcon = '🦅';
    memeTitle = 'Huyền Thoại Đạo Hàm';
    memeDesc = 'Bạn đã xử đẹp Boss Tri Thức! IQ bạn cao đến mức máy tính phải tự ngắt để không bị tự ti. Sách giáo khoa run rẩy trước sức mạnh của bạn! 📚💪🔥';
  } else if (!survived) {
    titleTxt = '💀 GAME OVER...';
    memeClass = 'defeated'; memeRarity = '😭 CẦN CỐ THÊM 😭';
    memeIcon = '🐣';
    memeTitle = 'Gà Con Đang Lớn';
    memeDesc = 'Ôi không! Boss đã phản đòn không thương tiếc. Nhưng mà thất bại là mẹ thành công — mẹ hiện tại vẫn đang là gà, nhưng là gà chăm học! 🐔 Thử lại nào!';
  } else if (pct >= 0.8) {
    titleTxt = '⭐ CHIẾN THẮNG VINH QUANG!';
    memeClass = 'legendary'; memeRarity = '🌟 SIÊU SAO 🌟';
    memeIcon = '🧠';
    memeTitle = 'Não To Trổ Hoa';
    memeDesc = 'Đỉnh thật sự! Bạn trả lời nhanh hơn cả Google. Boss vẫn còn thở nhưng đã bị sang chấn tâm lý nặng nề. Thêm chút nữa là boss toi! 😈';
  } else {
    titleTxt = '👏 HOÀN THÀNH THỬ THÁCH!';
    memeClass = 'average'; memeRarity = '💪 CHIẾN BINH 💪';
    memeIcon = '🌱';
    memeTitle = 'Mầm Non Tri Thức';
    memeDesc = 'Không tệ chút nào! Bạn đã sống sót qua tất cả câu hỏi. Boss có vẻ còn nguyên vẹn, nhưng bên trong nó đã tan nát rồi. Ôn thêm chút là xong! 📖';
  }

  const stars = '⭐'.repeat(Math.round(pct * 3)) + '☆'.repeat(3 - Math.round(pct * 3));

  document.getElementById('end-title').textContent = titleTxt;
  document.getElementById('end-sub').innerHTML =
    `<div class="stars-row">${stars}</div>Điểm: <strong>${st.score}</strong> | Đúng: ${correct}/${Qs.length} câu`;

  // Banner thẻ mới nếu vừa kiếm được
  const earnedBanner = (bossKilled && currentSubject && CARDS[currentSubject])
    ? `<div style="margin-top:0.9rem;padding:0.65rem 1.2rem;background:rgba(191,90,242,0.15);
         border:1px solid rgba(191,90,242,0.4);border-radius:14px;font-size:0.88rem;text-align:center;">
         ${justEarned ? '🎉 Thẻ mới mở khóa:' : '✅ Đã có trong bộ sưu tập:'}
         <strong style="color:var(--neon-purple)"> ${CARDS[currentSubject].icon} ${CARDS[currentSubject].name}</strong>
       </div>` : '';

  document.getElementById('meme-wrap').innerHTML = `
    <div class="meme-card ${memeClass}">
      <div class="meme-rarity">${memeRarity}</div>
      <span class="meme-icon">${memeIcon}</span>
      <div class="meme-title">${memeTitle}</div>
      <div class="meme-desc">${memeDesc}</div>
      <div class="meme-stat">Boss HP: ${Math.max(0,st.bossHP)} · Bạn HP: ${Math.max(0,st.playerHP)}</div>
    </div>
    ${earnedBanner}`;
}

// ============================================================
// BỘ SƯU TẬP — LOCALSTORAGE
// ============================================================
const COL_KEY = 'memeacademy_collection';

function loadCollection() {
  try { return JSON.parse(localStorage.getItem(COL_KEY) || '{}'); }
  catch { return {}; }
}
function saveCard(subjectId) {
  const col = loadCollection();
  col[subjectId] = true;
  localStorage.setItem(COL_KEY, JSON.stringify(col));
}

function showCollection() {
  renderCollection();
  showScreen('collection-screen');
}
function renderCollection() {
  const col = loadCollection();
  const owned = Object.keys(col).filter(k => col[k]).length;
  const total = Object.keys(CARDS).length;

  document.getElementById('col-progress').innerHTML =
    `🃏 Đã sở hữu <span>${owned}</span> / ${total} thẻ &nbsp;·&nbsp; ${owned === total ? '🏆 Hoàn thành bộ sưu tập!' : `Còn ${total - owned} thẻ chưa mở`}`;

  const grid = document.getElementById('col-grid');
  grid.innerHTML = Object.entries(CARDS).map(([id, c], i) => {
    const isOwned = !!col[id];
    return `
      <div class="col-card ${isOwned ? 'owned' : 'col-locked'}"
           data-color="${isOwned ? c.color : 'blue'}"
           style="animation-delay:${i * 0.08}s">
        <span class="col-icon">${isOwned ? c.icon : '❓'}</span>
        <div class="col-name">${isOwned ? c.name : '???'}</div>
        <div class="col-desc">${isOwned ? c.desc : 'Đánh bại Boss môn này để mở khóa!'}</div>
        <span class="col-rarity ${isOwned ? 'rarity-' + c.rarity : 'rarity-locked'}">
          ${isOwned ? c.rarityLabel : '🔒 Chưa mở'}
        </span>
      </div>`;
  }).join('');
}

// ============================================================
// ĐIỀU HƯỚNG: TRANG CHỦ → CHỌN MÔN
// ============================================================
const SUBJECTS = [
  { id:'math',    icon:'🔢', name:'Toán Học',   desc:'Số học, lũy thừa, đại số',         color:'blue',   locked:false },
  { id:'physics', icon:'⚡', name:'Vật Lý',     desc:'Định luật Ohm, cơ học, quang',     color:'orange', locked:false },
  { id:'chem',    icon:'🧪', name:'Hóa Học',    desc:'Phân tử, phản ứng, công thức',     color:'green',  locked:false },
  { id:'english', icon:'🔤', name:'Tiếng Anh',  desc:'Từ vựng, ngữ pháp, phát âm',      color:'purple', locked:true  },
  { id:'history', icon:'📜', name:'Lịch Sử',    desc:'Sự kiện, nhân vật, mốc thời gian', color:'red',    locked:true  },
];

function showSubjects() {
  renderSubjects();
  showScreen('subject-screen');
}
function renderSubjects() {
  const grid = document.getElementById('subject-grid');
  grid.innerHTML = SUBJECTS.map((s, i) => `
    <div class="subj-card ${s.locked ? 'locked' : ''}"
         data-color="${s.color}"
         style="animation-delay:${i * 0.07}s"
         onclick="${s.locked ? '' : `pickSubject('${s.id}')`}">
      <span class="subj-icon">${s.icon}</span>
      <div class="subj-name">${s.name}</div>
      <div class="subj-desc">${s.desc}</div>
      <span class="subj-badge ${s.locked ? 'badge-locked' : 'badge-open'}">
        ${s.locked ? '🔒 Chưa mở' : '✅ Sẵn sàng'}
      </span>
      ${s.locked ? '<div class="lock-overlay">🔒</div>' : ''}
    </div>
  `).join('');
}

// Chọn môn → load câu hỏi → vào battle
function pickSubject(id) {
  currentSubject = id;
  Qs = SUBJECT_QS[id];   // load câu hỏi của môn được chọn
  startGame();             // gọi nguyên battle engine gốc
}

// ============================================================
// TẠO PARTICLES NỀN
// ============================================================
(function() {
  const c = document.getElementById('particles');
  const clrs = ['#00f5ff','#bf5af2','#ff9500','#32d74b','#ff6644'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random()*100}vw;
      width:${Math.random()*4+2}px;
      height:${Math.random()*4+2}px;
      background:${clrs[i%clrs.length]};
      animation-duration:${Math.random()*10+7}s;
      animation-delay:${Math.random()*9}s;
      --dx:${Math.random()*80-40}px;
    `;
    c.appendChild(p);
  }
})();

/*
=================================================================
PHẦN MÔ PHỎNG TÍCH HỢP AI — PHIÊN BẢN NÂNG CAO
=================================================================

Trong phiên bản nâng cao, hệ thống sẽ tích hợp AI để:

1. TỰ SINH CÂU HỎI THEO TRÌNH ĐỘ (Adaptive Question Generation):
   - Kết nối API Claude / GPT-4 để sinh câu hỏi động theo từng chủ đề
   - Sử dụng Item Response Theory (IRT) để đo lường năng lực người học
   - Đảm bảo câu hỏi không lặp lại, đa dạng về hình thức và độ khó

2. PHÂN TÍCH LỊCH SỬ TRẢ LỜI (Learning Analytics):
   - Lưu log chi tiết: câu nào đúng/sai, thời gian phản hồi từng câu
   - Xây dựng "Knowledge Map" cá nhân hoá cho từng người học
   - Phát hiện điểm yếu → tự động tạo bài ôn tập có mục tiêu

3. ĐIỀU CHỈNH ĐỘ KHÓ ĐỘNG (Adaptive Difficulty):
   - Trả lời đúng liên tiếp → tự động tăng độ khó câu tiếp theo
   - Dùng mô hình Bayesian Knowledge Tracing để ước tính knowledge state

4. TẠO MEME CÁ NHÂN HÓA (Personalized Meme Generation):
   - AI phân tích "phong cách học" của người chơi
   - Tích hợp Stable Diffusion / DALL-E để tạo hình meme độc đáo
   - Cho phép chia sẻ Thẻ Meme lên mạng xã hội

=================================================================
*/