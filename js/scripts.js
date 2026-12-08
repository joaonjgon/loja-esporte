/* ===========================================================
   Scripts do site - JavaScript simples com Bootstrap 5
   =========================================================== */

// 1) Ativa todos os Tooltips da pagina
document.addEventListener("DOMContentLoaded", function () {
  var lista = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  lista.forEach(function (elemento) {
    new bootstrap.Tooltip(elemento);
  });
});

// 2) Mostra o Toast (aviso flutuante) quando o botao e clicado
function mostrarToast() {
  var elemento = document.getElementById("meuToast");
  if (elemento) {
    var toast = new bootstrap.Toast(elemento);
    toast.show();
  }
}

// 3) Formulario de contato: mostra o Spinner e depois o Toast
function enviarFormulario(evento) {
  evento.preventDefault();

  var botao = document.getElementById("botaoEnviar");
  var carregando = document.getElementById("spinnerEnvio");

  botao.disabled = true;
  carregando.classList.remove("d-none");

  setTimeout(function () {
    botao.disabled = false;
    carregando.classList.add("d-none");
    mostrarToast();
    document.getElementById("formContato").reset();
  }, 1500);
}
