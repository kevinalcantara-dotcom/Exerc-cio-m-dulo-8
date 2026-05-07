// Array para armazenar os contatos
const contatos = [];

// Função para validar os campos
function validarCampos() {
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const erroNome = document.getElementById('erroNome');
    const erroTelefone = document.getElementById('erroTelefone');

    erroNome.textContent = '';
    erroTelefone.textContent = '';

    let valido = true;

    if (nome === '') {
        erroNome.textContent = 'Por favor, insira um nome';
        valido = false;
    }

    if (telefone === '') {
        erroTelefone.textContent = 'Por favor, insira um telefone';
        valido = false;
    } else if (telefone.length < 10) {
        erroTelefone.textContent = 'Telefone deve ter pelo menos 10 dígitos';
        valido = false;
    }

    return valido;
}

// Função para adicionar contato
function adicionarContato() {
    if (!validarCampos()) {
        return;
    }

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();

    // Criar objeto de contato
    const contato = {
        id: Date.now(),
        nome: nome,
        telefone: telefone
    };

    // Adicionar ao array
    contatos.push(contato);

    // Limpar os campos
    document.getElementById('nome').value = '';
    document.getElementById('telefone').value = '';

    // Atualizar a tabela
    atualizarTabela();

    // Focar no campo de nome para novo cadastro
    document.getElementById('nome').focus();
}

// Função para atualizar a tabela
function atualizarTabela() {
    const corpoTabela = document.getElementById('corpoTabela');
    const linhaVazia = document.getElementById('linhaVazia');

    if (contatos.length === 0) {
        corpoTabela.innerHTML = '<tr id="linhaVazia"><td colspan="3" class="empty-message">Nenhum contato cadastrado. Adicione um novo!</td></tr>';
        return;
    }

    corpoTabela.innerHTML = '';

    contatos.forEach(contato => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${contato.nome}</td>
            <td>${contato.telefone}</td>
            <td>
                <button class="btn-delete" onclick="deletarContato(${contato.id})">Deletar</button>
            </td>
        `;
        corpoTabela.appendChild(linha);
    });
}

// Função para deletar contato
function deletarContato(id) {
    const indice = contatos.findIndex(contato => contato.id === id);
    if (indice > -1) {
        contatos.splice(indice, 1);
        atualizarTabela();
    }
}

// Permitir adicionar contato ao pressionar Enter
document.getElementById('telefone').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        adicionarContato();
    }
});

document.getElementById('nome').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        adicionarContato();
    }
});
