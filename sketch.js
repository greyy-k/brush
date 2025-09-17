function setup() {
  createCanvas(600, 400);
  background(0);
}

function draw() {
  noStroke()
  fill (frameCount % 350, 50, 200)
 ellipse(mouseX,mouseY,30, 20, 55)
}
 function keyPressed (event){
}

