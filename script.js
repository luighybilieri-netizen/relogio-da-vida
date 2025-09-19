// A data de nascimento fornecida no prompt
const dataNascimento = new Date('2010-01-18T00:00:00');

function atualizarRelogio() {
    const agora = new Date();
    const diferenca = agora - dataNascimento;

    // Converte a diferença de milissegundos para os diferentes formatos de tempo
    const anos = Math.floor(diferenca / (1000 * 60 * 60 * 24 * 365.25));
    const meses = Math.floor(diferenca / (1000 * 60 * 60 * 24 * 30.44)) % 12;
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24)) % 30;
    const horas = Math.floor(diferenca / (1000 * 60 * 60)) % 24;
    const minutos = Math.floor(diferenca / (1000 * 60)) % 60;
    const segundos = Math.floor(diferenca / 1000) % 60;

    // Atualiza os elementos na página com os valores calculados
    document.getElementById('anos').innerText = anos;
    document.getElementById('meses').innerText = meses;
    document.getElementById('dias').innerText = dias;
    document.getElementById('horas').innerText = horas;
    document.getElementById('minutos').innerText = minutos;
    document.getElementById('segundos').innerText = segundos;
}

// Chama a função pela primeira vez e depois a cada segundo
atualizarRelogio();
setInterval(atualizarRelogio, 1000);