let personagem = null;

const periciasAtributos = {
    Acrobacia: 'DES',
    Atletismo: 'FOR',
    Furtividade: 'DES',
    Iniciativa: 'DES',
    Percepção: 'SAB',
    Investigação: 'INT',
    Vontade: 'SAB',
    Luta: 'FOR',
    Pontaria: 'DES',
    Misticismo: 'INT',
    Religião: 'SAB',
    Diplomacia: 'CAR',
    Enganação: 'CAR',
    Intimidação: 'CAR',
    Cura: 'SAB',
    Fortitude: 'CON',
    Reflexos: 'DES',
    Sobrevivência: 'SAB',
    Conhecimento: 'INT',
    Guerra: 'INT',
    Nobreza: 'INT',
    Jogatina: 'CAR',
    Pilotagem: 'DES',
    Cavalgar: 'DES',
    Ofício: 'INT',
    Atuação: 'CAR',
    Ladinagem: 'DES'
};


function carregarPersonagem() {
    const personagemAtivo = localStorage.getItem('personagemAtivo');
    if (!personagemAtivo) {
        window.location.href = 'index.html';
        return;
    }

    personagem = JSON.parse(personagemAtivo);
    
    // Carregar dados do localStorage se existirem
    const salvo = localStorage.getItem(`ficha_${personagem.id}`);
    if (salvo) {
        const dados = JSON.parse(salvo);
        Object.assign(personagem, dados);
    }

    // Atualizar foto
    document.getElementById('fotoPrincipal').src = personagem.imagem;

    // Carregar campos
    document.getElementById('inputNome').value = personagem.nome;
    document.getElementById('inputNivel').value = personagem.nivel || 1;
    document.getElementById('inputClasse').value = personagem.classe || '';

    // Atributos
    document.getElementById('atributo-FOR').value = personagem.for || 0;
    document.getElementById('atributo-DES').value = personagem.des || 0;
    document.getElementById('atributo-CON').value = personagem.con || 0;
    document.getElementById('atributo-INT').value = personagem.int || 0;
    document.getElementById('atributo-SAB').value = personagem.sab || 0;
    document.getElementById('atributo-CAR').value = personagem.car || 0;

    // Vida e Mana
    document.getElementById('vidaAtual').value = personagem.vidaAtual || 150;
    document.getElementById('vidaMax').value = personagem.vidaMax || 150;
    document.getElementById('manaAtual').value = personagem.manaAtual || 100;
    document.getElementById('manaMax').value = personagem.manaMax || 100;

    // Perícias e Ataques
    carregarPericias();
    carregarAtaques();
    carregarPodereseMagias();

    // Atualizar barras
    atualizarBarras();
}

function carregarPodereseMagias() {
    const nomePersonagem = document.getElementById('inputNome').value;
    const personagensData = localStorage.getItem('personagensData');
    const personagensObj = personagensData ? JSON.parse(personagensData) : {};
    
    let poderes = [

    ];

    let magias = [

    ];

    // Carregar poderes e magias salvos do localStorage
    if (personagensObj[nomePersonagem]) {
        if (personagensObj[nomePersonagem].poderes && personagensObj[nomePersonagem].poderes.length > 0) {
            poderes = [...poderes, ...personagensObj[nomePersonagem].poderes];
        }
        if (personagensObj[nomePersonagem].magias && personagensObj[nomePersonagem].magias.length > 0) {
            magias = [...magias, ...personagensObj[nomePersonagem].magias];
        }
    }

    const containerPoderes = document.getElementById('listaPoderes');
    containerPoderes.innerHTML = poderes.map((poder, i) => `
        <div class="item-poder-magia" onclick="togglePoder(this)">
            <div class="item-poder-magia-titulo">
                <span>${poder.nome}</span>
                <div class="item-poder-magia-acoes">
                    <span class="item-poder-magia-icone">▼</span>
                    ${!poder.padrao ? `<span class="item-poder-magia-deletar" onclick="deletarPoderMagia('poderes', '${poder.nome}', event)">✕</span>` : ''}
                </div>
            </div>
            <div class="item-poder-magia-descricao">${poder.descricao}</div>
        </div>
    `).join('');

    const containerMagias = document.getElementById('listaMagias');
    containerMagias.innerHTML = magias.map((magia, i) => `
        <div class="item-poder-magia" onclick="togglePoder(this)">
            <div class="item-poder-magia-titulo">
                <span>${magia.nome}</span>
                <div class="item-poder-magia-acoes">
                    <span class="item-poder-magia-icone">▼</span>
                    ${!magia.padrao ? `<span class="item-poder-magia-deletar" onclick="deletarPoderMagia('magias', '${magia.nome}', event)">✕</span>` : ''}
                </div>
            </div>
            <div class="item-poder-magia-descricao">${magia.descricao}</div>
        </div>
    `).join('');
}

