// Função responsável por mostrar o formulário de pagamento correspondente ao tipo selecionado.
function initPagamento() {
    const radios = document.querySelectorAll('input[name="pgto"]');
    const fieldsets = document.querySelectorAll('fieldset[id^="pgto-"]');

    if (!radios.length || !fieldsets.length) {
        return;
    }

    function mostrarPagamento() {
        fieldsets.forEach(fs => fs.style.display = 'none');
        const selecionado = document.querySelector('input[name="pgto"]:checked');
        if (selecionado) {
            const section = document.getElementById(`pgto-${selecionado.value}`);
            if (section) section.style.display = 'block';
        }
    }

    radios.forEach(radio => {
        radio.addEventListener('change', mostrarPagamento);
    });

    mostrarPagamento();
}

// Função responsável por exibir ou ocultar os campos extras do agendamento quando a tele-busca for selecionada.
function initTelebusca() {
    const telebusca = document.getElementById('telebuscasimounao');
    const simTelebusca = document.getElementById('sim-telebusca');

    if (!telebusca || !simTelebusca) {
        return;
    }

    function atualizarTelebusca() {
        simTelebusca.style.display = telebusca.value === 'sim' ? 'block' : 'none';
    }

    telebusca.addEventListener('change', atualizarTelebusca);
    atualizarTelebusca();
}

// Inicializa as interações após o carregamento completo do HTML.
document.addEventListener('DOMContentLoaded', function () {
    initPagamento();
    initTelebusca();
});
