function mensagemUsuario() {
    
    const nomeInput = document.getElementById("nome");
    const motivoInput = document.getElementById("motivo");
    
    // Reseta o estado de erro antes de validar novamente
    nomeInput.classList.remove('is-invalid');
    motivoInput.classList.remove('is-invalid');

    let erro = false;

    if (nomeInput.value.trim() === "") {
        nomeInput.classList.add('is-invalid');
        erro = true;
    }

    if (motivoInput.value.trim() === "" || motivoInput.value === "Selecione...") {
        motivoInput.classList.add('is-invalid');
        erro = true;
    }

    // Se houver erro, para aqui
    if (erro) return;

    // Se estiver tudo ok, prossegue com o envio
    const nome = nomeInput.value.trim();
    const email = document.getElementById("login").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const motivo = motivoInput.value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const numero = "4788286146";
        
    let texto = `Olá, Aline! Gostaria de agendar uma consulta.\n \nNome: ${nome} \nMotivo: ${motivo}`;
    
    if (email !== "") texto += `\nE-mail: ${email}`;
    if (telefone !== "") texto += `\nTelefone: ${telefone}`;
    if (mensagem !== "") texto += `\n\nMensagem: ${mensagem}`;
        
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
}
    
function rolarDireita() {
  const carrossel = document.getElementById('carrossel');
  // rola o tamanho de um card (300px) + o gap (20px)
  carrossel.scrollLeft += 320;
}

function rolarEsquerda() {
  const carrossel = document.getElementById('carrossel');
  carrossel.scrollLeft -= 320;
}