function togglePoder(elemento) {
    elemento.classList.toggle('expandido');
}

function deletarPoderMagia(tipo, nome, event) {
    event.stopPropagation();
    
    if (!confirm(`Tem certeza que deseja deletar "${nome}"?`)) {
        return;
    }

    const nomePersonagem = document.getElementById('inputNome').value;
    const personagensData = localStorage.getItem('personagensData');
    const personagensObj = personagensData ? JSON.parse(personagensData) : {};

    if (!personagensObj[nomePersonagem]) {
        personagensObj[nomePersonagem] = { poderes: [], magias: [] };
    }

    // Remove o item do array
    if (tipo === 'poderes') {
        personagensObj[nomePersonagem].poderes = personagensObj[nomePersonagem].poderes.filter(p => p.nome !== nome);
    } else {
        personagensObj[nomePersonagem].magias = personagensObj[nomePersonagem].magias.filter(m => m.nome !== nome);
    }

    localStorage.setItem('personagensData', JSON.stringify(personagensObj));
    carregarPodereseMagias();
}

function trocarAbaPoderMagia(aba, elemento) {
    // Remover classe ativa de todas as abas
    document.querySelectorAll('.aba-poderes-magias').forEach(el => el.classList.remove('ativa'));
    
    // Adicionar classe ativa à aba clicada
    elemento.classList.add('ativa');

    // Esconder todo conteúdo
    document.querySelectorAll('.conteudo-poder-magia').forEach(el => el.classList.remove('ativo'));

    // Mostrar conteúdo selecionado
    if (aba === 'poderes') {
        document.getElementById('conteudoPoderes').classList.add('ativo');
    } else {
        document.getElementById('conteudoMagias').classList.add('ativo');
    }
}

