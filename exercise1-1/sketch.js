let cat

function preload(){
    cat = loadImage("assets/pallas_cat.jpg");
}

function setup(){
    createCanvas(512,410);
}

function draw(){
    image(cat, 0, 0);
    imageMode(CENTER);
}

