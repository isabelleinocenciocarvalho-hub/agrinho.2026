// GUARDIÕES DO FUTURO SUSTENTÁVEL - MINIGAME ENERGIA SOLAR

// 1. Acessibilidade: controle de fonte e alto contraste
const body = document.body;
const aumentar = document.getElementById('aumentarFonte');
const diminuir = document.getElementById('diminuirFonte');
const altoContrasteBtn = document.getElementById('altoContraste');

let tamanhoFonteAtual = 100; // em %

function atualizarFonte() {
    body.style.fontSize = tamanhoFonteAtual + '%';
}

aumentar.addEventListener('click', () => {
    if (tamanhoFonteAtual < 130) {
        tamanhoFonteAtual += 10;
        atualizarFonte();
    }
});

diminuir.addEventListener('click', () => {
    if (tamanhoFonteAtual > 70) {
        tamanhoFonteAtual -= 10;
        atualizarFonte();
    }
});

altoContrasteBtn.addEventListener('click', () => {
    body.classList.toggle('alto-contraste');
});

// 2. Card de dicas (telefone)
const botaoDicas = document.getElementById('botaoDicas');
const cardDicas = document.getElementById('cardDicas');

botaoDicas.addEventListener('click', () => {
    cardDicas.classList.toggle('escondido');
});

// 3. MINIGAME - Perguntas sobre energia solar
const perguntas = [
    {
        pergunta: "Qual é a principal fonte de energia renovável usada em fazendas para economizar eletricidade?",
        alternativas: ["Carvão mineral", "Energia solar", "Gás natural", "Diesel"],
        correta: 1
    },
    {
        pergunta: "O que os painéis solares fazem?",
        alternativas: ["Gerar vento", "Converter luz do sol em eletricidade", "Armazenar água", "Aquecer o solo"],
        correta: 1
    },
    {
        pergunta: "Como a energia solar ajuda o agricultor?",
        alternativas: ["Aumenta a conta de luz", "Polui o ar", "Reduz custos com eletricidade", "Gasta mais água"],
        correta: 2
    },
    {
        pergunta: "Qual desses equipamentos pode funcionar com energia solar no campo?",
        alternativas: ["Bomba d'água", "Trator a gasolina", "Arado manual", "Caminhão a diesel"],
        correta: 0
    },
    {
        pergunta: "Usar energia solar é bom para o meio ambiente porque:",
        alternativas: ["Libera fumaça", "Não polui e é renovável", "Desmata florestas", "Usa carvão"],
        correta: 1
    }
];

let indiceAtual = 0;
let pontuacao = 0;
let conquistas = 0;
let perguntasRespondidas = 0;

// Elementos da tela
const perguntaTexto = document.getElementById('perguntaTexto');
const alternativasDiv = document.getElementById('alternativas');
const pontuacaoSpan = document.getElementById('pontuacao');
const conquistasSpan = document.getElementById('conquistas');
const mensagemFeedback = document.getElementById('mensagemFeedback');
const listaConquistasUl = document.getElementById('listaConquistasUl');

// Array para armazenar conquistas desbloqueadas
const conquistasDesbloqueadas = [];

function carregarPergunta() {
    if (indiceAtual >= perguntas.length) {
        // Fim do jogo
        perguntaTexto.textContent = "🏁 Parabéns! Você completou todas as missões solares!";
        alternativasDiv.innerHTML = "<button disabled>Fim do jogo</button>";
        mensagemFeedback.innerHTML = "✨ Você é um verdadeiro Guardião do Futuro Sustentável! ✨";
        return;
    }

    const p = perguntas[indiceAtual];
    perguntaTexto.textContent = p.pergunta;
    
    // Criar botões de alternativas
    alternativasDiv.innerHTML = "";
    p.alternativas.forEach((alt, idx) => {
        const btn = document.createElement('button');
        btn.textContent = alt;
        btn.addEventListener('click', () => verificarResposta(idx, p.correta));
        alternativasDiv.appendChild(btn);
    });
}

function verificarResposta(escolhida, correta) {
    if (indiceAtual >= perguntas.length) return;

    if (escolhida === correta) {
        // Acertou!
        pontuacao++;
        pontuacaoSpan.textContent = pontuacao;
        mensagemFeedback.innerHTML = "✅ Correto! +1 painel solar ☀️";
        
        // A cada 3 pontos, nova conquista
        if (pontuacao % 3 === 0 && pontuacao > 0) {
            conquistas++;
            conquistasSpan.textContent = conquistas;
            const nomeConquista = `Conquista ${conquistas}: 🌟 Mestre do Sol!`;
            conquistasDesbloqueadas.push(nomeConquista);
            atualizarListaConquistas();
            mensagemFeedback.innerHTML += "<br>🏆 NOVA CONQUISTA DESBLOQUEADA! 🏆";
            
            // Exibir dica extra
            mostrarDicaPorConquista();
        }
    } else {
        mensagemFeedback.innerHTML = "❌ Resposta errada! Tente a próxima. Dica: estude mais sobre energia solar.";
    }
    
    // Próxima pergunta
    indiceAtual++;
    perguntasRespondidas++;
    
    // Se acabaram as perguntas, recarrega o fim do jogo
    carregarPergunta();
}

function atualizarListaConquistas() {
    listaConquistasUl.innerHTML = "";
    conquistasDesbloqueadas.forEach(conq => {
        const li = document.createElement('li');
        li.textContent = conq;
        listaConquistasUl.appendChild(li);
    });
}

function mostrarDicaPorConquista() {
    const dicas = [
        "💡 Dica: Instale painéis solares no telhado do galpão para economizar na ordenha elétrica.",
        "💡 Dica: Use aquecedor solar para banho dos trabalhadores rurais.",
        "💡 Dica: Energia solar valoriza a propriedade rural e reduz custos."
    ];
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    cardDicas.classList.remove('escondido');
    cardDicas.innerHTML = `<p>📢 <strong>Dica especial do Guardião:</strong> ${dicaAleatoria}</p>`;
    
    // Esconder novamente após 5 segundos
    setTimeout(() => {
        if(!cardDicas.classList.contains('escondido')) {
            cardDicas.classList.add('escondido');
        }
    }, 5000);
}

// Inicializar jogo
carregarPergunta();
