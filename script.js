/* =========================================
      GAME DATA
      ========================================= */
const PHASES = [
    {
        tag: "Fase 1",
        title: "O começo de tudo",
        question: "Como você imagina o começo da nossa vida juntos?",
        choices: [
            {
                emoji: "🏠",
                label: "A",
                text: "Morar juntos logo de cara, aprendendo tudo ao mesmo tempo",
                response: {
                    icon: "🏠",
                    text: "Eu iria gostar muito disso. Acordar toda manhã do lado de alguém que ainda está aprendendo a construir um futuro a cada dia, do jeito certo… tem algo de perfeito em uma bagunça organizada. A gente ia descobrir que dividir um guarda-roupa é o verdadeiro teste de amor — e a gente passaria fácil. Cada canto do apartamento, da casa, do ambiente... guardaria uma memória nossa."
                },
                key: "morar_juntos"
            },
            {
                emoji: "💌",
                label: "B",
                text: "Namorar com calma, sem pressa — curtir cada fase",
                response: {
                    icon: "💌",
                    text: "Construir devagar é construir pra sempre. Cada encontro valendo ouro, cada mensagem de boa noite carregando aquele pesinho de quem vai sentir falta. A gente ia transformar cada separação numa razão a mais pra se reencontrar, e o reencontro ia ser sempre melhor que o anterior."
                },
                key: "sem_pressa"
            },
            {
                emoji: "✈️",
                label: "C",
                text: "Uma viagem juntos antes de qualquer decisão grande",
                response: {
                    icon: "✈️",
                    text: "Viajar com alguém revela tudo — os defeitos, as graças, as birras e as surpresas boas. Imagina nós dois perdidos num aeroporto, rindo de algo que ninguém mais entenderia? Essa viagem ia ser o nosso primeiro capítulo favorito. Teria foto ruim, comida estranha e a certeza de que é com você mesmo."
                },
                key: "viagem"
            },
            {
                emoji: "🌱",
                label: "D",
                text: "Ir construindo naturalmente, sem roteiro definido",
                response: {
                    icon: "🌱",
                    text: "Sem roteiro é exatamente como as melhores histórias são escritas. A gente ia deixar a vida fluir, e de repente — sem perceber — a gente ia estar construindo algo incrível. O tipo de coisa que não foi planejada e por isso é impossível de descrever pra quem não viveu."
                },
                key: "natural"
            }
        ]
    },
    {
        tag: "Fase 2",
        title: "O nosso lar",
        question: "Onde vamos construir o nosso cantinho?",
        choices: [
            {
                emoji: "🏙️",
                label: "A",
                text: "Cidade grande — agito, restaurantes, vida",
                response: {
                    icon: "🏙️",
                    text: "Cidade grande tem aquela energia que não deixa ficar parado. A gente ia ter restaurante favorito, rota de passeio, e lugares que só a gente iria conhecer. Seria barulhento e acelerado — mas no meio de tudo isso, o nosso apartamento ia ser um oásis. Apenas nós dois, num canto silencioso no meio do caos da cidade grande."
                },
                key: "cidade"
            },
            {
                emoji: "🌄",
                label: "B",
                text: "Interior tranquilo — jardim, silêncio, varanda",
                response: {
                    icon: "🌄",
                    text: "Uma casa com varanda, jardim para plantar o que quiser e silêncio suficiente pra ouvir um ao outro de verdade. Café da manhã demorado, final de tarde sem pressa, chuva sem agenda. O interior guarda um tipo de paz que as cidades esquecem de oferecer — e nós dois iamos lembrar de aproveitar cada segundo disso."
                },
                key: "interior"
            },
            {
                emoji: "🌊",
                label: "C",
                text: "Perto da praia — sal, areia e pôr do sol todo dia",
                response: {
                    icon: "🌊",
                    text: "Acordar com o barulho do mar é um privilégio que a gente merece. Imagina: pé na areia no final do dia, pôr do sol virando rotina sem deixar de ser lindo, igual quem estária olhando pra ele. A gente ia ter aquela cor de quem vive bem, cheiro de protetor (que eu nem uso) solar e a memória de que escolhemos um lugar que parece férias o ano todo."
                },
                key: "praia"
            },
            {
                emoji: "❤️",
                label: "D",
                text: "Em qualquer lugar — o lar é onde você estiver",
                response: {
                    icon: "❤️",
                    text: "Essa resposta diz tudo sobre quem você é. Porque o lar não tem endereço, não tem CEP — o lar tem rosto, tem cheiro, tem o barulho de alguém que você ama dormindo do seu lado. Com você ao meu lado, qualquer lugar se torna o lugar certo. É a resposta mais bonita que existe."
                },
                key: "qualquer"
            }
        ]
    },
    {
        tag: "Fase 3",
        title: "A nossa família",
        question: "E a família que vamos construir juntos?",
        choices: [
            {
                emoji: "😏",
                label: "A",
                text: "Só nós dois — nosso amor é família completa",
                response: {
                    icon: "😏",
                    text: "Só nós dois pode ser muito — e eu concordo. Ter alguém com quem dividir a vida inteira já é muito mais do que a maioria tem. A gente ia viajar quando quisesse, dormir até tarde sem culpa, cuidar um do outro com toda a atenção disponível. E no silêncio da sala, olhando pra você, eu sempre ia saber: isso é suficiente. Mais que suficiente."
                },
                key: "zero"
            },
            {
                emoji: "👶",
                label: "B",
                text: "Um filho — nosso mundo em formato de gente",
                response: {
                    icon: "👶",
                    text: "Um. Uma pessoa inteirinha que seria metade sua e metade minha, e ainda assim completamente única. Ia ter o seu jeito de rir, espero que o meu cabelo bagunçado, e a mistura de nós dois que vai ser impossível não se apaixonar. Um filho seria o maior projeto que a gente já abraçaria — e eu estaria ao seu lado em cada detalhe disso."
                },
                key: "um"
            },
            {
                emoji: "👫",
                label: "C",
                text: "Dois — um time pequeno, mas poderoso",
                response: {
                    icon: "👫",
                    text: "Dois é o número certo pra formar um time. Um cuida do outro, a gente cuida dos dois (uma verdadeira dupla do sobre natural ksksksks) — e a casa fica cheia do tipo de barulho que aquece o coração. Imagina os dois crescendo juntos, brigando por besteira e se defendendo de tudo. Dois filhos nossos iam ser impossíveis de não amar profundamente."
                },
                key: "dois"
            },
            {
                emoji: "🎉",
                label: "D",
                text: "Três ou mais — quanto mais gente, mais amor!",
                response: {
                    icon: "🎉",
                    text: "Casa cheia, coração cheio! Se você topar três ou mais, eu admiro demais sua coragem — e prometo estar lá pra cada un. A casa ia ser caótica, barulhenta, cheia de cor e de vida. Natal em família ia ser um evento épico. E no meio de toda a bagunça, eu ia te olhar e pensar: foi a melhor escolha da minha vida."
                },
                key: "varios"
            }
        ]
    },
    {
        tag: "Fase 4",
        title: "O grande sim",
        question: "Como você quer que nosso casamento seja?",
        choices: [
            {
                emoji: "💍",
                label: "A",
                text: "Simples e íntimo — só quem realmente importa",
                response: {
                    icon: "💍",
                    text: "Casamento simples é casamento verdadeiro. Sem encenação, sem aparência — só as pessoas que realmente nos amam, flores que você escolheu e palavras que eu vou tremer pra falar porque são reais demais. No fim, o que fica não é a decoração. É a lembrança do momento em que os dois disseram sim — e quiseram dizer cada sílaba."
                },
                key: "simples"
            },
            {
                emoji: "✨",
                label: "B",
                text: "Luxuoso e inesquecível — a festa do século",
                response: {
                    icon: "✨",
                    text: "Você merece uma noite de conto de fadas — e eu vou me virar pra que seja exatamente isso. Vestido impecável, salão lindo, luz que favorece o sorriso de todo mundo. A festa que as pessoas vão lembrar por anos. Mas o que vai ficar pra sempre comigo não é o salão — é você me olhando no altar como se eu fosse a única pessoa na sala."
                },
                key: "luxuoso"
            },
            {
                emoji: "🌊",
                label: "C",
                text: "Na praia — pés na areia, sol e mar de testemunha",
                response: {
                    icon: "🌊",
                    text: "Trocar alianças com os pés na areia, o mar quebrando ao fundo e o sol descendo devagar no horizonte? Isso é o tipo de coisa que você descreve pra netos com brilho nos olhos. A praia ia ser a nossa testemunha perfeita — grandiosidade natural pra um amor que também não cabe em quatro paredes."
                },
                key: "praia_casamento"
            },
            {
                emoji: "🎁",
                label: "D",
                text: "Uma surpresa perfeita — quero ser surpreendida",
                response: {
                    icon: "🎁",
                    text: "Então anota isso: um dia, quando você menos esperar, vai acontecer. Pode ser num jantar simples ou numa viagem, pode ser com amigos ou só nós dois. Mas vai ser perfeito — porque vai ter sido pensado pra você. E no momento em que eu te pedir em casamento, você vai entender que eu já sabia exatamente o que fazer. Só aguarda. 😏"
                },
                key: "surpresa"
            }
        ]
    },
    {
        tag: "Fase 5",
        title: "O futuro distante",
        question: "Daqui a muitos anos, como você nos imagina?",
        choices: [
            {
                emoji: "🌍",
                label: "A",
                text: "Viajados, com histórias pra contar pra todo mundo",
                response: {
                    icon: "🌍",
                    text: "Velhinho e velhinha, com aquelas fotos espalhadas pela casa de lugares que não lembramos mais o nome, mas nunca esquecemos o cheiro. Passaporte surrado, malas com adesivos e a certeza de que a vida foi uma aventura vivida ao máximo. Ia ter história pra contar pra cada pessoa da família — e cada história ia começar com 'você não vai acreditar'."
                },
                key: "viajados"
            },
            {
                emoji: "🏡",
                label: "B",
                text: "Em paz, numa casinha, assistindo a vida dos nossos filhos florescer",
                response: {
                    icon: "🏡",
                    text: "Sentados na varanda enquanto os netos brincam no jardim — isso é riqueza real. Você com aquele chá que sempre gosta e eu ao seu lado, como sempre. A gente teria construído algo que sobrevive a nós dois: amor em forma de família, casa, memória. E no silêncio confortável de dois velhinhos que se conhecem de cor, ia ser suficiente."
                },
                key: "paz"
            },
            {
                emoji: "💼",
                label: "C",
                text: "Realizados profissionalmente — tudo que sonhamos alcançado",
                response: {
                    icon: "💼",
                    text: "Olhar pra trás e ver tudo que a gente construiu juntos — os sonhos que viraram realidade, os projetos que pareciam impossíveis e a gente fez acontecer. Cada conquista sua seria minha também, e vice-versa. A gente ia ser aquele casal que se apoia de verdade — e no final, o sucesso teria o gosto de algo compartilhado."
                },
                key: "realizados"
            },
            {
                emoji: "❤️",
                label: "D",
                text: "Juntos — só isso já basta",
                response: {
                    icon: "❤️",
                    text: "Essa resposta me emociona. Porque no final — depois de tudo, depois de todas as fases, todos os capítulos, todas as escolhas — o que vai importar mesmo é que a gente chegou até lá juntos. Não importa onde, não importa como. Juntos é o destino. E com você, qualquer destino é o certo."
                },
                key: "juntos"
            }
        ]
    }
];

