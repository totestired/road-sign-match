// Road Sign Match
// This is where your game code goes.

// kaplay() starts the game engine and tells it which canvas to draw on.
kaplay({
  width: 640,
  height: 480,
  canvas: document.getElementById("game-content"),
});

// TASK 1: load a road sign emoji and put it on the screen.
// See README.md for the steps.

loadSprite("stop sign" , "sprites/stop.png");
loadSprite("no entry", "sprites/noentry.png");
loadSprite("children crossing", "sprites/children.png");
loadSprite("warning", "sprites/warning.png");
loadSprite("no bicycles", "sprites/nobike.png");

let selected = null;

const signs = [
  "stop sign",
  "no entry",
  "children crossing",
  "warning",
  "no bicycles"
];

for (let x = 0; x < 8; x++) {
  for (let y = 0; y < 8; y++) {
  const tile = add([
    sprite(choose(signs)),
    pos(x * 40 + 160, y * 40 + 80),
    scale(0.05),
    area(),
    anchor("center"),
  ]);
  tile.onClick(() => {
    if (selected !== null) {
      selected.scaleTo(0.05)
    }
    tile.scaleTo(0.1)
    selected = tile;
  })
}
}


