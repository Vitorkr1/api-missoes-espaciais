
const API_URL = '/missions';

const form = document.getElementById('missionForm');
const lista = document.getElementById('missionsList');

let idEdicao = null;

const campos = [
    'name', 'crew', 'spacecraft',
    'destination', 'status', 'duration'
];

// READ
async function listarMissoes() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Erro ao buscar missões');
        }

        const missoes = await response.json();

        lista.replaceChildren();

        if (missoes.length === 0) {
            lista.textContent = 'Nenhuma missão cadastrada.';
            return;
        }

        missoes.forEach(missao => {
            const card = document.createElement('div');
            card.className = 'mission-card';

            const titulo = document.createElement('h3');
            titulo.textContent = missao.name;

            const detalhes = document.createElement('p');
            detalhes.textContent = `
                Tripulação: ${missao.crew} |
                Nave: ${missao.spacecraft} |
                Destino: ${missao.destination} |
                Status: ${missao.status} |
                Duração: ${missao.duration} dias
            `;

            const editar = document.createElement('button');
            editar.textContent = 'Editar';
            editar.onclick = () => editarMissao(missao.id);

            const excluir = document.createElement('button');
            excluir.textContent = 'Excluir';
            excluir.className = 'delete';
            excluir.onclick = () => excluirMissao(missao.id);

            card.append(titulo, detalhes, editar, excluir);
            lista.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        lista.textContent = 'Erro ao carregar missões.';
    }
}

// CREATE e UPDATE
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const mission = {
        name: document.getElementById('name').value,
        crew: document.getElementById('crew').value,
        spacecraft: document.getElementById('spacecraft').value,
        destination: document.getElementById('destination').value,
        status: document.getElementById('status').value,
        duration: Number(document.getElementById('duration').value)
    };

    const url = idEdicao !== null
        ? `${API_URL}/${idEdicao}`
        : API_URL;

    const method = idEdicao !== null ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(mission)
        });

        const resultado = await response.json();

        if (!response.ok) {
            alert(resultado.message);
            return;
        }

        alert(idEdicao !== null
            ? 'Missão atualizada!'
            : 'Missão cadastrada!');

        limparFormulario();
        listarMissoes();

    } catch (error) {
        console.error(error);
        alert('Erro ao conectar com a API');
    }
});

// Buscar missão para edição
async function editarMissao(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const missao = await response.json();

        if (!response.ok) {
            alert(missao.message);
            return;
        }

        campos.forEach(campo => {
            document.getElementById(campo).value = missao[campo];
        });

        idEdicao = id;

        form.querySelector('button[type="submit"]')
            .textContent = 'Atualizar missão';

        form.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error(error);
        alert('Erro ao buscar missão');
    }
}

// DELETE
async function excluirMissao(id) {
    if (!confirm('Deseja realmente excluir esta missão?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const resultado = await response.json();

        if (!response.ok) {
            alert(resultado.message);
            return;
        }

        alert(resultado.message);

        if (idEdicao === id) {
            limparFormulario();
        }

        listarMissoes();

    } catch (error) {
        console.error(error);
        alert('Erro ao excluir missão');
    }
}

function limparFormulario() {
    form.reset();
    idEdicao = null;

    form.querySelector('button[type="submit"]')
        .textContent = 'Cadastrar';
}

listarMissoes();
