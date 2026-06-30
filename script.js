#script.js

const canvas = document.getElementById("campo");
const ctx = canvas.getContext("2d");

const escala = 6;

const centroX = canvas.width / 2;
const centroY = canvas.height / 2;

const robo = {
    x: 0,
    y: 0,
    desenhando: false
};

let linhas = [];

// ===== util =====
function px(m){ return m * escala; }
function telaX(x){ return centroX + px(x); }
function telaY(y){ return centroY - px(y); }

function esperar(ms){ return new Promise(r => setTimeout(r, ms)); }

// ===== fundo =====
function fundo(){
    ctx.fillStyle = "#2f9d44";
    ctx.fillRect(0,0,canvas.width,canvas.height);
}

// ===== linhas =====
function addLinha(x1,y1,x2,y2){
    linhas.push({x1,y1,x2,y2});
}

function desenharLinhas(){
    ctx.strokeStyle="white";
    ctx.lineWidth=3;

    for(let l of linhas){
        ctx.beginPath();
        ctx.moveTo(telaX(l.x1), telaY(l.y1));
        ctx.lineTo(telaX(l.x2), telaY(l.y2));
        ctx.stroke();
    }
}

// ===== robô =====
function roboDesenho(){
    ctx.beginPath();
    ctx.arc(telaX(robo.x), telaY(robo.y),8,0,Math.PI*2);
    ctx.fillStyle="yellow";
    ctx.fill();

    ctx.font="16px Arial";
    ctx.fillText("🐢", telaX(robo.x)-8, telaY(robo.y)+6);
}
function render(){
    fundo();
    desenharLinhas();

    circuloCentral(); // <<< AQUI ESTÁ A CORREÇÃO

    roboDesenho();
}

// ===== caneta =====
function baixar(){ robo.desenhando=true; }
function levantar(){ robo.desenhando=false; }

// ===== movimento =====
async function irPara(x,y){

    let passos=40;

    let x0=robo.x;
    let y0=robo.y;

    for(let i=0;i<=passos;i++){

        let nx=x0+(x-x0)*(i/passos);
        let ny=y0+(y-y0)*(i/passos);

        if(robo.desenhando){
            addLinha(robo.x,robo.y,nx,ny);
        }

        robo.x=nx;
        robo.y=ny;

        render();
        await esperar(10);
    }
}

// ===== círculo central =====

function circuloCentral(){
    ctx.beginPath();
    ctx.arc(telaX(0), telaY(0), px(9.15), 0, Math.PI * 2);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.stroke();
}

// ===== meia-lua =====
function meiaLua(x,y,ini,fim){
    ctx.beginPath();
    ctx.arc(telaX(x), telaY(y), px(9.15), ini*Math.PI/180, fim*Math.PI/180);
    ctx.strokeStyle="white";
    ctx.stroke();
}

// ===== ponto (pênalti correto) =====
function ponto(x,y){
    ctx.beginPath();
    ctx.arc(telaX(x), telaY(y), 4, 0, Math.PI*2);
    ctx.fillStyle="white";
    ctx.fill();
}

// ===== campo completo =====
async function campo(){

    linhas = [];

    // contorno
    levantar();
    await irPara(-52.5,34);
    baixar();

    await irPara(52.5,34);
    await irPara(52.5,-34);
    await irPara(-52.5,-34);
    await irPara(-52.5,34);

    levantar();

    // linha do meio
    await irPara(0,34);
    baixar();
    await irPara(0,-34);
    levantar();

    // círculo central
    circuloCentral();

    // grande área esquerda
    await irPara(-52.5,20.16);
    baixar();
    await irPara(-36,20.16);
    await irPara(-36,-20.16);
    await irPara(-52.5,-20.16);
    await irPara(-52.5,20.16);
    levantar();

    // grande área direita
    await irPara(52.5,20.16);
    baixar();
    await irPara(36,20.16);
    await irPara(36,-20.16);
    await irPara(52.5,-20.16);
    await irPara(52.5,20.16);
    levantar();

    // pequena área esquerda
    await irPara(-52.5,9.16);
    baixar();
    await irPara(-47,9.16);
    await irPara(-47,-9.16);
    await irPara(-52.5,-9.16);
    await irPara(-52.5,9.16);
    levantar();

    // pequena área direita
    await irPara(52.5,9.16);
    baixar();
    await irPara(47,9.16);
    await irPara(47,-9.16);
    await irPara(52.5,-9.16);
    await irPara(52.5,9.16);
    levantar();

    // pênaltis (CORRETO)
    ponto(-41.5,0);
    ponto(41.5,0);

    // meias-luas
    meiaLua(-41.5,0,-53,53);
    meiaLua(41.5,0,127,233);
}

// ===== botões =====
document.getElementById("btnDesenhar").onclick=async()=>{
    robo.x=0;
    robo.y=0;
    linhas=[];
    await campo();
};

document.getElementById("btnLimpar").onclick=()=>{
    robo.x=0;
    robo.y=0;
    linhas=[];
    render();
};

// inicial
render();
