/* ═══════════════════════════════════════════════════
   TFC — TORINO FOOTBALL CUP · script.js
   ═══════════════════════════════════════════════════ */

'use strict';

/* ─────────── SQUADRE ─────────── */
const TEAMS = [
  { id:1,  name:'PRIMO LEVI', short:'GFC', logo:'STEMMA LEVI.jpg' },
  { id:2,  name:'CURIE VITTORINI', short:'MU', logo:'STEMMA VITTORINI.jpg' },
  { id:3,  name:'NATTA', short:'SS', logo:'STEMMA NATTA.jpg' },
  { id:4,  name:'PLANA', short:'VAN', logo:'STEMMA PLANA.jpg' },
  { id:5,  name:'MAJORANA TORINO', short:'PN', logo:'STEMMA MAJORANA.jpg' },
  { id:6,  name:'SOMMEILLER', short:'CR', logo:'STEMMA SOMMEILLER.jpg' },
  { id:7,  name:'MAJORANA MONCALIERI', short:'LC', logo:'STEMMA MAJORANA MONCALIERI.jpg' },
  { id:8,  name:'D AZEGLIO', short:'BB', logo:'STEMMA D_AZEGLIO_.png' },
  { id:9,  name:'CAIROLI', short:'BP', logo:'STEMMA CAIROLI_.jpg' },
  { id:10, name:'SAFA', short:'AUR', logo:'STEMMA SAFA.jpg' },
  { id:11, name:'COLOMBATTO', short:'RP', logo:'STEMMA COLOMBATTO.jpg' },
  { id:12, name:'EINSTEIN', short:'FU', logo:'STEMMA EINSTEIN.jpg' },
];

