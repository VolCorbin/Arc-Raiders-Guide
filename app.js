const state = {
  activeTab: "stations",
  query: "",
  data: { stations: [], blueprints: [], loot: [] }
};

function badgeHtml(status) {
  if (status === "verified") return '<span class="badge badge-verified">Verified</span>';
  if (status === "disputed") return '<span class="badge badge-disputed">Disputed</span>';
  return '<span class="badge badge-unverified">Unverified</span>';
}

function matches(text) {
  if (!state.query) return true;
  return String(text || "").toLowerCase().includes(state.query.toLowerCase());
}

function renderStations() {
  const el = document.getElementById("panel-stations");
  const rows = state.data.stations.filter(r =>
    matches(`${r.station} ${r.max_level} ${r.tiers} ${r.notes} ${r.status}`)
  );
  el.innerHTML = `
    <div class="card">
      <h2>Workshop, Outpost &amp; Scrappy Upgrades</h2>
      <table>
        <thead>
          <tr>
            <th>Station / Pet</th>
            <th>Max Lv.</th>
            <th>Requirements by Tier</th>
            <th>Notes</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>${r.station}</strong></td>
              <td>${r.max_level}</td>
              <td>${r.tiers}</td>
              <td>${r.notes}</td>
              <td>${badgeHtml(r.status)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderBlueprints() {
  const el = document.getElementById("panel-blueprints");
  const rows = state.data.blueprints.filter(r =>
    matches(`${r.name} ${r.category} ${r.bench} ${r.recipe} ${r.sell_price}`)
  );
  el.innerHTML = `
    <div class="card">
      <h2>Blueprints (${rows.length} shown)</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Bench</th>
            <th>Recipe</th>
            <th>Sell Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>${r.name}</strong></td>
              <td>${r.category}</td>
              <td>${r.bench}</td>
              <td>${r.recipe}</td>
              <td>${r.sell_price}</td>
              <td>${badgeHtml(r.status)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderLoot() {
  const el = document.getElementById("panel-loot");
  const rows = state.data.loot.filter(r =>
    matches(`${r.name} ${r.category} ${r.recycle_yield} ${r.notes}`)
  );
  el.innerHTML = `
    <div class="card">
      <h2>Loot &amp; Confirmed Speranza Recycle Yields (${rows.length} shown)</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Recycle Yield</th>
            <th>Notes</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>${r.name}</strong></td>
              <td>${r.category}</td>
              <td>${r.recycle_yield}</td>
              <td>${r.notes}</td>
              <td>${badgeHtml(r.status)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderAll() {
  renderStations();
  renderBlueprints();
  renderLoot();
}

async function init() {
  const [stations, blueprints, loot] = await Promise.all([
    fetch("./data/stations.json").then(r => r.json()),
    fetch("./data/blueprints.json").then(r => r.json()),
    fetch("./data/loot.json").then(r => r.json())
  ]);
  state.data = { stations, blueprints, loot };
  renderAll();

  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.activeTab = btn.dataset.tab;
      document.getElementById(`panel-${state.activeTab}`).classList.add("active");
    });
  });

  document.getElementById("searchInput").addEventListener("input", e => {
    state.query = e.target.value;
    renderAll();
  });
}

init().catch(err => {
  console.error(err);
  document.getElementById("panel-stations").innerHTML =
    '<div class="card"><p>Failed to load <code>data/*.json</code>. Serve over HTTP or deploy to Netlify.</p></div>';
});