function carregarPericias() {
    // Definir perícias com seus atributos padrão
    const pericias = [
        { nome: 'Acrobacia', atributo: 'DES' },
        { nome: 'Adestramento', atributo: 'CAR' },
        { nome: 'Atletismo', atributo: 'FOR' },
        { nome: 'Atuação', atributo: 'CAR' },
        { nome: 'Cavalgar', atributo: 'DES' },
        { nome: 'Conhecimento', atributo: 'INT' },
        { nome: 'Cura', atributo: 'SAB' },
        { nome: 'Diplomacia', atributo: 'CAR' },
        { nome: 'Enganação', atributo: 'CAR' },
        { nome: 'Fortitude', atributo: 'CON' },
        { nome: 'Furtividade', atributo: 'DES' },
        { nome: 'Guerra', atributo: 'INT' },
        { nome: 'Iniciativa', atributo: 'DES' },
        { nome: 'Intimidação', atributo: 'CAR' },
        { nome: 'Investigação', atributo: 'INT' },
        { nome: 'Jogatina', atributo: 'CAR' },
        { nome: 'Ladinagem', atributo: 'DES' },
        { nome: 'Luta', atributo: 'FOR' },
        { nome: 'Misticismo', atributo: 'INT' },
        { nome: 'Nobreza', atributo: 'INT' },
        { nome: 'Ofício', atributo: 'INT' },
        { nome: 'Percepção', atributo: 'SAB' },
        { nome: 'Pilotagem', atributo: 'DES' },
        { nome: 'Pontaria', atributo: 'DES' },
        { nome: 'Reflexos', atributo: 'DES' },
        { nome: 'Religião', atributo: 'SAB' },
        { nome: 'Sobrevivência', atributo: 'SAB' },
        { nome: 'Vontade', atributo: 'CAR' }
    ];

    // Obter valores dos atributos
    const atributosValores = {
        'FOR': parseInt(document.getElementById('atributo-FOR')?.value || 10),
        'DES': parseInt(document.getElementById('atributo-DES')?.value || 10),
        'CON': parseInt(document.getElementById('atributo-CON')?.value || 10),
        'INT': parseInt(document.getElementById('atributo-INT')?.value || 10),
        'SAB': parseInt(document.getElementById('atributo-SAB')?.value || 10),
        'CAR': parseInt(document.getElementById('atributo-CAR')?.value || 10)
    };

    // Obter nível do personagem
    const nivelPersonagem = parseInt(document.getElementById('inputNivel')?.value || 1);

    // Calcular bônus de treinamento baseado no nível
    let bonusTreinamento = 0;
    if (nivelPersonagem >= 15) {
        bonusTreinamento = 6;
    } else if (nivelPersonagem >= 7) {
        bonusTreinamento = 4;
    } else {
        bonusTreinamento = 2;
    }

    const container = document.getElementById('periciasContainer');
    
    let html = `
        <table class="tabela-pericias">
            <thead>
                <tr>
                    <th style="width: 25px;"></th>
                    <th style="text-align: left;">PERÍCIAS</th>
                    <th style="width: 50px; text-align: center;">TOTAL</th>
                    <th style="width: 60px; text-align: center;">Atributo</th>
                    <th style="width: 40px; text-align: center;">Treino</th>
                    <th style="width: 50px; text-align: center;">Outros</th>
                </tr>
            </thead>
            <tbody>
    `;

    pericias.forEach((pericia, i) => {
        // Obter atributo selecionado (padrão ou customizado)
        const atributoSelecionado = document.querySelector(`select[data-pericia-atributo="${i}"]`)?.value || pericia.atributo;
        
        // Obter se é treinado
        const isTreinado = document.querySelector(`input[data-pericia-treino="${i}"]`)?.checked || false;
        
        // Obter modificadores adicionais (outros)
        const outrosValor = parseInt(document.querySelector(`input[data-pericia-outros="${i}"]`)?.value || 0);
        
        // Obter o valor do atributo chave (sem modificador)
        const valorAtributo = atributosValores[atributoSelecionado];
        
        // Calcular bônus de treinamento a ser aplicado
        const bonusTreinoAplicado = isTreinado ? bonusTreinamento : 0;
        
        // Calcular total (atributo + treino + outros)
        const total = valorAtributo + bonusTreinoAplicado + outrosValor;

        html += `
            <tr>
                <td><img src="d20.svg" alt="D20" class="btn-d20" onclick="rolarD20Pericia('${pericia.nome}', ${i})" style="width: 24px; height: 24px; cursor: pointer;"></td>
                <td class="pericia-nome">${pericia.nome}</td>
                <td class="pericia-total">${total >= 0 ? '+' : ''}${total}</td>
                <td>
                    <select class="select-atributo" data-pericia-atributo="${i}" data-perincia="${i}" onchange="salvarDados(); carregarPericias()">
                        <option value="FOR" ${atributoSelecionado === 'FOR' ? 'selected' : ''}>FOR</option>
                        <option value="DES" ${atributoSelecionado === 'DES' ? 'selected' : ''}>DES</option>
                        <option value="CON" ${atributoSelecionado === 'CON' ? 'selected' : ''}>CON</option>
                        <option value="INT" ${atributoSelecionado === 'INT' ? 'selected' : ''}>INT</option>
                        <option value="SAB" ${atributoSelecionado === 'SAB' ? 'selected' : ''}>SAB</option>
                        <option value="CAR" ${atributoSelecionado === 'CAR' ? 'selected' : ''}>CAR</option>
                    </select>
                </td>
                <td><input type="checkbox" class="checkbox-treino" data-pericia-treino="${i}" data-perincia="${i}" ${isTreinado ? 'checked' : ''} onchange="salvarDados(); carregarPericias()"></td>
                <td><input type="number" class="input-pequeno" data-pericia-outros="${i}" value="${outrosValor}" onchange="salvarDados(); carregarPericias()"></td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}

function carregarAtaques() {
    const ataques = [
        { nome: 'Adaga', dano: '3d6' },
        { nome: 'Espada', dano: '2d8' }
    ];

    const container = document.getElementById('ataquesContainer');
    container.innerHTML = ataques.map((ataque, i) => `
        <div class="item-lista">
            <span class="item-nome">${ataque.nome}</span>
            <span class="item-valor">${ataque.dano}</span>
        </div>
    `).join('');
}

function atualizarBarras() {
    const vidaAtual = parseInt(document.getElementById('vidaAtual').value) || 0;
    const vidaMax = parseInt(document.getElementById('vidaMax').value) || 1;
    const manaAtual = parseInt(document.getElementById('manaAtual').value) || 0;
    const manaMax = parseInt(document.getElementById('manaMax').value) || 1;

    const vidaPorcentagem = Math.max(0, Math.min(100, (vidaAtual / vidaMax) * 100));
    const manaPorcentagem = Math.max(0, Math.min(100, (manaAtual / manaMax) * 100));

    document.getElementById('preencheVida').style.height = vidaPorcentagem + '%';
    document.getElementById('preencheMana').style.height = manaPorcentagem + '%';

    salvarDados();
}

function aumentarVida(valor) {
    const vidaInput = document.getElementById('vidaAtual');
    const vidaMax = parseInt(document.getElementById('vidaMax').value) || 1;
    let novaVida = parseInt(vidaInput.value) || 0;
    novaVida = Math.min(vidaMax, novaVida + valor);
    vidaInput.value = novaVida;
    atualizarBarras();
}

function diminuirVida(valor) {
    const vidaInput = document.getElementById('vidaAtual');
    let novaVida = parseInt(vidaInput.value) || 0;
    novaVida = Math.max(0, novaVida - valor);
    vidaInput.value = novaVida;
    atualizarBarras();
}

function aumentarMana(valor) {
    const manaInput = document.getElementById('manaAtual');
    const manaMax = parseInt(document.getElementById('manaMax').value) || 1;
    let novaMana = parseInt(manaInput.value) || 0;
    novaMana = Math.min(manaMax, novaMana + valor);
    manaInput.value = novaMana;
    atualizarBarras();
}

function diminuirMana(valor) {
    const manaInput = document.getElementById('manaAtual');
    let novaMana = parseInt(manaInput.value) || 0;
    novaMana = Math.max(0, novaMana - valor);
    manaInput.value = novaMana;
    atualizarBarras();
}

function salvarDados() {
    if (!personagem) return;

    const dados = {
        nome: document.getElementById('inputNome').value,
        nivel: parseInt(document.getElementById('inputNivel').value) || 1,
        classe: document.getElementById('inputClasse').value,
        for: parseInt(document.getElementById('atributo-FOR').value) || 0,
        des: parseInt(document.getElementById('atributo-DES').value) || 0,
        con: parseInt(document.getElementById('atributo-CON').value) || 0,
        int: parseInt(document.getElementById('atributo-INT').value) || 0,
        sab: parseInt(document.getElementById('atributo-SAB').value) || 0,
        car: parseInt(document.getElementById('atributo-CAR').value) || 0,
        vidaAtual: parseInt(document.getElementById('vidaAtual').value) || 0,
        vidaMax: parseInt(document.getElementById('vidaMax').value) || 0,
        manaAtual: parseInt(document.getElementById('manaAtual').value) || 0,
        manaMax: parseInt(document.getElementById('manaMax').value) || 0
    };

    localStorage.setItem(`ficha_${personagem.id}`, JSON.stringify(dados));
}

function atualizarNomeInicio() {
    salvarDados();
    const personagens = JSON.parse(localStorage.getItem('personagens')) || [];
    const index = personagens.findIndex(p => p.id === personagem.id);
    if (index !== -1) {
        personagens[index].nome = document.getElementById('inputNome').value;
        localStorage.setItem('personagens', JSON.stringify(personagens));
    }
}

function rolarDado(lados, nome) {
    const resultado = Math.floor(Math.random() * lados) + 1;
    document.getElementById('nomeDado').textContent = nome;
    document.getElementById('numeroResultado').textContent = resultado;
    document.getElementById('modalResultado').classList.add('ativo');
}

function rolarD20Pericia(nomePericia, indicePeriencia) {
    // Busca o atributo selecionado para a perícia
    const selectAtributo = document.querySelector(`select[data-perincia="${indicePeriencia}"]`);
    const atributoSelecionado = selectAtributo ? selectAtributo.value : periciasAtributos[nomePericia];
    
    // Busca o checkbox de treino
    const checkboxTreino = document.querySelector(`input[type="checkbox"][data-perincia="${indicePeriencia}"]`);
    const temTreino = checkboxTreino ? checkboxTreino.checked : false;
    
    // Busca o campo "Outros"
    const inputOutros = document.querySelector(`input[data-perincia-outros="${indicePeriencia}"]`);
    const outrosValor = inputOutros ? parseInt(inputOutros.value) || 0 : 0;
    
    // Pega o nível do personagem
    const nivelPersonagem = parseInt(document.getElementById('inputNivel').value) || 1;
    
    // Pega o valor do atributo chave (sem modificador)
    const valorAtributo = parseInt(document.getElementById(`atributo-${atributoSelecionado}`).value) || 0;
    
    // Calcula o bônus de treino baseado no nível
    let bonusTreino = 0;
    if (temTreino) {
        if (nivelPersonagem >= 15) bonusTreino = 6;
        else if (nivelPersonagem >= 7) bonusTreino = 4;
        else bonusTreino = 2;
    }
    
    // Rola o d20
    const d20 = Math.floor(Math.random() * 20) + 1;
    
    // Calcula o total: d20 + atributo + treino + outros
    const total = d20 + valorAtributo + bonusTreino + outrosValor;
    
    // Determina o tipo de resultado
    let tipoResultado = '';
    let corResultado = '';
    if (d20 === 20) {
        tipoResultado = '✨ CRÍTICO SUCESSO! ✨';
        corResultado = '#FFD700';
    } else if (d20 === 1) {
        tipoResultado = '✗ CRÍTICA FALHA! ✗';
        corResultado = '#FF6B6B';
    } else if (total >= 15) {
        tipoResultado = '✓ SUCESSO';
        corResultado = '#4CAF50';
    } else {
        tipoResultado = '✗ FALHA';
        corResultado = '#FF9800';
    }
    
    // Preenche o modal
    document.getElementById('nomePericiaModal').textContent = nomePericia.toUpperCase();
    document.getElementById('d20Resultado').textContent = d20;
    document.getElementById('d20Resultado').style.color = corResultado;
    document.getElementById('atributoUsado').textContent = `${atributoSelecionado}:`;
    document.getElementById('bonusAtributoModal').textContent = valorAtributo >= 0 ? `+${valorAtributo}` : `${valorAtributo}`;
    document.getElementById('bonusTreinoModal').textContent = temTreino ? `+${bonusTreino}` : '+0';
    document.getElementById('bonusOutrosModal').textContent = outrosValor >= 0 ? `+${outrosValor}` : `${outrosValor}`;
    document.getElementById('totalResultado').textContent = total;
    document.getElementById('totalResultado').style.color = corResultado;
    document.getElementById('tipoResultado').textContent = tipoResultado;
    document.getElementById('tipoResultado').style.color = corResultado;
    
    // Mostra o modal
    document.getElementById('modalTestePerincia').classList.add('ativo');
}

function fecharModalTestePerincia() {
    document.getElementById('modalTestePerincia').classList.remove('ativo');
}

function fecharModal() {
    document.getElementById('modalResultado').classList.remove('ativo');
}

function voltarInicio() {
    salvarDados();
    localStorage.removeItem('personagemAtivo');
    window.location.href = 'index.html';
}

function abrirModalPoderMagia() {
    document.getElementById('tipoPoderMagia').value = 'poderes';
    document.getElementById('nomePoderMagia').value = '';
    document.getElementById('descricaoPoderMagia').value = '';
    document.getElementById('modalPoderMagia').classList.add('ativo');
}

function fecharModalPoderMagia() {
    document.getElementById('modalPoderMagia').classList.remove('ativo');
}

function salvarPoderMagia() {
    const tipo = document.getElementById('tipoPoderMagia').value;
    const nome = document.getElementById('nomePoderMagia').value.trim();
    const descricao = document.getElementById('descricaoPoderMagia').value.trim();

    if (!nome) {
        alert('Por favor, insira um nome para o poder/magia');
        return;
    }

    const personagensData = localStorage.getItem('personagensData');
    const personagensObj = personagensData ? JSON.parse(personagensData) : {};
    const nomePersonagem = document.getElementById('inputNome').value;

    if (!personagensObj[nomePersonagem]) {
        personagensObj[nomePersonagem] = { poderes: [], magias: [] };
    }

    personagensObj[nomePersonagem][tipo].push({
        nome: nome,
        descricao: descricao
    });

    localStorage.setItem('personagensData', JSON.stringify(personagensObj));
    carregarPodereseMagias();
    fecharModalPoderMagia();
}

// Fechar modal ao clicar fora
document.getElementById('modalResultado').addEventListener('click', function(e) {
    if (e.target === this) {
        fecharModal();
    }
});

const modalPoderMagia = document.getElementById('modalPoderMagia');
if (modalPoderMagia) {
    modalPoderMagia.addEventListener('click', function(e) {
        if (e.target === this) {
            fecharModalPoderMagia();
        }
    });
}

// Inicializar
carregarPersonagem();
