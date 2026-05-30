// Estados da animação: "INICIO", "QUEDA", "CRESCENDO", "FINAL"
let estado = "INICIO"; 

// Variáveis da transição (Girassol -> Semente -> Tronco)
let sementeY = 220;
let velocidadeQueda = 0;
let gravidade = 0.5;
let linhaChao = 450; 

// Crescimento estrutural do tronco e galhos
let progressoTronco = 0;
let girassoisCopa = [];
let maxGirassois = 600; // Densidade máxima para preencher todo o coração
let petalasSoltas = [];

// Gerenciamento da digitação progressiva do texto em Português
let mensagens = [
  "Flores amarelas para o amor da minha vida:",
  "Se eu pudesse escolher um lugar seguro,",
  "seria bem aqui, ao seu lado.",
  "Quanto mais tempo passo contigo, mais te amo.",
  "— Eu Te Amo! 🌻"
];
let exibindoTexto = ["", "", "", "", ""];
let indiceLinha = 0;
let indiceCaractere = 0;
let frameDelay = 3; 

function setup() {
  createCanvas(450, 600); 
  textFont('Caveat');
}

function draw() {
  background('#f5e8dc');

  // Desenha a linha limite do solo
  if (estado !== "INICIO") {
    stroke('#5c4033');
    strokeWeight(2);
    line(40, linhaChao, width - 40, linhaChao);
  }

  switch (estado) {
    case "INICIO":
      desenharMenuInicial();
      break;
    case "QUEDA":
      processarQueda();
      break;
    case "CRESCENDO":
      processarCrescimento();
      break;
    case "FINAL":
      renderizarCenaFinal();
      break;
  }
}

// === ESTADO INITIAL ===
function desenharMenuInicial() {
  noStroke();
  fill('#5c4033');
  textSize(38);
  textAlign(CENTER, CENTER);
  text("Flores Para Você", width / 2, 130);
  
  desenharGirassolPleno(width / 2, 250, 90, 0);
}

// === ESTADO DE QUEDA DA SEMENTE ===
function processarQueda() {
  velocidadeQueda += gravidade;
  sementeY += velocidadeQueda;

  if (sementeY >= linhaChao - 8) {
    sementeY = linhaChao - 8;
    estado = "CRESCENDO";
  }

  noStroke();
  fill('#43281c');
  ellipse(width / 2, sementeY, 15, 15); 
}

// === ESTADO DE CRESCIMENTO DA ÁRVORE ===
function processarCrescimento() {
  if (progressoTronco < 1.0) {
    progressoTronco += 0.025; 
  } else {
    estado = "FINAL";
  }
  desenharEstruturaTronco(progressoTronco);
}

// === ESTADO FINAL (CORAÇÃO GRANDE E TOTALMENTE PREENCHIDO) ===
function renderizarCenaFinal() {
  desenharEstruturaTronco(1.0);

  // Geração Paramétrica Estável (Garante o formato grande e preenche o interior)
  if (girassoisCopa.length < maxGirassois) {
    for (let k = 0; k < 5; k++) {
      if (girassoisCopa.length >= maxGirassois) break;
      
      let angulo = random(TWO_PI);
      
      // Usando uma raiz quadrada no multiplicador para distribuir as flores
      // tanto nas bordas externas quanto espalhar no miolo de forma homogênea
      let r = pow(random(0.05, 1), 0.5) * 8.5; 
      
      // Equação real da curva de coração do p5.js
      let heartX = r * 16 * Math.pow(Math.sin(angulo), 3);
      let heartY = -r * (13 * Math.cos(angulo) - 5 * Math.cos(2*angulo) - 2 * Math.cos(3*angulo) - Math.cos(4*angulo));
      
      // Multiplicadores ideais de escala para o tamanho padrão da tela (450x600)
      let posX = (width / 2) + heartX * 1.35;
      let posY = 220 + heartY * 1.15; 

      girassoisCopa.push({
        x: posX,
        y: posY,
        tamanho: random(13, 20),
        rotacao: random(TWO_PI)
      });
    }
  }

  // Desenha os girassóis gerados
  for (let g of girassoisCopa) {
    desenharGirassolPleno(g.x, g.y, g.tamanho, g.rotacao);
  }

  // Chuva de pétalas caindo
  if (frameCount % 8 === 0) {
    petalasSoltas.push({
      x: random(width / 2 - 150, width / 2 + 150),
      y: random(90, 260),
      vY: random(1.2, 2.5),
      vX: random(-0.5, 0.5),
      rot: random(TWO_PI)
    });
  }

  for (let i = petalasSoltas.length - 1; i >= 0; i--) {
    let p = petalasSoltas[i];
    p.y += p.vY;
    p.x += p.vX;
    p.rot += 0.02;

    push();
    translate(p.x, p.y);
    rotate(p.rot);
    noStroke();
    fill('#ffb703');
    ellipse(0, 0, 10, 5);
    pop();

    if (p.y > linhaChao) {
      petalasSoltas.splice(i, 1);
    }
  }

  // Efeito de Digitação das frases
  if (frameCount % frameDelay === 0) {
    if (indiceLinha < mensagens.length) {
      let msgAtual = mensagens[indiceLinha];
      if (indiceCaractere < msgAtual.length) {
        exibindoTexto[indiceLinha] += msgAtual.charAt(indiceCaractere);
        indiceCaractere++;
      } else {
        indiceLinha++;
        indiceCaractere = 0;
      }
    }
  }

  // Exibição dos textos formatados sem cortes nas laterais
  noStroke();
  fill('#5c4033');
  textAlign(LEFT, TOP);
  
  // Bloco Superior (Frases Iniciais)
  textSize(21);
  text(exibindoTexto[0], 35, 25);
  text(exibindoTexto[1], 35, 53);
  text(exibindoTexto[2], 35, 81);

  // Bloco Inferior (Conclusão)
  textSize(20);
  text(exibindoTexto[3], 35, 498);
  textSize(23);
  text(exibindoTexto[4], 35, 526);

  renderizarRelogioCronometro();
}

