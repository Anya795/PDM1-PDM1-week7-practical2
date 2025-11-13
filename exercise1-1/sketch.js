let cat
let imageheight = 512;
let imageWidth = 410;

function preload(){
    cat = loadImage("assets/pallas_cat.jpg");
}

function setup(){
    createCanvas(512,410,);
}

function draw(){
    if (imageheight < cat.width && imageWidth < cat.height){
    imageheight++
    imageWidth++
    }

    imageMode(CENTER);

    image (cat, width / 2, height /2, imageheight, imageWidth);
    
    }



