// Dados iniciais de exemplo (simulando o "currículo" e credibilidade dos palestrantes)
const encontrosIniciais = [
    {
        id: 1,
        titulo: "O Mito da Caverna na Era das Redes Sociais",
        organizador: "Helena Vasconcelos",
        palestrasFeitas: 14,
        aprovacao: "98%",
        categoria: "Filosofia",
        local: "Praça da Liberdade - Coreto Central",
        data: "Domingo, 10h00",
        descricao: "Uma roda de conversa aberta sobre como Platão explicaria os algoritmos atuais e nossas bolhas sociais.",
        confirmados: 12,
        usuarioConfirmou: false
    },
    {
        id: 2,
        titulo: "Inteligência Emocional e Ansiedade Moderna",
        organizador: "Marcos Vinícius",
        palestrasFeitas: 8,
        aprovacao: "95%",
        categoria: "Psicologia",
        local: "Parque Municipal - Gramado Norte",
        data: "Sábado, 16h30",
        descricao: "Técnicas práticas da psicologia cognitiva para lidar com a pressa e o excesso de cobrança.",
        confirmados: 19,
        usuarioConfirmou: false
    },
    {
        id: 3,
        titulo: "Ikigai: Encontrando seu Propósito de Vida",
        organizador: "Clara Mendes",
        palestrasFeitas: 21,
        aprovacao: "100%",
        categoria: "Autoconhecimento",
        local: "Jardim Botânico - Café ao Ar Livre",
        data: "Sexta, 18h00",
        descricao: "Dinâmica em grupo para mapear o que você ama fazer, o que faz bem e o que o mundo precisa.",
        confirmados: 7,
        usuarioConfirmou: false
    }
];

// Carrega do LocalStorage ou usa os iniciais
let encontros = JSON.parse(localStorage.getItem('acervo_encontros')) || encontrosIniciais;
let filtroAtual = 'Todos';

function salvarDados() {
    localStorage.setItem('acervo_encontros', JSON.stringify(encontros));
}

function renderizarEncontros() {
    const lista = document.getElementById('lista-encontros');
    lista.innerHTML = '';

    const filtrados = filtroAtual === 'Todos' 
        ? encontros 
        : encontros.filter(e => e.categoria === filtroAtual);

    filtrados.forEach(encontro => {
        const card = document.createElement('div');
        card.className = 'card';

        const textoBotao = encontro.usuarioConfirmou 
            ? `✓ Presença Confirmada (${encontro.confirmados})` 
            : `Confirmar Presença (${encontro.confirmados} vão)`;

        const classeBotao = encontro.usuarioConfirmou ? 'btn-participar confirmado' : 'btn-participar';

        card.innerHTML = `
            <div>
                <span class="badge-categoria">${encontro.categoria}</span>
                <h3>${encontro.titulo}</h3>
                <p class="card-desc">${encontro.descricao}</p>
                
                <div class="info-local">
                    <span><i class="ph-fill ph-map-pin"></i> ${encontro.local}</span>
                    <span><i class="ph-fill ph-calendar"></i> ${encontro.data}</span>
                </div>
            </div>

            <div>
                <div class="organizador-box">
                    <div class="organizador-nome">
                        <span><i class="ph-fill ph-user-circle"></i> ${encontro.organizador}</span>
                        <span title="Credibilidade verificada">⭐ ${encontro.aprovacao}</span>
                    </div>
                    <div class="credibilidade">
                        Currículo: ${encontro.palestrasFeitas} encontros realizados
                    </div>
                </div>

                <button class="${classeBotao}" onclick="alternarPresenca(${encontro.id})">
                    ${textoBotao}
                </button>
            </div>
        `;
        lista.appendChild(card);
    });
}

// Função para confirmar presença
function alternarPresenca(id) {
    const encontro = encontros.find(e => e.id === id);
    if (encontro) {
        if (encontro.usuarioConfirmou) {
            encontro.confirmados--;
            encontro.usuarioConfirmou = false;
        } else {
            encontro.confirmados++;
            encontro.usuarioConfirmou = true;
        }
        salvarDados();
        renderizarEncontros();
    }
}

// Função de filtro por categoria
function filtrar(categoria) {
    filtroAtual = categoria;
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('ativo');
        if (btn.innerText === categoria) btn.classList.add('ativo');
    });
    renderizarEncontros();
}

// Adicionar novo encontro pelo formulário
document.getElementById('form-encontro').addEventListener('submit', function(e) {
    e.preventDefault();

    const novoEncontro = {
        id: Date.now(),
        titulo: document.getElementById('titulo').value,
        organizador: document.getElementById('organizador').value,
        palestrasFeitas: 1, // Começa o currículo com 1!
        aprovacao: "Novo",
        categoria: document.getElementById('categoria').value,
        local: document.getElementById('local').value,
        data: document.getElementById('data').value,
        descricao: document.getElementById('descricao').value,
        confirmados: 1,
        usuarioConfirmou: true
    };

    encontros.unshift(novoEncontro); // Adiciona no topo
    salvarDados();
    renderizarEncontros();
    this.reset(); // Limpa o formulário
});

// Inicializa a tela
renderizarEncontros();