/* Easter egg messages */
const EASTER_MESSAGES = [
    "Te olhei pela primeira vez e já sabia que ia me meter em problema. O tipo de problema que a gente não quer resolver nunca. Você tem esse poder de bagunçar tudo sem precisar fazer nada — só existe. E isso me destrói do jeito mais gostoso e bom possível possível. Não sei como você faz isso, mas nunca pare. ❤️",
    "Tem um lugar no mundo onde me sinto completamente seguro, completamente eu — e esse lugar tem o seu cheiro. É um lugar que você carrega junto sem saber. Todo dia eu escolho você de novo. Não por obrigação. Porque é a melhor escolha que eu já fiz. 🌹",
    "Se um dia você duvidar do quanto é amada, lembre que alguém programou um jogo inteiro só pra te ver sorrindo. Um jogo ridículo, apaixonado e completamente sincero. Assim como o que eu sinto por você. Te amo demais, senhorita CARMEM VITÓRIA FREITAS BORGES, ou melhor, e mais certo MEU AMOR!!!. ❤️‍🔥"
];

/* =========================================
   GAME STATE
   ========================================= */
let currentPhase = 0;
let choices = [];   // {phaseTitle, emoji, text, key}
let easterClicks = 0;
let musicPlaying = false;
let easterUnlocked = false;
let audioCtx = null;
let oscillators = [];

