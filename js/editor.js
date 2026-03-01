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
  water: "assets/water.png"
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