const STORAGE_KEY = 'futbol_admin_teams_v1';

const DEFAULT_TEAMS = [
  {
    id: 'rma-01',
    name: 'Real Madrid CF',
    shortName: 'RMA',
    league: 'LaLiga',
    country: 'España',
    coach: 'Carlo Ancelotti',
    stadium: 'Santiago Bernabéu',
    founded: 1902,
    playersCount: 25,
    wins: 18,
    draws: 4,
    losses: 2,
    primaryColor: '#ffffff',
    secondaryColor: '#1d4ed8',
    status: 'Activo',
    captains: 'Luka Modrić, Vinícius Jr., Jude Bellingham'
  },
  {
    id: 'bar-02',
    name: 'FC Barcelona',
    shortName: 'BAR',
    league: 'LaLiga',
    country: 'España',
    coach: 'Hansi Flick',
    stadium: 'Spotify Camp Nou',
    founded: 1899,
    playersCount: 26,
    wins: 17,
    draws: 3,
    losses: 4,
    primaryColor: '#a50044',
    secondaryColor: '#004d98',
    status: 'Activo',
    captains: 'Marc-André ter Stegen, Pedri, Lamine Yamal'
  },
  {
    id: 'mci-03',
    name: 'Manchester City',
    shortName: 'MCI',
    league: 'Premier League',
    country: 'Inglaterra',
    coach: 'Pep Guardiola',
    stadium: 'Etihad Stadium',
    founded: 1880,
    playersCount: 24,
    wins: 16,
    draws: 5,
    losses: 3,
    primaryColor: '#6cabdd',
    secondaryColor: '#1c2c5b',
    status: 'Activo',
    captains: 'Kevin De Bruyne, Rodri, Erling Haaland'
  },
  {
    id: 'liv-04',
    name: 'Liverpool FC',
    shortName: 'LIV',
    league: 'Premier League',
    country: 'Inglaterra',
    coach: 'Arne Slot',
    stadium: 'Anfield',
    founded: 1892,
    playersCount: 25,
    wins: 19,
    draws: 4,
    losses: 1,
    primaryColor: '#c8102e',
    secondaryColor: '#f6eb61',
    status: 'Activo',
    captains: 'Virgil van Dijk, Mohamed Salah, Trent Alexander-Arnold'
  },
  {
    id: 'bay-05',
    name: 'FC Bayern Múnich',
    shortName: 'BAY',
    league: 'Bundesliga',
    country: 'Alemania',
    coach: 'Vincent Kompany',
    stadium: 'Allianz Arena',
    founded: 1900,
    playersCount: 27,
    wins: 16,
    draws: 3,
    losses: 3,
    primaryColor: '#dc052d',
    secondaryColor: '#ffffff',
    status: 'Activo',
    captains: 'Manuel Neuer, Joshua Kimmich, Harry Kane'
  },
  {
    id: 'psg-06',
    name: 'Paris Saint-Germain',
    shortName: 'PSG',
    league: 'Ligue 1',
    country: 'Francia',
    coach: 'Luis Enrique',
    stadium: 'Parc des Princes',
    founded: 1970,
    playersCount: 24,
    wins: 15,
    draws: 6,
    losses: 2,
    primaryColor: '#004170',
    secondaryColor: '#da291c',
    status: 'Activo',
    captains: 'Marquinhos, Achraf Hakimi, Ousmane Dembélé'
  },
  {
    id: 'caz-07',
    name: 'Cruz Azul',
    shortName: 'CAZ',
    league: 'Liga MX',
    country: 'México',
    coach: 'Martín Anselmi',
    stadium: 'Estadio Ciudad de los Deportes',
    founded: 1927,
    playersCount: 26,
    wins: 12,
    draws: 5,
    losses: 3,
    primaryColor: '#00519e',
    secondaryColor: '#e30613',
    status: 'Pretemporada',
    captains: 'Ignacio Rivero, Carlos Rodríguez, Kevin Mier'
  },
  {
    id: 'boc-08',
    name: 'CA Boca Juniors',
    shortName: 'BOC',
    league: 'Liga Profesional',
    country: 'Argentina',
    coach: 'Fernando Gago',
    stadium: 'La Bombonera',
    founded: 1905,
    playersCount: 28,
    wins: 11,
    draws: 6,
    losses: 4,
    primaryColor: '#0033a0',
    secondaryColor: '#f3b229',
    status: 'Pretemporada',
    captains: 'Edinson Cavani, Marcos Rojo, Kevin Zenón'
  },
  {
    id: 'pac-09',
    name: 'CF Pachuca',
    shortName: 'PAC',
    league: 'Liga MX',
    country: 'México',
    coach: 'Benjamín Mora',
    stadium: 'Estadio Hidalgo',
    founded: 1892,
    playersCount: 26,
    wins: 6,
    draws: 4,
    losses: 6,
    primaryColor: '#003da5',
    secondaryColor: '#ffffff',
    status: 'Pretemporada',
    captains: 'Carlos Moreno, Oussama Idrissi, Salomón Rondón'
  },
  {
    id: 'ver-10',
    name: 'CD Veracruz',
    shortName: 'VER',
    league: 'Liga MX',
    country: 'México',
    coach: 'Carlos Reinoso',
    stadium: 'Estadio Luis "Pirata" Fuente',
    founded: 1943,
    playersCount: 25,
    wins: 8,
    draws: 4,
    losses: 6,
    primaryColor: '#e30613',
    secondaryColor: '#002b5c',
    status: 'Inactivo',
    captains: 'Luis "Pirata" Fuente, Jorge Comas, Julio Furch'
  }
];

