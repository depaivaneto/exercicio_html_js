document.getElementById('meuFormulario').addEventListener('submit', function(event){
event.preventDefault();

const campoA = parseFloat(document.getElementById('campoA').value);
const campoB = parseFloat (document.getElementById('campoB').value);
const mensagem = document.getElementById('mensagem');

if (campoB > campoA){
    mensagem.textContent = 'formulario válido!';
    mensagem.style.color = 'green';  
}
else {
    mensagem.textContent = 'formulario invalido! campo B precisa ser maior que campo A';
    mensagem.style.color = 'red';
}
})
