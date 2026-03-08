var VELIKOST = 20;

var mapa = [];
for (var r = 0; r < VELIKOST; r++) {
  mapa[r] = [];
  for (var c = 0; c < VELIKOST; c++) {
    mapa[r][c] = "grass";
  }
}

var obrazky = {
  grass: "assets/grass.png",
  road:  "assets/road.png",
  water: "assets/water.png",
  mayushii : "assets/mayushii.png"
};

function vykresliGrid() {
  var grid = document.getElementById("grid");
  grid.innerHTML = "";

  for (var r = 0; r < VELIKOST; r++) {
    for (var c = 0; c < VELIKOST; c++) {
      var tile = document.createElement("img");
      tile.className = "tile";
      tile.src = obrazky[mapa[r][c]];
      tile.dataset.row = r;
      tile.dataset.col = c;
      grid.appendChild(tile);
    }
  }
}

vykresliGrid();



var poradi = ["grass", "road", "water", "mayushii"];

document.getElementById("grid").addEventListener("click", function(e) {
  var tile = e.target;
  if (!tile.classList.contains("tile")) return;

  var r = Number(tile.dataset.row);
  var c = Number(tile.dataset.col);

  var index = poradi.indexOf(mapa[r][c]);
  mapa[r][c] = poradi[(index + 1) % poradi.length];
  tile.src = obrazky[mapa[r][c]];
});

document.getElementById("btnUlozit").addEventListener("click", function() {
  var nazev = document.getElementById("nazevMapy").value.trim();
  if (!nazev) { alert("Zadej název mapy"); return; }
  var mapy = JSON.parse(localStorage.getItem("mapy") || "{}");
  mapy[nazev] = mapa;
  localStorage.setItem("mapy", JSON.stringify(mapy));
  alert("Uloženo!");
});

document.getElementById("btnNacist").addEventListener("click", function() {
  var mapy = JSON.parse(localStorage.getItem("mapy") || "{}");
  var nazvy = Object.keys(mapy);
  if (!nazvy.length) { alert("Žádné uložené mapy"); return; }
  var nazev = prompt("Dostupné mapy:\n" + nazvy.join(", "));
  if (!nazev || !mapy[nazev]) { alert("Mapa nenalezena"); return; }
  mapa = mapy[nazev];
  vykresliGrid();
});

document.getElementById("btnExport").addEventListener("click", function() {
  var nazev = document.getElementById("nazevMapy").value.trim() || "mapa";
  var blob = new Blob([JSON.stringify({ nazev: nazev, mapa: mapa })], { type: "application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nazev + ".json";
  a.click();
});

document.getElementById("btnImport").addEventListener("change", function(e) {
  var soubor = e.target.files[0];
  if (!soubor) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var parsed = JSON.parse(e.target.result);
    mapa = parsed.mapa;
    document.getElementById("nazevMapy").value = parsed.nazev;
    vykresliGrid();
  };
  reader.readAsText(soubor);
});