const state = {
  teams: [],
  viewMode: 'grid',
  search: '',
  league: 'all',
  status: 'all',
  sort: 'points-desc',
  pendingConfirmAction: null
};

const els = {
  statTotalTeams: document.getElementById('statTotalTeams'),
  statActiveMeta: document.getElementById('statActiveMeta'),
  statTotalPlayers: document.getElementById('statTotalPlayers'),
  statTotalLeagues: document.getElementById('statTotalLeagues'),
  statLeaderName: document.getElementById('statLeaderName'),
  statLeaderPoints: document.getElementById('statLeaderPoints'),
  searchInput: document.getElementById('searchInput'),
  leagueFilter: document.getElementById('leagueFilter'),
  statusFilter: document.getElementById('statusFilter'),
  sortSelect: document.getElementById('sortSelect'),
  btnViewGrid: document.getElementById('btnViewGrid'),
  btnViewTable: document.getElementById('btnViewTable'),
  teamsGrid: document.getElementById('teamsGrid'),
  teamsTableWrap: document.getElementById('teamsTableWrap'),
  teamsTableBody: document.getElementById('teamsTableBody'),
  emptyState: document.getElementById('emptyState'),
  btnNewTeam: document.getElementById('btnNewTeam'),
  btnEmptyCreate: document.getElementById('btnEmptyCreate'),
  btnResetDemo: document.getElementById('btnResetDemo'),
  teamModal: document.getElementById('teamModal'),
  modalTitle: document.getElementById('modalTitle'),
  teamForm: document.getElementById('teamForm'),
  teamId: document.getElementById('teamId'),
  teamName: document.getElementById('teamName'),
  teamShortName: document.getElementById('teamShortName'),
  teamStatus: document.getElementById('teamStatus'),
  teamLeague: document.getElementById('teamLeague'),
  teamCountry: document.getElementById('teamCountry'),
  teamCoach: document.getElementById('teamCoach'),
  teamStadium: document.getElementById('teamStadium'),
  teamFounded: document.getElementById('teamFounded'),
  teamPlayers: document.getElementById('teamPlayers'),
  teamWins: document.getElementById('teamWins'),
  teamDraws: document.getElementById('teamDraws'),
  teamLosses: document.getElementById('teamLosses'),
  teamPrimaryColor: document.getElementById('teamPrimaryColor'),
  teamSecondaryColor: document.getElementById('teamSecondaryColor'),
  teamCaptains: document.getElementById('teamCaptains'),
  formError: document.getElementById('formError'),
  btnCloseModal: document.getElementById('btnCloseModal'),
  btnCancelModal: document.getElementById('btnCancelModal'),
  confirmModal: document.getElementById('confirmModal'),
  confirmTitle: document.getElementById('confirmTitle'),
  confirmMessage: document.getElementById('confirmMessage'),
  btnCloseConfirm: document.getElementById('btnCloseConfirm'),
  btnCancelConfirm: document.getElementById('btnCancelConfirm'),
  btnAcceptConfirm: document.getElementById('btnAcceptConfirm'),
  toast: document.getElementById('toast')
};