/* =========================================
   STARFIELD INIT
   ========================================= */
(function initStars() {
    const sf = document.getElementById('starfield');
    for (let i = 0; i < 120; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        const size = Math.random() * 2.5 + .5;
        s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%; top:${Math.random() * 100}%;
      --dur:${2 + Math.random() * 4}s;
      --op:${.3 + Math.random() * .7};
      animation-delay:${Math.random() * 5}s;
    `;
        sf.appendChild(s);
    }
})();

/* =========================================
   HEART PARTICLES
   ========================================= */
function spawnHearts(x, y, count = 5) {
    const emojis = ['❤️', '💕', '💖', '💗', '💓', '✨', '🌸'];
    for (let i = 0; i < count; i++) {
        const h = document.createElement('div');
        h.className = 'float-heart';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        const size = 16 + Math.random() * 18;
        h.style.cssText = `
      left:${x + (Math.random() - 0.5) * 60}px;
      top:${y}px;
      --sz:${size}px;
      --spd:${1.2 + Math.random() * 1.2}s;
    `;
        document.body.appendChild(h);
        h.addEventListener('animationend', () => h.remove());
    }
}

document.addEventListener('click', e => {
    if (e.target.closest('.btn-primary') || e.target.closest('.choice-btn')) {
        spawnHearts(e.clientX, e.clientY, 4);
    }
});

/* =========================================
   SCREEN TRANSITIONS
   ========================================= */
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => {
        if (s.classList.contains('active')) {
            s.style.animation = 'screenOut .35s ease forwards';
            setTimeout(() => {
                s.classList.remove('active');
                s.style.animation = '';
            }, 350);
        }
    });
    setTimeout(() => {
        const target = document.getElementById(id);
        target.classList.add('active');
    }, 360);
}

/* =========================================
   GAME LOGIC
   ========================================= */
function startGame() {
    currentPhase = 0;
    choices = [];
    loadPhase(0);
    showScreen('screen-phase');
}

function loadPhase(index) {
    const phase = PHASES[index];
    const pct = Math.round(((index + 1) / PHASES.length) * 100);

    // progress
    document.getElementById('progress-text').textContent = `Fase ${index + 1} de ${PHASES.length}`;
    document.getElementById('progress-percent').textContent = `${pct}%`;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // header
    document.getElementById('phase-tag').textContent = phase.tag;
    document.getElementById('phase-title').textContent = phase.title;

    // question
    document.getElementById('question-text').textContent = phase.question;

    // choices
    const grid = document.getElementById('choices-grid');
    grid.innerHTML = '';
    phase.choices.forEach((c, i) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerHTML = `
      <span class="choice-emoji">${c.emoji}</span>
      <span class="choice-text">
        <span class="choice-label">opção ${c.label}</span>
        ${c.text}
      </span>
    `;
        btn.onclick = () => selectChoice(i);
        grid.appendChild(btn);
    });

    // hide response
    const panel = document.getElementById('response-panel');
    panel.classList.remove('visible');
    panel.style.display = 'none';
}

function selectChoice(index) {
    const phase = PHASES[currentPhase];
    const choice = phase.choices[index];

    // mark chosen
    document.querySelectorAll('.choice-btn').forEach((b, i) => {
        b.classList.toggle('chosen', i === index);
        b.onclick = i === index ? () => { } : null; // block re-click others
    });

    // save
    choices.push({
        phaseTitle: `${phase.tag} — ${phase.title}`,
        emoji: choice.emoji,
        text: choice.text,
        key: choice.key
    });

    // show response
    document.getElementById('response-icon').textContent = choice.response.icon;
    document.getElementById('response-text').textContent = choice.response.text;

    const isLast = currentPhase === PHASES.length - 1;
    document.getElementById('next-btn-text').textContent = isLast ? 'Ver nosso futuro ✨' : 'Próxima fase';

    const panel = document.getElementById('response-panel');
    panel.style.display = 'block';
    // force reflow then show
    requestAnimationFrame(() => {
        requestAnimationFrame(() => panel.classList.add('visible'));
    });

    // scroll to response
    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function nextPhase() {
    currentPhase++;
    if (currentPhase >= PHASES.length) {
        showFinal();
        return;
    }
    // animate out & in
    const card = document.querySelector('#screen-phase .card');
    card.style.animation = 'screenOut .3s ease forwards';
    setTimeout(() => {
        card.style.animation = '';
        loadPhase(currentPhase);
        card.style.animation = 'screenIn .5s cubic-bezier(.23,1.01,.32,1) both';
    }, 310);
}

/* =========================================
   FINAL SCREEN
   ========================================= */
function buildFinalMessage() {
    const keys = choices.map(c => c.key);

    // dynamic personalization
    let msg = '';

    if (keys.includes('juntos') || keys.includes('qualquer')) {
        msg += 'Você escolheu o essencial — e isso me diz tudo sobre quem você é. ';
    }
    if (keys.includes('praia') || keys.includes('praia_casamento')) {
        msg += 'Água salgada, pôr do sol e você: esse é o cenário perfeito. ';
    }
    if (keys.includes('viajados')) {
        msg += 'A gente vai acumular mais histórias do que malas. ';
    }
    if (keys.includes('paz') || keys.includes('natural')) {
        msg += 'Devagar, com calma e com intenção — exatamente como o amor deve ser. ';
    }
    if (keys.includes('surpresa')) {
        msg += 'E um dia, quando você menos esperar… vai acontecer. 😏 ';
    }

    msg += '\n\nMas aqui está a verdade que nenhuma escolha muda:\n\n';
    msg += 'Independente do caminho que a gente tome — cidade ou interior, praia ou montanha, casa cheia ou só nós dois — eu te escolheria em todas as versões desse futuro. Em cada linha do tempo, em cada universo possível, em cada fase desse jogo e de qualquer outro. ';
    msg += 'Porque não é sobre o destino. É sobre quem está do meu lado na viagem. ';
    msg += '\n\nE do meu lado, meu amor: Carmen, é você. Sempre você. ❤️';

    return msg;
}

function showFinal() {
    function activateFinalMusic() {
        if (!musicPlaying) return;
        audioGame.pause();
        audioFinal.currentTime = 0;
        audioFinal.volume = 0.55;
        audioFinal.play().catch(() => { });
    }// ← linha nova
    // summary
    const container = document.getElementById('summary-items');
    container.innerHTML = '';
    choices.forEach(c => {
        const item = document.createElement('div');
        item.className = 'summary-item';
        item.innerHTML = `
      <span class="summary-phase">${c.emoji} ${c.phaseTitle.split('—')[0].trim()}</span>
      <span>${c.text}</span>
    `;
        container.appendChild(item);
    });

    // final message (preserve line breaks)
    const fm = document.getElementById('final-message');
    fm.innerHTML = buildFinalMessage().replace(/\n/g, '<br>');

    showScreen('screen-final');

    // big heart shower
    setTimeout(() => {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                spawnHearts(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight * 0.5 + 100,
                    6
                );
            }, i * 350);
        }
    }, 600);
}

function restartGame() {
    showScreen('screen-title');
}

/* =========================================
   EASTER EGG
   ========================================= */
function easterEggClick() {
    easterClicks++;

    // hint gets slightly more visible with each click
    const hint = document.getElementById('easter-hint');
    hint.style.color = `rgba(255,255,255,${Math.min(easterClicks * 0.04, 0.25)})`;

    // spawn extra hearts on the heart itself
    const heart = document.getElementById('title-heart');
    const rect = heart.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top, 3);

    if (easterClicks >= 5 && !easterUnlocked) {
        easterUnlocked = true;
        triggerEaster();
    }
}

function triggerEaster() {
    const msg = EASTER_MESSAGES[Math.floor(Math.random() * EASTER_MESSAGES.length)];
    document.getElementById('easter-text').textContent = msg;
    document.getElementById('easter-overlay').classList.add('visible');

    // big heart explosion
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            spawnHearts(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight,
                8
            );
        }, i * 300);
    }
}

function closeEaster() {
    document.getElementById('easter-overlay').classList.remove('visible');
    easterClicks = 0;
    easterUnlocked = false;
}

/* =========================================
   OPTIONAL MUSIC (Web Audio)
   ========================================= */
const audioGame = document.getElementById('audio-game');
const audioFinal = document.getElementById('audio-final');

audioGame.volume = 0.45;
audioFinal.volume = 0.0; // começa mudo, vai dar fade in

function toggleMusic() {
    const btn = document.getElementById('music-toggle');
    if (musicPlaying) {
        fadeOut(audioGame);
        fadeOut(audioFinal);
        btn.textContent = '🎵';
        musicPlaying = false;
    } else {
        fadeIn(audioGame);
        btn.textContent = '🔇';
        musicPlaying = true;
    }
}

function activateFinalMusic() {
    if (!musicPlaying) return;
    fadeOut(audioGame, () => {
        audioFinal.currentTime = 0;
        fadeIn(audioFinal, 0.55); // um pouco mais alto no final
    });
}

function fadeIn(audio, targetVol = 0.45, duration = 2000) {
    audio.volume = 0;
    audio.play().catch(() => { });
    const steps = 40;
    const interval = duration / steps;
    const step = targetVol / steps;
    let current = 0;
    const timer = setInterval(() => {
        current++;
        audio.volume = Math.min(parseFloat((audio.volume + step).toFixed(3)), targetVol);
        if (current >= steps) clearInterval(timer);
    }, interval);
}

function fadeOut(audio, onComplete, duration = 1500) {
    const steps = 30;
    const interval = duration / steps;
    const step = audio.volume / steps;
    let current = 0;
    const timer = setInterval(() => {
        current++;
        audio.volume = Math.max(parseFloat((audio.volume - step).toFixed(3)), 0);
        if (current >= steps) {
            clearInterval(timer);
            audio.pause();
            if (onComplete) onComplete();
        }
    }, interval);
}

/* =========================================
   INIT
   ========================================= */
// Show hint after 8s
setTimeout(() => {
    const hint = document.getElementById('easter-hint');
    hint.style.color = 'rgba(255,255,255,0.07)';
}, 8000);
