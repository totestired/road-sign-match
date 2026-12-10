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

const signs = [
  "stop sign",
  "no entry",
  "children crossing",
  "warning",
  "no bicycles"
];

for (let i = 0; i < signs.length; i++) {
  add([
    sprite(signs[i]),
    pos(i * 150, 50),
    scale(0.15),
  ]);
}