// === DETECTA O CLIQUE ===
function mousePressed() {
  if (estado === "INICIO") {
    let distCentro = dist(mouseX, mouseY, width / 2, 250);
    if (distCentro < 45) {
      estado = "QUEDA";
    }
  }
}

// === MODELAGEM DO TRONCO ===
function desenharEstruturaTronco(progresso) {
  stroke('#5c4033');
  strokeCap(ROUND);
  noFill();
  
  let baseTroncoY = linhaChao;
  let fimTroncoY = linhaChao - 125; 
  
  strokeWeight(10);
  beginShape();
  for(let t = 0; t <= progresso; t += 0.05) {
    let cy = lerp(baseTroncoY, fimTroncoY, t);
    let cx = width / 2 - 5 + sin(t * PI) * 10 - (t * 5);
    vertex(cx, cy);
  }
  endShape();

  if (progresso > 0.5) {
    let subProgresso = map(progresso, 0.5, 1.0, 0, 1.0);
    strokeWeight(6);
    
    let pontoOrigemX = width / 2 - 10;
    let pontoOrigemY = linhaChao - 65;

    let gx1 = lerp(pontoOrigemX, pontoOrigemX - 45, subProgresso);
    let gy1 = lerp(pontoOrigemY, pontoOrigemY - 45, subProgresso);
    line(pontoOrigemX, pontoOrigemY, gx1, gy1);
    
    let gx2 = lerp(pontoOrigemX, pontoOrigemX + 50, subProgresso);
    let gy2 = lerp(pontoOrigemY, pontoOrigemY - 55, subProgresso);
    line(pontoOrigemX, pontoOrigemY, gx2, gy2);
  }
}

function desenharGirassolPleno(x, y, d, rot) {
  push();
  translate(x, y);
  rotate(rot);
  noStroke();
  
  fill('#ffb703');
  let numPetalas = 12;
  for (let i = 0; i < numPetalas; i++) {
    rotate(TWO_PI / numPetalas);
    ellipse(d * 0.32, 0, d * 0.38, d * 0.14);
  }
  
  fill('#43281c');
  ellipse(0, 0, d * 0.42, d * 0.42);
  pop();
}

function renderizarRelogioCronometro() {
  let segundos = Math.floor(frameCount / 60) % 60;
  let minutesCronometro = Math.floor(frameCount / 3600) % 60;
  
  let exibicaoSegundos = segundos < 10 ? "0" + segundos : segundos;
  let exibicaoMinutos = minutesCronometro < 10 ? "0" + minutesCronometro : minutesCronometro;

  noStroke();
  fill('#5c4033');
  textAlign(LEFT, TOP);
  
  textSize(15);
  text("Meu amor por você começou há...", 35, linhaChao + 12);
  
  fill('#7a6355');
  textSize(18);
  let stringCronometro = `364 dias 23 horas ${exibicaoMinutos} minutos ${exibicaoSegundos} segundos`;
  text(stringCronometro, 35, linhaChao + 32);
}