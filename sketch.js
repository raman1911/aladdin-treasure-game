var bg,bg2,system,security;
var score=0;
var message = " ";
var playButton;

function preload() {
  bg = loadImage("aladdin_cave.jpg");
  bg2 = loadImage("treasure.jpg")
}

function setup() {
  createCanvas(1000,500);
  system = new System()
  security = new Security()
  playButton = createButton('Play Again');
  playButton.position(440, 260);
  playButton.mousePressed(() => location.reload());
  playButton.hide();
}

function draw() {
  background(bg);
  clues();
  textSize(20);
  fill("white");
  text("Score: " + score, 450, 50);

  fill("yellow");
  text(message, 440, 90);

  if(score === 3) {
    clear()
    background(bg2)
    fill("white")
    rect(225, 150, 500, 75, 15);

    fill("black")
    textSize(40);
    text("TREASURE UNLOCKED",250, 200);
    playButton.show();
  }

}