let races = [
  {
    round: 1,
    name: "Australian GP",
    country: "Australia",
    city: "Melbourne",
    circuit: "Albert Park",
    start: "2026-03-06",
    end: "2026-03-08",
    sprint: false,
  },
  {
    round: 2,
    name: "Chinese GP",
    country: "China",
    city: "Shanghai",
    circuit: "Shanghai International Circuit",
    start: "2026-03-13",
    end: "2026-03-15",
    sprint: true,
  },
  {
    round: 3,
    name: "Japanese GP",
    country: "Japan",
    city: "Suzuka",
    circuit: "Suzuka Circuit",
    start: "2026-03-27",
    end: "2026-03-29",
    sprint: false,
  },
  {
    round: 4,
    name: "Bahrain GP",
    country: "Bahrain",
    city: "Sakhir",
    circuit: "Bahrain International Circuit",
    start: "2026-04-10",
    end: "2026-04-12",
    sprint: false,
  },
  {
    round: 5,
    name: "Saudi Arabian GP",
    country: "Saudi Arabia",
    city: "Jeddah",
    circuit: "Jeddah Corniche Circuit",
    start: "2026-04-17",
    end: "2026-04-19",
    sprint: false,
  },
  {
    round: 6,
    name: "Miami GP",
    country: "United States",
    city: "Miami",
    circuit: "Miami International Autodrome",
    start: "2026-05-01",
    end: "2026-05-03",
    sprint: true,
  },
  {
    round: 7,
    name: "Canadian GP",
    country: "Canada",
    city: "Montreal",
    circuit: "Circuit Gilles-Villeneuve",
    start: "2026-05-22",
    end: "2026-05-24",
    sprint: true,
  },
  {
    round: 8,
    name: "Monaco GP",
    country: "Monaco",
    city: "Monaco",
    circuit: "Circuit de Monaco",
    start: "2026-06-05",
    end: "2026-06-07",
    sprint: false,
  },
  {
    round: 9,
    name: "Barcelona-Catalunya GP",
    country: "Spain",
    city: "Barcelona",
    circuit: "Circuit de Barcelona-Catalunya",
    start: "2026-06-12",
    end: "2026-06-14",
    sprint: false,
  },
  {
    round: 10,
    name: "Austrian GP",
    country: "Austria",
    city: "Spielberg",
    circuit: "Red Bull Ring",
    start: "2026-06-26",
    end: "2026-06-28",
    sprint: false,
  },
  {
    round: 11,
    name: "British GP",
    country: "United Kingdom",
    city: "Silverstone",
    circuit: "Silverstone Circuit",
    start: "2026-07-03",
    end: "2026-07-05",
    sprint: true,
  },
  {
    round: 12,
    name: "Belgian GP",
    country: "Belgium",
    city: "Spa",
    circuit: "Spa-Francorchamps",
    start: "2026-07-17",
    end: "2026-07-19",
    sprint: false,
  },
  {
    round: 13,
    name: "Hungarian GP",
    country: "Hungary",
    city: "Budapest",
    circuit: "Hungaroring",
    start: "2026-07-24",
    end: "2026-07-26",
    sprint: false,
  },
  {
    round: 14,
    name: "Dutch GP",
    country: "Netherlands",
    city: "Zandvoort",
    circuit: "Circuit Zandvoort",
    start: "2026-08-21",
    end: "2026-08-23",
    sprint: true,
  },
  {
    round: 15,
    name: "Italian GP",
    country: "Italy",
    city: "Monza",
    circuit: "Autodromo Nazionale Monza",
    start: "2026-09-04",
    end: "2026-09-06",
    sprint: false,
  },
  {
    round: 16,
    name: "Spanish GP",
    country: "Spain",
    city: "Madrid",
    circuit: "Madrid Street Circuit",
    start: "2026-09-11",
    end: "2026-09-13",
    sprint: false,
  },
  {
    round: 17,
    name: "Azerbaijan GP",
    country: "Azerbaijan",
    city: "Baku",
    circuit: "Baku City Circuit",
    start: "2026-09-24",
    end: "2026-09-26",
    sprint: false,
  },
  {
    round: 18,
    name: "Singapore GP",
    country: "Singapore",
    city: "Singapore",
    circuit: "Marina Bay Street Circuit",
    start: "2026-10-09",
    end: "2026-10-11",
    sprint: true,
  },
  {
    round: 19,
    name: "United States GP",
    country: "United States",
    city: "Austin",
    circuit: "Circuit of the Americas",
    start: "2026-10-23",
    end: "2026-10-25",
    sprint: false,
  },
  {
    round: 20,
    name: "Mexico City GP",
    country: "Mexico",
    city: "Mexico City",
    circuit: "Autodromo Hermanos Rodriguez",
    start: "2026-10-30",
    end: "2026-11-01",
    sprint: false,
  },
  {
    round: 21,
    name: "Sao Paulo GP",
    country: "Brazil",
    city: "Sao Paulo",
    circuit: "Interlagos",
    start: "2026-11-06",
    end: "2026-11-08",
    sprint: false,
  },
  {
    round: 22,
    name: "Las Vegas GP",
    country: "United States",
    city: "Las Vegas",
    circuit: "Las Vegas Street Circuit",
    start: "2026-11-19",
    end: "2026-11-21",
    sprint: false,
  },
  {
    round: 23,
    name: "Qatar GP",
    country: "Qatar",
    city: "Lusail",
    circuit: "Lusail International Circuit",
    start: "2026-11-27",
    end: "2026-11-29",
    sprint: false,
  },
  {
    round: 24,
    name: "Abu Dhabi GP",
    country: "United Arab Emirates",
    city: "Abu Dhabi",
    circuit: "Yas Marina Circuit",
    start: "2026-12-04",
    end: "2026-12-06",
    sprint: false,
  },
];