/* ─────────── PARTITE ─────────── */
// status: 'done' | 'upcoming'
// result per ogni partita è dal punto di vista NEUTRO
const MATCHES = [
  /* ── GIORNATA 1 ── */
  { round:1, date:'2026-04-11', home:10,  away:5,  homeGoals:0, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-11', home:1,  away:4,  homeGoals:3, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-12', home:6,  away:11,  homeGoals:3, awayGoals:2, status:'done' },
  { round:1, date:'2026-04-12', home:9,  away:2, homeGoals:2, awayGoals:5, status:'done' },
  
  /* ── GIORNATA 2 ── */
  { round:2, date:'2026-04-18', home:5,  away:1,  homeGoals:0, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:3,  away:6,  homeGoals:4, awayGoals:0, status:'done' },
  { round:2, date:'2026-04-19', home:2,  away:7,  homeGoals:1, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:11, away:4,  homeGoals:0, awayGoals:4, status:'done' },
  { round:2, date:'2026-04-19', home:8, away:9,  homeGoals:1, awayGoals:1, status:'done' },


  /* ── GIORNATA 3 ── */
  { round:3, date:'2026-04-25', home:7,  away:3,  homeGoals:1, awayGoals:1, status:'done' },
  { round:3, date:'2026-04-25', home:12,  away:9,  homeGoals:2, awayGoals:3, status:'done' },
  { round:3, date:'2026-04-25', home:10,  away:4, homeGoals:0, awayGoals:1, status:'done' },
  

  /* ── GIORNATA 4 ── */
  { round:4, date:'2026-05-02', home:8,  away:3,  homeGoals:1, awayGoals:6, status:'done' },
  { round:4, date:'2026-05-02', home:2,  away:5,  homeGoals:2, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-02', home:12,  away:10,  homeGoals:5, awayGoals:0, status:'done' },
  { round:4, date:'2026-05-03', home:12, away:7,  homeGoals:0, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-03', home:6, away:1,  homeGoals:1, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-04', home:12, away:8,  homeGoals:2, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-04', home:9, away:11,  homeGoals:0, awayGoals:1, status:'done' },

  /* ── GIORNATA 5 ── */
  { round:5, date:'2026-05-09', home:5,  away:7, homeGoals:0, awayGoals:2, status:'done' },
  { round:5, date:'2026-05-09', home:1,  away:10,  homeGoals:11, awayGoals:0, status:'done' },
  { round:5, date:'2026-05-10', home:6,  away:8,  homeGoals:9, awayGoals:1, status:'done' },
  { round:5, date:'2026-05-10', home:4,  away:2, homeGoals:0, awayGoals:0, status:'done' },
  { round:5, date:'2026-05-11', home:11,  away:3,  homeGoals:1, awayGoals:0, status:'done' },
  


  /* ── GIORNATA 6 ── 
  { round:6, date:'2025-03-22', home:1,  away:3,  homeGoals:2, awayGoals:1, status:'done' },
  { round:6, date:'2025-03-22', home:4,  away:9,  homeGoals:3, awayGoals:0, status:'done' },
  { round:6, date:'2025-03-22', home:6,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:6, date:'2025-03-22', home:7,  away:5,  homeGoals:0, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:10, away:2,  homeGoals:1, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:11, away:8,  homeGoals:0, awayGoals:2, status:'done' },
*/

  /* ── GIORNATA 7 ── 
  { round:7, date:'2025-04-05', home:2,  away:12, homeGoals:3, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:3,  away:4,  homeGoals:2, awayGoals:0, status:'done' },
  { round:7, date:'2025-04-05', home:5,  away:1,  homeGoals:1, awayGoals:2, status:'done' },
  { round:7, date:'2025-04-05', home:8,  away:6,  homeGoals:2, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:9,  away:10, homeGoals:0, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:11, away:7,  homeGoals:1, awayGoals:1, status:'done' },
*/


  /* ── GIORNATA 8 ── 
  { round:8, date:'2025-04-12', home:1,  away:6,  homeGoals:3, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:4,  away:5,  homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:7,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:8,  away:3,  homeGoals:0, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:10, away:11, homeGoals:2, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:2,  away:9,  homeGoals:1, awayGoals:0, status:'done' },
*/


  /* ── GIORNATA 9 — IN CORSO ── 
  { round:9, date:'2025-05-10', home:3,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:5,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:6,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:9,  away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:11, away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:7,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 10 ── 
  { round:10, date:'2025-05-17', home:1,  away:9,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:2,  away:7,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:4,  away:11, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:5,  away:6,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:8,  away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:3,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 11 — ULTIMA ── 
  { round:11, date:'2025-05-24', home:6,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:7,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:9,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:10, away:5,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:11, away:3,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:12, away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  */
];
/* ─────────── CALENDARIO PLAYOFF ─────────── */
const PLAYOFF_MATCHES = [
  { phase:'Quarti', code:'Q1', date:'2026-05-16', homeSeed:1, awaySeed:8, homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Quarti', code:'Q2', date:'2026-05-16', homeSeed:4, awaySeed:5, homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Quarti', code:'Q3', date:'2026-05-17', homeSeed:2, awaySeed:7, homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Quarti', code:'Q4', date:'2026-05-17', homeSeed:3, awaySeed:6, homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Semifinali', code:'S1', date:'2026-05-23', homeLabel:'Vincente Q1', awayLabel:'Vincente Q2', homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Semifinali', code:'S2', date:'2026-05-23', homeLabel:'Vincente Q3', awayLabel:'Vincente Q4', homeGoals:null, awayGoals:null, status:'upcoming' },
  { phase:'Finale', code:'F', date:'2026-05-24', homeLabel:'Vincente S1', awayLabel:'Vincente S2', homeGoals:null, awayGoals:null, status:'upcoming' },
];

/* ─────────── MARCATORI ─────────── */
const SCORERS = [
  { name: "CIOCAN", team: "MAJORANA TORINO", goals: 1 },
  { name: "ABELA", team: "PRIMO LEVI", goals: 4 },
  { name: "COCO", team: "PRIMO LEVI", goals: 2 },
  { name: "PREGNOLATO", team: "PRIMO LEVI", goals: 2 },
  { name: "DONATO", team: "PLANA", goals: 3 },
  { name: "DE LUCA", team: "SOMMEILLER", goals: 2 },
  { name: "SANSEVIERO", team: "SOMMEILLER", goals: 1 },
  { name: "DI TANNO F.", team: "SOMMEILLER", goals: 1 },
  { name: "TUCCI", team: "COLOMBATTO", goals: 1 },
  { name: "CASTALDI", team: "COLOMBATTO", goals: 1 },
  { name: "FUKUDA", team: "CURIE VITTORINI", goals: 1 },
  { name: "DEHARI", team: "CURIE VITTORINI", goals: 3 },
  { name: "GUZMAN", team: "CURIE VITTORINI", goals: 4 },
  { name: "LIUZZI", team: "CAIROLI", goals: 1 },
  { name: "BEGGI", team: "CAIROLI", goals: 1 },
  { name: "GRASSO", team: "NATTA", goals: 3 },
  { name: "LOMARTIRE", team: "NATTA", goals: 2 },
  { name: "ALESSIO", team: "NATTA", goals: 2 },
  { name: "DI CAPUA", team: "MAJORANA MONCALIERI", goals: 1 },
  { name: "STRATOTI", team: "CAIROLI", goals: 1 },
  { name: "SUPPO", team: "D AZEGLIO", goals: 1 },
  { name: "BABA HAY", team: "PLANA", goals: 2 },
  { name: "SEVERINA", team: "PLANA", goals: 1 },
  { name: "NEGRI", team: "MAJORANA MONCALIERI", goals: 3 },
  { name: "TUSHA", team: "CAIROLI", goals: 2 },
  { name: "BRESHAK", team: "CAIROLI", goals: 1 },
  { name: "CANETTO", team: "EINSTEIN", goals: 4 },   
  { name: "PAOLINO", team: "D AZEGLIO", goals: 1 },
  { name: "COSTA", team: "NATTA", goals: 2 },
  { name: "LOCURATOLO", team: "NATTA", goals: 1 },
  { name: "FILIPPONE", team: "NATTA", goals: 1 },
  { name: "CHIECHIO", team: "EINSTEIN", goals: 3 },
  { name: "CAVALLARO", team: "EINSTEIN", goals: 1 },
  { name: "SERRA", team: "MAJORANA TORINO", goals: 1 },
  { name: "SQUILLARO", team: "MAJORANA MONCALIERI", goals: 1 },
  { name: "CALAMITA", team: "MAJORANA MONCALIERI", goals: 2 },
  { name: "CANTELE", team: "SOMMEILLER", goals: 6 },
  { name: "CASAZZA", team: "SOMMEILLER", goals: 2 },
  { name: "VITELLI", team: "EINSTEIN", goals: 1 },
  { name: "MUFFO", team: "D AZEGLIO", goals: 1 },
  { name: "PILLON", team: "D AZEGLIO", goals: 1 },
  { name: "BOFFANO", team: "SOMMEILLER", goals: 1 },
  { name: "DI MASCIO", team: "D AZEGLIO", goals: 1 },
  { name: "SCIARROTTA", team: "COLOMBATTO", goals: 1 },
  { name: "RUGGIERO", team: "PRIMO LEVI", goals: 2 },
  { name: "GRISAFI", team: "PRIMO LEVI", goals: 2 },
  { name: "NOVARESIO", team: "PRIMO LEVI", goals: 2 },
  { name: "MACRI", team: "PRIMO LEVI", goals: 1 },
  { name: "ABBRACCIAVENTO", team: "PRIMO LEVI", goals: 1 },
  { name: "GAZZERI", team: "COLOMBATTO", goals: 1 }
    
  
 

  
 
];

/* ─────────── NUOVE FUNZIONI: MARCATORI E QUICK STATS ─────────── */
function renderScorers(searchTerm = '') {
  const container = document.getElementById('scorers-list');
  if(!container) return;
  const normalizedSearch = searchTerm.trim().toLowerCase();
  
  // Ordiniamo per gol (dal più alto al più basso)
  const sortedScorers = [...SCORERS]
    .sort((a,b) => b.goals - a.goals)
    .filter(s => {
      if (!normalizedSearch) return true;
      return s.name.toLowerCase().includes(normalizedSearch) ||
        s.team.toLowerCase().includes(normalizedSearch);
    });

  if (!sortedScorers.length) {
    container.innerHTML = `
      <div class="py-4 text-center text-white-50 small">
        Nessun marcatore trovato
      </div>
    `;
    return;
  }

  container.innerHTML = sortedScorers.map((s, index) => {
    const position = index + 1;
    let medalIcon = '';
    let medalClass = '';

    // Logica Medaglie per i primi 3
    if (position === 1) {
        medalIcon = '<i class="bi bi-trophy-fill medal-1"></i> ';
        medalClass = 'medal-1';
    } else if (position === 2) {
        medalIcon = '<i class="bi bi-trophy-fill medal-2"></i> ';
        medalClass = 'medal-2';
    } else if (position === 3) {
        medalIcon = '<i class="bi bi-trophy-fill medal-3"></i> ';
        medalClass = 'medal-3';
    } else {
        medalIcon = `<span class="text-white">${position}</span>`;
    }

    return `
      <div class="d-flex justify-content-between align-items-center mb-2 pb-2" style="border-bottom: 1px solid var(--tfc-border)">
        <div class="d-flex align-items-center">
          <div class="scorer-rank me-2 text-center">${medalIcon}</div>
          <div>
            <div class="fw-bold small ${medalClass}">${s.name}</div>
<div style="font-size:0.7rem;color:white;display:flex;align-items:center;gap:6px;">
  <img 
    src="${TEAMS.find(t => t.name === s.team)?.logo || ''}" 
    style="width:25px;height:20px;border-radius:50%;object-fit:cover;background:#111;">
  ${s.team}
</div>
          </div>
        </div>
        <div class="pts-badge" style="font-size: 0.8rem;">${s.goals} GOL</div>
      </div>
    `;
  }).join('');
}

function initScorerSearch() {
  const searchInput = document.getElementById('scorer-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    renderScorers(searchInput.value);
  });
}

function renderQuickStats() {
  const container = document.getElementById('quick-stats');
  if(!container) return;
  
  const doneMatches = MATCHES.filter(m => m.status === 'done');
  const totalGoals = doneMatches.reduce((acc, m) => acc + (m.homeGoals || 0) + (m.awayGoals || 0), 0);
  const avgGoals = doneMatches.length ? (totalGoals / doneMatches.length).toFixed(1) : 0;

  const stats = [
    { label: 'GOL TOTALI', value: totalGoals, icon: 'bi-lightning-fill', color: 'var(--tfc-gold)' },
    { label: 'MEDIA GOL', value: avgGoals, icon: 'bi-calculator', color: 'var(--tfc-green)' },
    { label: 'PARTITE', value: doneMatches.length, icon: 'bi-calendar-check', color: '#fff' }
  ];

  container.innerHTML = stats.map(s => `
    <div class="col-md-4">
      <div class="tfc-card p-3 text-center h-100">
        <i class="bi ${s.icon} mb-2" style="font-size: 1.5rem; color: ${s.color}"></i>
        <div class="h3 fw-bold mb-0" style="font-family: 'Bebas Neue'">${s.value}</div>
        <div class="small text-white fw-bold" style="letter-spacing: 1px;">${s.label}</div>
      </div>
    </div>
  `).join('');
}






/* ─────────── HELPERS ─────────── */
const teamById = id => TEAMS.find(t => t.id === id);

function fmtDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('it-IT', { day:'2-digit', month:'short', year:'numeric' });
}

function calcStandings() {
  const stats = {};
  TEAMS.forEach(t => {
    stats[t.id] = { id:t.id, name:t.name, G:0, V:0, P:0, S:0, GF:0, GS:0, pts:0, form:[] };
  });

  MATCHES.filter(m => m.status === 'done').forEach(m => {
    const h = stats[m.home], a = stats[m.away];
    h.G++; a.G++;
    h.GF += m.homeGoals; h.GS += m.awayGoals;
    a.GF += m.awayGoals; a.GS += m.homeGoals;
    if (m.homeGoals > m.awayGoals) {
      h.V++; h.pts+=3; h.form.push('W');
      a.S++;            a.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      a.V++; a.pts+=3; a.form.push('W');
      h.S++;            h.form.push('L');
    } else {
      h.P++; h.pts+=1; h.form.push('D');
      a.P++; a.pts+=1; a.form.push('D');
    }
  });

  return Object.values(stats).sort((a,b) =>
    b.pts - a.pts || (b.GF-b.GS) - (a.GF-a.GS) || b.GF - a.GF
  );
}

function formDots(form) {
  return form.slice(-5).map(r => `<span class="form-dot ${r}" title="${r}"></span>`).join('');
}

const PREDICTION_STORAGE_KEY = 'tfcPredictionVotesV1';
let predictionScorerSearch = '';

function getPredictionCards() {
  const playoffTeams = calcStandings().slice(0, 8).map(s => {
    const team = teamById(s.id);
    return {
      id: `team-${s.id}`,
      label: s.name,
      sub: `${s.pts} punti nel girone`,
      logo: team?.logo || ''
    };
  });

  const scorerOptions = [...SCORERS]
    .sort((a,b) => b.goals - a.goals)
    .map(s => ({
      id: `scorer-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      label: s.name,
      sub: `${s.team} - ${s.goals} gol`,
      team: s.team
    }));

  return [
    { id: 'winner', title: 'Chi vince il torneo?', icon: 'bi-trophy-fill', options: playoffTeams },
    { id: 'finalist', title: 'Chi arriva in finale?', icon: 'bi-stars', options: playoffTeams },
    { id: 'topscorer', title: 'Capocannoniere finale', icon: 'bi-fire', options: scorerOptions }
  ];
}

function loadPredictionState() {
  try {
    return JSON.parse(localStorage.getItem(PREDICTION_STORAGE_KEY)) || { votes: {}, picks: {} };
  } catch (error) {
    return { votes: {}, picks: {} };
  }
}

function savePredictionState(state) {
  localStorage.setItem(PREDICTION_STORAGE_KEY, JSON.stringify(state));
}

function renderPredictions() {
  const grid = document.getElementById('predictionGrid');
  if (!grid) return;

  const state = loadPredictionState();

  grid.innerHTML = getPredictionCards().map(card => {
    const votes = state.votes[card.id] || {};
    const total = Object.values(votes).reduce((sum, value) => sum + value, 0);
    const normalizedSearch = predictionScorerSearch.trim().toLowerCase();
    const visibleOptions = card.id === 'topscorer' && normalizedSearch
      ? card.options.filter(option =>
          option.label.toLowerCase().includes(normalizedSearch) ||
          option.team.toLowerCase().includes(normalizedSearch)
        )
      : card.options;
    const optionOrder = new Map(card.options.map((option, index) => [option.id, index]));
    const sortedOptions = [...visibleOptions].sort((a, b) => {
      const votesA = votes[a.id] || 0;
      const votesB = votes[b.id] || 0;
      return votesB - votesA || optionOrder.get(a.id) - optionOrder.get(b.id);
    });

    const searchHtml = card.id === 'topscorer'
      ? `
        <div class="prediction-search px-2 pt-2">
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-search"></i></span>
            <input id="prediction-scorer-search" type="search" class="form-control" placeholder="Cerca marcatore o squadra" value="${predictionScorerSearch}">
          </div>
        </div>
      `
      : '';
    const optionsClass = card.id === 'topscorer' ? 'prediction-options scrollable' : 'prediction-options';

    const optionsHtml = sortedOptions.map(option => {
      const voteCount = votes[option.id] || 0;
      const percent = total ? Math.round((voteCount / total) * 100) : 0;
      const activeClass = state.picks[card.id] === option.id ? ' active' : '';
      const logoHtml = option.logo
        ? `<img src="${option.logo}" alt="" style="width:24px;height:24px;border-radius:50%;object-fit:cover;background:#111;margin-right:0.45rem;">`
        : '';

      return `
        <button class="prediction-option${activeClass}" type="button" data-prediction="${card.id}" data-option="${option.id}">
          <div class="prediction-option-main">
            <span>${logoHtml}${option.label}</span>
            <span>${voteCount} voti - ${percent}%</span>
          </div>
          <div class="prediction-option-sub">${option.sub}</div>
          <div class="prediction-bar">
            <div class="prediction-bar-fill" style="width:${percent}%"></div>
          </div>
        </button>
      `;
    }).join('');

    const emptyHtml = !visibleOptions.length
      ? '<div class="py-4 text-center text-white-50 small">Nessun marcatore trovato</div>'
      : '';

    return `
      <div class="col-lg-4">
        <div class="prediction-card">
          <div class="prediction-card-head">
            <h5 class="prediction-card-title"><i class="bi ${card.icon} text-gold me-2"></i>${card.title}</h5>
            <div class="prediction-total">${total} voti</div>
          </div>
          ${searchHtml}
          <div class="${optionsClass}">${optionsHtml}${emptyHtml}</div>
        </div>
      </div>
    `;
  }).join('');
}

function votePrediction(cardId, optionId) {
  const state = loadPredictionState();
  state.votes[cardId] = state.votes[cardId] || {};

  const previousOption = state.picks[cardId];
  if (previousOption === optionId) return;

  if (previousOption && state.votes[cardId][previousOption]) {
    state.votes[cardId][previousOption]--;
  }

  state.votes[cardId][optionId] = (state.votes[cardId][optionId] || 0) + 1;
  state.picks[cardId] = optionId;

  savePredictionState(state);
  renderPredictions();
}

function initPredictionVotes() {
  const grid = document.getElementById('predictionGrid');
  if (!grid) return;

  grid.addEventListener('click', event => {
    const button = event.target.closest('.prediction-option');
    if (!button) return;
    votePrediction(button.dataset.prediction, button.dataset.option);
  });

  grid.addEventListener('input', event => {
    if (event.target.id !== 'prediction-scorer-search') return;
    predictionScorerSearch = event.target.value;
    renderPredictions();
    const searchInput = document.getElementById('prediction-scorer-search');
    if (searchInput) {
      searchInput.focus();
      searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
    }
  });
}

/* ─────────── CLASSIFICA ─────────── */
function renderRanking() {
  const standings = calcStandings();
  const tbody = document.getElementById('rankingBody');
  tbody.innerHTML = '';

  standings.forEach((s, i) => {
    const pos = i + 1;
    let numClass = 'rank-num';
    if (pos === 1) numClass += ' gold';
    else if (pos === 2) numClass += ' silver';
    else if (pos === 3) numClass += ' bronze';

    let rowClass = '';
    if (pos <= 8) rowClass = 'zone-playoff';
    if (pos >= 9) rowClass = 'zone-retro';

    const dr = s.GF - s.GS;
    tbody.innerHTML += `
      <tr class="${rowClass}">
        <td><div class="${numClass}">${pos}</div></td>
       <td>
  <div style="display:flex; align-items:center; gap:10px;">
 <img 
  src="${teamById(s.id).logo}" 
  alt="${s.name}" 
  style="
    width:55px;
    height:55px;
    object-fit:contain;
    border-radius:50%;
    background:#111;
  "
>
    <span class="team-name">${s.name}</span>
  </div>
</td>
        <td>${s.G}</td>
        <td>${s.V}</td>
        <td>${s.P}</td>
        <td>${s.S}</td>
        <td>${s.GF}</td>
        <td>${s.GS}</td>
        <td style="color:${dr>0?'var(--tfc-green)':dr<0?'var(--tfc-accent)':'#aaa'}">${dr>0?'+':''}${dr}</td>
        <td><span class="pts-badge">${s.pts}</span></td>
        <td>${formDots(s.form)}</td>
      </tr>`;
  });
}

/* ─────────── CALENDARIO ─────────── 
function renderOldCalendar() {
  const upcoming = MATCHES.filter(m => m.status === 'upcoming');
  const rounds = [...new Set(upcoming.map(m => m.round))].sort((a,b)=>a-b);
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';

  rounds.forEach(round => {
    const matches = upcoming.filter(m => m.round === round);
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    col.innerHTML = `
      <div class="tfc-card h-100">
        <div class="tfc-card-header">
          <i class="bi bi-calendar-event"></i>
          <h5>GIORNATA ${round}</h5>
          <span class="ms-auto match-date-badge">${fmtDate(matches[0].date)}</span>
        </div>
        <div>
          ${matches.map(m => `
            <div class="match-item">
              <div class="match-team home">${teamById(m.home).name}</div>
              <div class="match-score upcoming">vs</div>
              <div class="match-team away">${teamById(m.away).name}</div>
            </div>`).join('')}
        </div>
      </div>`;
    grid.appendChild(col);
  });

  if (rounds.length === 0) {
    grid.innerHTML = `<div class="col"><p class="text-muted text-center py-4"><i class="bi bi-check-all me-2"></i>Tutte le partite sono state disputate!</p></div>`;
  }
}
 */
/* ─────────── RISULTATI ─────────── */
function getPlayoffSide(match, side, standings) {
  const seedKey = side === 'home' ? 'homeSeed' : 'awaySeed';
  const teamKey = side === 'home' ? 'home' : 'away';
  const labelKey = side === 'home' ? 'homeLabel' : 'awayLabel';

  if (match[teamKey]) {
    const team = teamById(match[teamKey]);
    return { name: team.name, logo: team.logo };
  }

  if (match[seedKey]) {
    const seededTeam = standings[match[seedKey] - 1];
    if (seededTeam) {
      const team = teamById(seededTeam.id);
      return { name: `${match[seedKey]}^ ${team.name}`, logo: team.logo };
    }
  }

  return { name: match[labelKey] || 'Da definire', logo: '' };
}

function renderCalendar() {
  const grid = document.getElementById('calendarGrid');
  if (!grid) return;

  const standings = calcStandings();
  const phases = ['Quarti', 'Semifinali', 'Finale'];

  grid.innerHTML = phases.map(phase => {
    const matches = PLAYOFF_MATCHES.filter(m => m.phase === phase);
    const colClass = phase === 'Finale' ? 'col-lg-12' : 'col-lg-6';

    return `
      <div class="${colClass}">
        <div class="playoff-phase-title">
          <i class="bi bi-diagram-3-fill"></i>
          <span>${phase}</span>
        </div>
        <div class="row g-3">
          ${matches.map(match => {
            const home = getPlayoffSide(match, 'home', standings);
            const away = getPlayoffSide(match, 'away', standings);
            const score = match.status === 'done'
              ? `${match.homeGoals} - ${match.awayGoals}`
              : 'VS';

            return `
              <div class="${phase === 'Finale' ? 'col-md-6 mx-auto' : 'col-12'}">
                <div class="tfc-card playoff-match p-3">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="playoff-code">${match.code}</div>
                    <div class="match-date-badge">${fmtDate(match.date)}</div>
                  </div>
                  <div class="d-flex align-items-center justify-content-between gap-3">
                    <div class="playoff-team">
                      ${home.logo ? `<img src="${home.logo}" alt="${home.name}">` : ''}
                      <span class="playoff-team-name">${home.name}</span>
                    </div>
                    <div class="playoff-score">${score}</div>
                    <div class="playoff-team justify-content-end text-end">
                      <span class="playoff-team-name">${away.name}</span>
                      ${away.logo ? `<img src="${away.logo}" alt="${away.name}">` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function renderResults() {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);

  // Build tabs
  const tabsEl = document.getElementById('resultTabs');
  // Clear and re-add
  tabsEl.innerHTML = `<li class="nav-item"><button class="nav-link active" data-round="all">Tutti</button></li>`;
  rounds.forEach(r => {
    tabsEl.innerHTML += `<li class="nav-item"><button class="nav-link" data-round="${r}">G${r}</button></li>`;
  });

  tabsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
      tabsEl.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      displayResults(this.dataset.round === 'all' ? null : +this.dataset.round);
    });
  });

  displayResults(null);
}

function displayResults(filterRound) {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);
  const container = document.getElementById('resultsContainer');
  container.innerHTML = '';

  const toShow = filterRound ? [filterRound] : rounds;

  toShow.forEach(round => {
    const matches = done.filter(m => m.round === round);
    container.innerHTML += `<div class="giornata-label">Giornata ${round} · ${fmtDate(matches[0].date)}</div>`;
    matches.forEach(m => {
      const homeWin = m.homeGoals > m.awayGoals;
      const awayWin = m.awayGoals > m.homeGoals;
      const draw    = m.homeGoals === m.awayGoals;

      container.innerHTML += `
        <div class="match-item">
          <div class="match-team home" style="color:${homeWin?'#fff':'#aaa'}; display:flex; align-items:center; justify-content:flex-end; gap:8px;">
  <span>${teamById(m.home).name}</span>
  <img src="${teamById(m.home).logo}" 
       style="width:34px;height:34px;object-fit:cover;border-radius:50%;background:#111;">
</div>
          <div class="text-center" style="min-width:80px">
            <div class="match-score">${m.homeGoals} - ${m.awayGoals}</div>
            <div class="mt-1">
              ${homeWin?'<span class="result-pill W">V</span><span class="result-pill L ms-1">S</span>':''}
              ${awayWin?'<span class="result-pill L">S</span><span class="result-pill W ms-1">V</span>':''}
              ${draw?'<span class="result-pill D">P</span><span class="result-pill D ms-1">P</span>':''}
            </div>
          </div>
         <div class="match-team away" style="color:${awayWin?'#fff':'#aaa'}; display:flex; align-items:center; gap:8px;">
  <img src="${teamById(m.away).logo}" 
       style="width:34px;height:34px;object-fit:cover;border-radius:50%;background:#111;">
  <span>${teamById(m.away).name}</span>
</div>
        </div>`;
    });
  });

  if (container.innerHTML === '') {
    container.innerHTML = `<p class="text-white text-center py-4">Nessun risultato disponibile.</p>`;
  }
}

/* ─────────── NAV ACTIVE LINK ─────────── */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('#mainNav .nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`#mainNav a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));

  // Smooth scroll
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior:'smooth' });
    });
  });
}

/* ─────────── INIT ─────────── */



/* ─────────── GRAFICO E CLASSIFICA LIVE ─────────── */
/* ─────────── GRAFICO E CLASSIFICA LIVE ─────────── */
let tfcChartInstance;

const COLORS = [
  '#C8A84B', '#e63946', '#2dc653', '#4895ef', '#f4a261', 
  '#9b59b6', '#1abc9c', '#e67e22', '#d63384', '#6c757d', 
  '#a2d2ff', '#ccff33'
];

function initTfcChart() {
  const standings = calcStandings(); 
  const labels = ['Inizio', 'G1', 'G2', 'G3', 'G4','G5'];

  const datasets = TEAMS.map((team, index) => {
    let cumulativePoints = 0;
    const data = [0]; 

    for (let r = 1; r <= 5; r++) {
      const match = MATCHES.find(m => m.round === r && (m.home === team.id || m.away === team.id) && m.status === 'done');
      if (match) {
        if (match.home === team.id) {
          cumulativePoints += (match.homeGoals > match.awayGoals) ? 3 : (match.homeGoals === match.awayGoals ? 1 : 0);
        } else {
          cumulativePoints += (match.awayGoals > match.homeGoals) ? 3 : (match.homeGoals === match.awayGoals ? 1 : 0);
        }
      }
      data.push(cumulativePoints);
    }

    return {
      label: team.name,
      data: data,
      borderColor: COLORS[index % COLORS.length],
      backgroundColor: COLORS[index % COLORS.length],
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 3,
      hidden: false 
    };
  });

  const ctx = document.getElementById('tfcChart').getContext('2d');
  tfcChartInstance = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { color: '#aaa', font: { size: 10 }, usePointStyle: true }
        }
      },
      scales: {
        y: { grid: { color: '#2a2a2a' }, ticks: { color: '#666' }, beginAtZero: true },
        x: { grid: { display: false }, ticks: { color: '#666' } }
      }
    }
  });

  renderLiveRanking(standings);
}