let toastTimer = null;

function cloneDefaultTeams() {
  return DEFAULT_TEAMS.map((team) => ({ ...team }));
}

function loadTeams() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = cloneDefaultTeams();
      saveTeams(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Formato inválido');
    }
    return parsed;
  } catch {
    const fallback = cloneDefaultTeams();
    saveTeams(fallback);
    return fallback;
  }
}

function saveTeams(teams) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
}

function calcPoints(team) {
  return (Number(team.wins) || 0) * 3 + (Number(team.draws) || 0);
}

function calcPlayed(team) {
  return (Number(team.wins) || 0) + (Number(team.draws) || 0) + (Number(team.losses) || 0);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getContrastText(hexColor) {
  const clean = String(hexColor || '#000000').replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0f172a' : '#ffffff';
}

function getStatusClass(status) {
  if (status === 'Activo') return 'badge--active';
  if (status === 'Pretemporada') return 'badge--preseason';
  return 'badge--inactive';
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2600);
}

function updateLeagueOptions() {
  const leagues = Array.from(new Set(state.teams.map((t) => t.league))).sort((a, b) =>
    a.localeCompare(b, 'es')
  );
  const current = state.league;
  els.leagueFilter.innerHTML =
    '<option value="all">Todas las ligas</option>' +
    leagues.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join('');

  if (current === 'all' || leagues.includes(current)) {
    els.leagueFilter.value = current;
  } else {
    state.league = 'all';
    els.leagueFilter.value = 'all';
  }
}

