let sky;
let plane;

function preload(){
    sky = loadImage("assets/blue-sky.jpg");
    plane = loadImage("assets/plane.png");
}

function setup(){
    createCanvas(sky.width, sky.height);
}

function draw(){
     image(sky, 0, 0);
     let x = frameCount * 0.5;
     translate(x, 250);
    image(plane, 0, 0, 200, 150);
    image(plane, 200, 300, 200, 150)
}
