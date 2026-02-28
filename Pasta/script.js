//variavel do recorde
let RecordePonto = localStorage.getItem("RecordePonto");
if (RecordePonto === null) {
    RecordePonto = 0;
} else {
    RecordePonto = Number(RecordePonto);
}
document.getElementById("Recorde").textContent ="Recorde " + RecordePonto;
//Ponto
let numeroPonto = 0;
document.getElementById('TestoPonto').innerHTML = "PONTO: "+numeroPonto;
//variavel do tempo 
let numeroTempo = 40;
document.getElementById('TestoTempo').innerHTML = numeroTempo;
//variavel das tela
const TelaPerteu =document.getElementById('TelaDePerteu');
const telaDoJogo = document.getElementById('Jogo');
const TelaMenu = document.getElementById('menu');
//função de iniciar o site
function CarregarSite() {
    numeroPonto = 0;
    document.getElementById('TestoPonto').innerHTML = "PONTO: "+numeroPonto;
    numeroTempo = 40;
    document.getElementById('TestoTempo').innerHTML = numeroTempo;
    TelaMenu.style.display = "block"
    TelaPerteu.style.display = "none"
    telaDoJogo.style.display = "none"
}
//quanto o joador cliqua no bota iniciar o jogo
function ComecarJogo() {
    TamanhoDaJanela()
    //reiniciar ponto
    numeroPonto = 0;
    document.getElementById('TestoPonto').innerHTML = "PONTO: "+numeroPonto;
    //reiniciar tempo
    numeroTempo = 40;
    document.getElementById('TestoTempo').innerHTML = numeroTempo;
    //tempo 
    tempo =setInterval(() => {
        var cro = document.getElementById('TestoTempo').innerHTML;
        var somar = parseInt(cro)-1;
        document.getElementById('TestoTempo').innerHTML = somar;
        if (cro  == 0) {
            numeroTempo =0;
            document.getElementById('TestoTempo').innerHTML= numeroTempo;
            if (numeroTempo == 0) {
               TelaPerteu.style.display = "block"
               telaDoJogo.style.display = "none"
               TelaMenu.style.display = "none"
               clearInterval(tempo)
            }
        }
    }, 600);
    TelaPerteu.style.display = "none"
    telaDoJogo.style.display = "inline-block"
    TelaMenu.style.display = "none"
}
//variavel do bloco e da aria
const box = document.querySelector(".bloco");
const main = document.querySelector(".AriaDoBloco");
//quanto o jogador mexe na janela do site
function TamanhoDaJanela() {
    box.style.position ="absolute";
    box.style.top = "50%";
    box.style.left = "50%";
    box.style.transform = "translate(-50%, -50%)";
}
//espaço
const margem = 10;
//quanto cliqua no bloco sumi e aprecer em outro lugar
box.addEventListener("pointerdown", () => {
    //reniciar tempo
    document.getElementById('TestoTempo').innerHTML = 40;
    //conat os ponto
    numeroPonto +=1;
    document.getElementById('TestoPonto').innerHTML = "PONTO: "+numeroPonto;
    //variavel da tela perteu
    document.getElementById('testoDaTelaPerteu').innerHTML = "Sua pontuação foi de " +numeroPonto;
    //dimuir o tempo
    if(numeroPonto >= 10 && numeroPonto <= 29){
        numeroTempo = 30;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >=30 && numeroPonto <=39){
        numeroTempo = 25;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >=40 && numeroPonto<=49){
        numeroTempo = 15;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >=50 && numeroPonto<=59){
        numeroTempo = 10;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >=60 && numeroPonto<=79) {
        numeroTempo = 5;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >= 80 && numeroPonto <=99) {
        numeroTempo = 3;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    } else if(numeroPonto >=100){
        numeroTempo = 1;
        document.getElementById('TestoTempo').innerHTML = numeroTempo;
    }
     //fazer o bloco sumir e aparecer
    const maxX = main.clientWidth - box.offsetWidth - margem;
    const maxY = main.clientHeight - box.offsetHeight - margem;

    const randomX = Math.random() * (maxX - margem) + margem;
    const randomY = Math.random() * (maxY - margem) + margem;

    box.style.left = randomX + "px";
    box.style.top = randomY + "px";
    //salva ponto
    if (numeroPonto > RecordePonto) {
        RecordePonto = numeroPonto;
        localStorage.setItem("RecordePonto", RecordePonto);
        document.getElementById("Recorde").textContent ="Recorde " + RecordePonto;
    }
});