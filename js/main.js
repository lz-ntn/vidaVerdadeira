// Animação de entrada das seções
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// expressões
const botaoExpressoes = document.getElementById('btn-expre');
// CORRIGIDO: ID agora corresponde ao elemento real no HTML
const divMostraExpre = document.getElementById('mostra-expressoes');

let estaAtivo = false;
// conteúdo que será mostrado
const conteudo = `
  <ul>
    <li>"Viver de verdade" - viver com autenticidade, sem máscaras</li>
    <li>"Alinhar-se com a verdade" - agir de acordo com aquilo que você reconhece como essencial</li>
    <li>"Fluir com a vida" - parar de lutar contra tudo o tempo todo e desenvolver aceitação e equanimidade</li>
    <li>"Silenciar a mente" - usar meditação, oração ou contemplação para ouvir melhor a si mesmo</li>
  </ul>
`;

// função para abrir
function abrir() {
    // inserir conteúdo apenas se estiver vazio
    if (divMostraExpre && !divMostraExpre.innerHTML.trim()) {
        divMostraExpre.innerHTML = conteudo;
    }
    if (divMostraExpre) {
        divMostraExpre.classList.remove('oculto');
        divMostraExpre.classList.add('ativo');
    }
    // CORRIGIDO: acessibilidade correta (true quando aberto)
    if (botaoExpressoes) {
        botaoExpressoes.setAttribute('aria-expanded', 'true');
    }
    if (divMostraExpre) {
        divMostraExpre.setAttribute('aria-hidden', 'false');
    }
    estaAtivo = true;
}

// função para fechar
function fechar() {
    if (divMostraExpre) {
        divMostraExpre.classList.remove('ativo');
        divMostraExpre.classList.add('oculto');
    }
    // CORRIGIDO: acessibilidade correta (false quando fechado)
    if (botaoExpressoes) {
        botaoExpressoes.setAttribute('aria-expanded', 'false');
    }
    if (divMostraExpre) {
        divMostraExpre.setAttribute('aria-hidden', 'true');
    }
    estaAtivo = false;
}

// alternar ao clicar
if (botaoExpressoes) {
    botaoExpressoes.addEventListener('click', (e) => {
        e.preventDefault(); // impede o link de tentar navegar
        if (estaAtivo) fechar();
        else abrir();
    });
}

// Vida verdadeira
const botaoVida = document.getElementById('btn-vida-verdadeira');
const botaoEnunc = document.getElementById('enunci');
const botaoGnose = document.getElementById('gnose');

const divMostraEnunc = document.getElementById('mostra-enunc');
const divMostraVida = document.getElementById('mostra-vida');

if (botaoEnunc) {
    botaoEnunc.addEventListener('click', (e) => {
        e.preventDefault();
        if (divMostraEnunc) {
            divMostraEnunc.innerHTML = '';

            const paragrafo = document.createElement('p');
            const agaTres = document.createElement('h3');
            const paragrafo1 = document.createElement('p');
            const uEle = document.createElement('ul');
            const liUm = document.createElement('li');
            const liDois = document.createElement('li');
            const liTres = document.createElement('li');

            paragrafo.textContent = 'A verdade não é algo que se aprende nos livros (embora eles ajudem no mapa), mas algo que se desperta internamente';
            agaTres.textContent = 'O que é a Gnose (O conhecimento Vivo)';
            paragrafo1.textContent = 'Diferente da "episteme" (conhecimento intelectual), a Gnose é o conhecimento experiencial do Divino. É o momento em que a gota percebe que, na verdade, ela é o oceano';
            liUm.textContent = 'O Despertar: A ideia central é que o ser humano vive em um estado de "esquecimento" ou sono espiritual';
            liDois.textContent = 'A Centelha Interior: Existe uma parte do "Todo" dentro de você. Praticar a Gnose é remover as camadas de ego e ilusão para que essa centelha brilhe';
            liTres.textContent = 'Autoconhecimento: Como diria o Oráculo de Delfos (e muitos gnósticos): "Conhece-te a ti mesmo e conhecerás o universo e os deuses"';

            // CORRIGIDO: append() aceita múltiplos argumentos; appendChild() só aceita 1
            uEle.append(liUm, liDois, liTres);

            // CORRIGIDO: append() em vez de appendChild() com múltiplos args
            divMostraEnunc.append(paragrafo, agaTres, paragrafo1, uEle);
        }
    });
}

if (botaoVida) {
    botaoVida.addEventListener('click', (e) => {
        e.preventDefault();
        if (divMostraVida) {
            divMostraVida.innerHTML = '';
            divMostraVida.classList.remove('oculto'); // garante que a div apareça

            const paragrafo = document.createElement('p');
            paragrafo.className = 'card p-2 bg-dark text-light';
            paragrafo.textContent = 'Momentos em que sua consciência "escorrega" do piloto automático — você para de apenas viver e começa a observar que está vivendo. Isso é raro e valioso. A maioria das pessoas passa a vida inteira sem questionar';

            divMostraVida.appendChild(paragrafo);
        }
    });
}

// hermetismo - o Universo é mental