function getFilteredTeams() {
  const query = state.search.trim().toLowerCase();

  const filtered = state.teams.filter((team) => {
    if (state.league !== 'all' && team.league !== state.league) return false;
    if (state.status !== 'all' && team.status !== state.status) return false;
    if (!query) return true;

    const haystack = [
      team.name,
      team.shortName,
      team.league,
      team.country,
      team.coach,
      team.stadium,
      team.captains
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  filtered.sort((a, b) => {
    switch (state.sort) {
      case 'name-asc':
        return a.name.localeCompare(b.name, 'es');
      case 'founded-asc':
        return (Number(a.founded) || 0) - (Number(b.founded) || 0);
      case 'players-desc':
        return (Number(b.playersCount) || 0) - (Number(a.playersCount) || 0);
      case 'points-desc':
      default:
        return calcPoints(b) - calcPoints(a) || a.name.localeCompare(b.name, 'es');
    }
  });

  return filtered;
}

function renderStats() {
  const total = state.teams.length;
  const activeCount = state.teams.filter((t) => t.status === 'Activo').length;
  const totalPlayers = state.teams.reduce((sum, t) => sum + (Number(t.playersCount) || 0), 0);
  const leaguesCount = new Set(state.teams.map((t) => t.league)).size;

  const leader = [...state.teams].sort((a, b) => calcPoints(b) - calcPoints(a))[0];

  els.statTotalTeams.textContent = String(total);
  els.statActiveMeta.textContent = `${activeCount} activos`;
  els.statTotalPlayers.textContent = String(totalPlayers);
  els.statTotalLeagues.textContent = String(leaguesCount);

  if (leader) {
    els.statLeaderName.textContent = leader.name;
    els.statLeaderPoints.textContent = `${calcPoints(leader)} pts (${leader.wins}G-${leader.draws}E-${leader.losses}P)`;
  } else {
    els.statLeaderName.textContent = '—';
    els.statLeaderPoints.textContent = '0 pts';
  }
}

function buildCrestMarkup(team, small = false) {
  const bgStyle = `linear-gradient(135deg, ${escapeHtml(team.primaryColor)} 55%, ${escapeHtml(team.secondaryColor)} 100%)`;
  const textColor = getContrastText(team.primaryColor);
  const cls = small ? 'crest crest--sm' : 'crest';
  return `<div class="${cls}" style="background: ${bgStyle}; color: ${textColor};">${escapeHtml(team.shortName)}</div>`;
}

function renderCards(teams) {
  els.teamsGrid.innerHTML = teams
    .map((team) => {
      const points = calcPoints(team);
      const played = calcPlayed(team);
      return `
        <article class="team-card">
          <div class="team-card-header">
            <div class="team-identity">
              ${buildCrestMarkup(team)}
              <div class="team-title-wrap">
                <h3 class="team-name" title="${escapeHtml(team.name)}">${escapeHtml(team.name)}</h3>
                <p class="team-sub">${escapeHtml(team.league)} · ${escapeHtml(team.country)}</p>
              </div>
            </div>
            <span class="badge ${getStatusClass(team.status)}">${escapeHtml(team.status)}</span>
          </div>

          <div class="team-meta-list">
            <div class="meta-item">
              <span>Director Técnico</span>
              <strong title="${escapeHtml(team.coach)}">${escapeHtml(team.coach)}</strong>
            </div>
            <div class="meta-item">
              <span>Estadio</span>
              <strong title="${escapeHtml(team.stadium)}">${escapeHtml(team.stadium)}</strong>
            </div>
            <div class="meta-item">
              <span>Fundación</span>
              <strong>${escapeHtml(team.founded)}</strong>
            </div>
            <div class="meta-item">
              <span>Plantilla</span>
              <strong>${escapeHtml(team.playersCount)} jugadores</strong>
            </div>
          </div>

          <div class="record-bar">
            <div class="record-pills">
              <span>PJ <strong>${played}</strong></span>
              <span>G <strong>${team.wins}</strong></span>
              <span>E <strong>${team.draws}</strong></span>
              <span>P <strong>${team.losses}</strong></span>
            </div>
            <span class="points-pill">${points} pts</span>
          </div>

          <p class="captains-line" title="${escapeHtml(team.captains || 'Sin figuras registradas')}">
            Figuras: ${escapeHtml(team.captains || 'Sin figuras registradas')}
          </p>

          <div class="team-card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(team.id)}">
              Editar
            </button>
            <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(team.id)}">
              Eliminar
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTable(teams) {
  els.teamsTableBody.innerHTML = teams
    .map((team) => {
      const points = calcPoints(team);
      const played = calcPlayed(team);
      return `
        <tr>
          <td>
            <div class="table-team-cell">
              ${buildCrestMarkup(team, true)}
              <div>
                <strong>${escapeHtml(team.name)}</strong>
                <div class="subtitle">Fund. ${escapeHtml(team.founded)}</div>
              </div>
            </div>
          </td>
          <td>${escapeHtml(team.league)}<br /><span class="subtitle">${escapeHtml(team.country)}</span></td>
          <td>${escapeHtml(team.coach)}</td>
          <td>${escapeHtml(team.stadium)}</td>
          <td>${played} (${team.wins}-${team.draws}-${team.losses})</td>
          <td><strong class="points-pill">${points}</strong></td>
          <td>${escapeHtml(team.playersCount)} jug.</td>
          <td><span class="badge ${getStatusClass(team.status)}">${escapeHtml(team.status)}</span></td>
          <td class="text-right">
            <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(team.id)}">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(team.id)}">Eliminar</button>
          </td>
        </tr>
      `;
    })
    .join('');
}

function render() {
  renderStats();
  updateLeagueOptions();

  const visibleTeams = getFilteredTeams();
  const hasTeams = visibleTeams.length > 0;

  els.emptyState.classList.toggle('hidden', hasTeams);
  els.teamsGrid.classList.toggle('hidden', !hasTeams || state.viewMode !== 'grid');
  els.teamsTableWrap.classList.toggle('hidden', !hasTeams || state.viewMode !== 'table');

  if (!hasTeams) return;

  if (state.viewMode === 'grid') {
    renderCards(visibleTeams);
  } else {
    renderTable(visibleTeams);
  }
}

function openTeamModal(team = null) {
  els.formError.classList.add('hidden');
  els.formError.textContent = '';

  if (team) {
    els.modalTitle.textContent = `Editar · ${team.name}`;
    els.teamId.value = team.id;
    els.teamName.value = team.name;
    els.teamShortName.value = team.shortName;
    els.teamStatus.value = team.status;
    els.teamLeague.value = team.league;
    els.teamCountry.value = team.country;
    els.teamCoach.value = team.coach;
    els.teamStadium.value = team.stadium;
    els.teamFounded.value = team.founded;
    els.teamPlayers.value = team.playersCount;
    els.teamWins.value = team.wins;
    els.teamDraws.value = team.draws;
    els.teamLosses.value = team.losses;
    els.teamPrimaryColor.value = team.primaryColor;
    els.teamSecondaryColor.value = team.secondaryColor;
    els.teamCaptains.value = team.captains || '';
  } else {
    els.modalTitle.textContent = 'Nuevo equipo';
    els.teamForm.reset();
    els.teamId.value = '';
    els.teamPlayers.value = 25;
    els.teamWins.value = 0;
    els.teamDraws.value = 0;
    els.teamLosses.value = 0;
    els.teamPrimaryColor.value = '#10b981';
    els.teamSecondaryColor.value = '#0f172a';
  }

  els.teamModal.classList.remove('hidden');
  els.teamName.focus();
}

function closeTeamModal() {
  els.teamModal.classList.add('hidden');
}

function openConfirmModal(title, message, onConfirm) {
  els.confirmTitle.textContent = title;
  els.confirmMessage.textContent = message;
  state.pendingConfirmAction = onConfirm;
  els.confirmModal.classList.remove('hidden');
}

function closeConfirmModal() {
  state.pendingConfirmAction = null;
  els.confirmModal.classList.add('hidden');
}

function handleFormSubmit(event) {
  event.preventDefault();

  const name = els.teamName.value.trim();
  const shortName = els.teamShortName.value.trim().toUpperCase();
  const league = els.teamLeague.value.trim();
  const country = els.teamCountry.value.trim();
  const coach = els.teamCoach.value.trim();
  const stadium = els.teamStadium.value.trim();
  const founded = Number(els.teamFounded.value);
  const playersCount = Number(els.teamPlayers.value);
  const wins = Math.max(0, Number(els.teamWins.value) || 0);
  const draws = Math.max(0, Number(els.teamDraws.value) || 0);
  const losses = Math.max(0, Number(els.teamLosses.value) || 0);

  if (!name || shortName.length < 2 || !league || !country || !coach || !stadium) {
    els.formError.textContent = 'Completa todos los campos obligatorios marcados con *.';
    els.formError.classList.remove('hidden');
    return;
  }

  if (!Number.isInteger(founded) || founded < 1850 || founded > 2026) {
    els.formError.textContent = 'Ingresa un año de fundación válido entre 1850 y 2026.';
    els.formError.classList.remove('hidden');
    return;
  }

  if (!Number.isInteger(playersCount) || playersCount < 11 || playersCount > 50) {
    els.formError.textContent = 'La plantilla debe tener entre 11 y 50 jugadores.';
    els.formError.classList.remove('hidden');
    return;
  }

  const existingId = els.teamId.value;
  const payload = {
    id: existingId || `${shortName.toLowerCase()}-${Date.now()}`,
    name,
    shortName,
    status: els.teamStatus.value,
    league,
    country,
    coach,
    stadium,
    founded,
    playersCount,
    wins,
    draws,
    losses,
    primaryColor: els.teamPrimaryColor.value,
    secondaryColor: els.teamSecondaryColor.value,
    captains: els.teamCaptains.value.trim()
  };

  if (existingId) {
    state.teams = state.teams.map((t) => (t.id === existingId ? payload : t));
    showToast(`Equipo "${name}" actualizado.`);
  } else {
    state.teams.unshift(payload);
    showToast(`Equipo "${name}" agregado.`);
  }

  saveTeams(state.teams);
  closeTeamModal();
  render();
}

function handleTeamAction(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const { action, id } = button.dataset;
  const team = state.teams.find((t) => t.id === id);
  if (!team) return;

  if (action === 'edit') {
    openTeamModal(team);
    return;
  }

  if (action === 'delete') {
    openConfirmModal(
      'Eliminar equipo',
      `¿Seguro que deseas eliminar a "${team.name}"? Esta acción quitará el club del listado local.`,
      () => {
        state.teams = state.teams.filter((t) => t.id !== id);
        saveTeams(state.teams);
        render();
        showToast(`Equipo "${team.name}" eliminado.`);
      }
    );
  }
}

function bindEvents() {
  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    render();
  });

  els.leagueFilter.addEventListener('change', (e) => {
    state.league = e.target.value;
    render();
  });

  els.statusFilter.addEventListener('change', (e) => {
    state.status = e.target.value;
    render();
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });

  els.btnViewGrid.addEventListener('click', () => {
    state.viewMode = 'grid';
    els.btnViewGrid.classList.add('active');
    els.btnViewTable.classList.remove('active');
    els.btnViewGrid.setAttribute('aria-pressed', 'true');
    els.btnViewTable.setAttribute('aria-pressed', 'false');
    render();
  });

  els.btnViewTable.addEventListener('click', () => {
    state.viewMode = 'table';
    els.btnViewTable.classList.add('active');
    els.btnViewGrid.classList.remove('active');
    els.btnViewTable.setAttribute('aria-pressed', 'true');
    els.btnViewGrid.setAttribute('aria-pressed', 'false');
    render();
  });

  els.btnNewTeam.addEventListener('click', () => openTeamModal());
  els.btnEmptyCreate.addEventListener('click', () => openTeamModal());

  els.btnResetDemo.addEventListener('click', () => {
    openConfirmModal(
      'Restaurar 10 equipos de ejemplo',
      'Se reemplazarán los cambios actuales por los 10 equipos iniciales de demostración.',
      () => {
        state.teams = cloneDefaultTeams();
        saveTeams(state.teams);
        render();
        showToast('Se restauraron los 10 equipos de ejemplo.');
      }
    );
  });

  els.teamsGrid.addEventListener('click', handleTeamAction);
  els.teamsTableBody.addEventListener('click', handleTeamAction);

  els.teamForm.addEventListener('submit', handleFormSubmit);
  els.btnCloseModal.addEventListener('click', closeTeamModal);
  els.btnCancelModal.addEventListener('click', closeTeamModal);

  els.btnCloseConfirm.addEventListener('click', closeConfirmModal);
  els.btnCancelConfirm.addEventListener('click', closeConfirmModal);
  els.btnAcceptConfirm.addEventListener('click', () => {
    if (typeof state.pendingConfirmAction === 'function') {
      state.pendingConfirmAction();
    }
    closeConfirmModal();
  });

  els.teamModal.addEventListener('click', (e) => {
    if (e.target === els.teamModal) closeTeamModal();
  });

  els.confirmModal.addEventListener('click', (e) => {
    if (e.target === els.confirmModal) closeConfirmModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTeamModal();
      closeConfirmModal();
    }
  });
}

function init() {
  state.teams = loadTeams();
  bindEvents();
  render();
}

init();
