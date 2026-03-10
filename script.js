function generarFelicitacion(){

let nombre = document.getElementById("nombre").value;

if(nombre === ""){
alert("Por favor ingresa un nombre");
return;
}

document.getElementById("titulo").innerHTML =
"🎉 ¡Felicidades Ingeniero " + nombre + "! ";

document.getElementById("resultado").style.display = "block";

/* ESTA LINEA OCULTA EL FORMULARIO */
document.getElementById("formulario").style.display = "none";

iniciarConfeti();
}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

function iniciarConfeti(){

pieces = [];

for(let i=0;i<200;i++){
pieces.push({
x: Math.random()*canvas.width,
y: Math.random()*canvas.height,
r: Math.random()*6+4
});
}

animar();
}

function animar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="lime";

pieces.forEach(p=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();

p.y += 2;

if(p.y>canvas.height){
p.y = 0;
}
});

requestAnimationFrame(animar);

}

