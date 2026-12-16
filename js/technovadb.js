// Aviso informativo: não bloqueia a navegação nem esconde o conteúdo.
const aviso = document.getElementById("aviso-manutencao");
if (aviso) {
    aviso.hidden = false;
    window.setTimeout(() => { aviso.hidden = true; }, 3000);
}
