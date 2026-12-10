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

const sign = add([
  
  sprite("stop sign"),
  pos(100,100),
  scale(0.5),
]);