// CORREZIONE QUI: Aggiunto 'e' come parametro per evitare la linea su 'event'
function filterChart(type, e) {
  const standings = calcStandings();
  const top5Ids = standings.slice(0, 5).map(s => s.id);
  const bottom5Ids = standings.slice(-5).map(s => s.id);

  tfcChartInstance.data.datasets.forEach((dataset) => {
    const team = TEAMS.find(t => t.name === dataset.label);
    if (type === 'all') dataset.hidden = false;
    else if (type === 'top5') dataset.hidden = !top5Ids.includes(team.id);
    else if (type === 'bottom5') dataset.hidden = !bottom5Ids.includes(team.id);
  });
  
  tfcChartInstance.update();
  
  // Update active button UI 
  // CORREZIONE: Usiamo l'ID corretto della sezione senza spazi
  const container = document.getElementById('grafico-andamento');
  if (container) {
    container.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
  }
  
  // Usiamo 'e.target' invece di 'event.target'
  if (e && e.target) {
    e.target.classList.add('active');
  }
}

function renderLiveRanking(standings) {
  const container = document.getElementById('liveRankingContainer');
  if(!container) return;
  container.innerHTML = '';
  
  standings.forEach((s, i) => {
    const maxPts = standings[0].pts || 1;
    const width = (s.pts / maxPts) * 100;
    const color = COLORS[(s.id - 1) % COLORS.length];

    container.innerHTML += `
      <div class="mb-3">
        <div class="d-flex justify-content-between small mb-1">
          <span><strong class="text-gold me-2">${i+1}</strong> ${s.name}</span>
          <span class="fw-bold">${s.pts}</span>
        </div>
        <div class="progress" style="height: 6px; background: #1a1a1a; border-radius: 10px;">
          <div class="progress-bar" style="width: ${width}%; background-color: ${color}; transition: width 1s ease;"></div>
        </div>
      </div>
    `;
  });
}

/* ─────────── INIT GENERALE ─────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderRanking();
  renderCalendar();
  renderResults();
  initNavHighlight();
  initTfcChart(); 
  // AGGIUNGI QUESTE DUE RIGHE QUI:
  renderScorers();
  initScorerSearch();
  renderQuickStats();
  renderPredictions();
  initPredictionVotes();
});