const searchEl = document.getElementById("search");
const monthEl = document.getElementById("month");
const statusEl = document.getElementById("status");
const sprintOnlyEl = document.getElementById("sprintOnly");
const gridEl = document.getElementById("raceGrid");
const summaryEl = document.getElementById("summary");
const nextRaceEl = document.getElementById("nextRace");
const seasonProgressEl = document.getElementById("seasonProgress");

const formatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
});

const longFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

function toDate(dateString) {
  return new Date(`${dateString}T00:00:00`);
}

function formatRange(start, end) {
  const startDate = toDate(start);
  const endDate = toDate(end);
  const sameMonth = startDate.getMonth() === endDate.getMonth();
  if (sameMonth) {
    return `${formatter.format(startDate)} - ${formatter.format(endDate)}`;
  }
  return `${formatter.format(startDate)} - ${formatter.format(endDate)}`;
}

function getStatus(race, today) {
  const start = toDate(race.start);
  const end = toDate(race.end);
  if (today < start) return "upcoming";
  if (today > end) return "past";
  return "live";
}

function buildMonthOptions() {
  const months = Array.from(
    new Set(races.map((race) => toDate(race.start).getMonth()))
  ).sort((a, b) => a - b);

  monthEl.querySelectorAll("option:not([value=\"all\"])").forEach((el) => {
    el.remove();
  });

  months.forEach((month) => {
    const date = new Date(2026, month, 1);
    const option = document.createElement("option");
    option.value = String(month);
    option.textContent = `${date.getMonth() + 1}월`;
    monthEl.appendChild(option);
  });
}

function renderSummary(filtered, today) {
  const counts = filtered.reduce(
    (acc, race) => {
      const status = getStatus(race, today);
      acc[status] += 1;
      if (race.sprint) acc.sprint += 1;
      return acc;
    },
    { upcoming: 0, live: 0, past: 0, sprint: 0 }
  );

  summaryEl.innerHTML = `
    <div class="summary-card">
      <h3>표시 중 레이스</h3>
      <p>${filtered.length}개</p>
    </div>
    <div class="summary-card">
      <h3>예정</h3>
      <p>${counts.upcoming}개</p>
    </div>
    <div class="summary-card">
      <h3>진행 중</h3>
      <p>${counts.live}개</p>
    </div>
    <div class="summary-card">
      <h3>종료</h3>
      <p>${counts.past}개</p>
    </div>
    <div class="summary-card">
      <h3>스프린트</h3>
      <p>${counts.sprint}개</p>
    </div>
  `;
}

function renderGrid(filtered, today) {
  gridEl.innerHTML = "";

  filtered.forEach((race) => {
    const status = getStatus(race, today);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="round">Round ${race.round}</div>
      <h2>${race.name}</h2>
      <div class="meta">${race.city} · ${race.circuit}</div>
      <div class="meta">${formatRange(race.start, race.end)}</div>
      <div class="tags">
        <span class="tag ${status}">${status === "live" ? "진행 중" : status === "past" ? "종료" : "예정"}</span>
        <span class="tag">${race.country}</span>
        ${race.sprint ? '<span class="tag">Sprint</span>' : ""}
      </div>
    `;
    gridEl.appendChild(card);
  });
}

function updateHero(today) {
  const upcoming = races
    .filter((race) => getStatus(race, today) === "upcoming")
    .sort((a, b) => toDate(a.start) - toDate(b.start));

  if (upcoming.length === 0) {
    nextRaceEl.textContent = "시즌이 종료되었습니다.";
  } else {
    const next = upcoming[0];
    const days = Math.ceil((toDate(next.start) - today) / (1000 * 60 * 60 * 24));
    nextRaceEl.textContent = `다음 레이스: ${next.name} (${longFormatter.format(toDate(next.start))}) · D-${days}`;
  }

  const completed = races.filter((race) => getStatus(race, today) === "past").length;
  seasonProgressEl.textContent = `시즌 진행률: ${completed}/${races.length}`;
}

function filterRaces() {
  const query = searchEl.value.trim().toLowerCase();
  const month = monthEl.value;
  const status = statusEl.value;
  const sprintOnly = sprintOnlyEl.checked;
  const today = new Date();

  let filtered = races.filter((race) => {
    const matchesQuery = [
      race.name,
      race.country,
      race.city,
      race.circuit,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);

    const matchesMonth =
      month === "all" || toDate(race.start).getMonth() === Number(month);

    const raceStatus = getStatus(race, today);
    const matchesStatus = status === "all" || raceStatus === status;

    const matchesSprint = !sprintOnly || race.sprint;

    return matchesQuery && matchesMonth && matchesStatus && matchesSprint;
  });

  renderSummary(filtered, today);
  renderGrid(filtered, today);
  updateHero(today);
}

async function loadRaces() {
  try {
    const response = await fetch("/api/races", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load races");
    const data = await response.json();
    if (Array.isArray(data.races) && data.races.length > 0) {
      races = data.races;
    }
  } catch (error) {
    console.warn("Using static race data.", error);
  }
}

async function init() {
  await loadRaces();
  buildMonthOptions();
  filterRaces();

  [searchEl, monthEl, statusEl, sprintOnlyEl].forEach((el) => {
    el.addEventListener("input", filterRaces);
    el.addEventListener("change", filterRaces);
  });
}

init();
