//step1: setting up the canvas and the brushes (context)

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let rainfall = [];


class Rainfall{

    constructor(){
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speed = Math.random() * 5 + 2;
        this.length = Math.random() * 20 + 10;  
    }
// when the rain reaches the bottom of the screen, it should reset to the top with a new random x position and speed.
    update(){

        this.y = this.y+this.speed; 
        if(this.y>canvas.height){
            this.y = 0; 
            this.x = Math.random() * canvas.width;
            this.speed = Math.random() * 5 + 2;
        }

    }

// animation engine function; since its called 'draw' the code is in reference to our "brush". the brush being const ctx. 

    draw(){
        ctx.beginPath();
        ctx.strokeStyle = "#800080";  // purple color
        ctx.lineWidth = 2;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke(); 
    }

}


// Setting up an array to start the rainfall

function startRain(){
 rainfall = []; 

    for(let i =0; i< 300; i++){
        rainfall.push(new Rainfall());
    }

}

function animate(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    for(let i=0; i<rainfall.length; i++){
        rainfall[i].update();
        rainfall[i].draw();
    }
    requestAnimationFrame(animate);
}


startRain();
animate();
