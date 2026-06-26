const API_URL = 'http://localhost:3000/acompanhantes';
async function carregarAcompanhantes() {
    const resposta = await fetch(API_URL);
    const acompanhantes = await resposta.json();
    const lista = document.getElementById('lista');
    
    lista.innerHTML = '';
    
    acompanhantes.forEach(acompanhante => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${acompanhante.nome}</td>
            <td>${acompanhante.email}</td>
            <td>${acompanhante.telefone}</td>
            <td>
                <button onclick="prepararEdicao(${acompanhante.id}, '${acompanhante.nome}', '${acompanhante.email}',
                '${acompanhante.telefone}')">
                    Editar
                </button>
                <button onclick="excluirContato(${acompanhante.id})">
                    Excluir
                </button>
            </td>
        `;
        lista.appendChild(linha);
    });
}

function validarFrontend(nome, email, telefone) {
    if (!nome) {
        alert('Informe o nome.');
        return false;
    }
    if (!email) {
        alert('Informe o email.');
        return false;
    }
    if (!email.includes('@')) {
        alert('Informe um email válido.');
        return false;
    }
    if (!telefone) {
        alert('Informe o telefone.');
        return false;
    }
    return true;
}

async function salvar() {
    const id = document.getElementById('id').value;
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    
    if (!validarFrontend(nome, email, telefone)) {
        return;
    }

    const acompanhante = { nome, email, telefone };
    
    let resposta;
    
    if (id) {
        resposta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(acompanhante)
        });
    } else {
        resposta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(acompanhante)
        });
    }
    if (!resposta.ok) {
        const erro = await resposta.json();
        alert(erro.erro || 'Erro ao salvar acompanhante.');
        return;
    }

    limparFormulario();
    carregarContatos();
}

function prepararEdicao(id, nome, email, telefone) {
    document.getElementById('id').value = id;
    document.getElementById('nome').value = nome;
    document.getElementById('email').value = email;
    document.getElementById('telefone').value = telefone;
}

async function excluirAcompanhante(id) {
    const confirma = confirm('Deseja excluir este acompanhante?');
    if (!confirma) {
        return;
    }

    const resposta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    if (!resposta.ok) {
        const erro = await resposta.json();
        alert(erro.erro || 'Erro ao excluir acompanhante.');
        return;
    }
    carregarAcompanhantes();
}

function limparFormulario() {
    document.getElementById('id').value = '';
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefone').value = '';
}

carregarAcompanhantes();
