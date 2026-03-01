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