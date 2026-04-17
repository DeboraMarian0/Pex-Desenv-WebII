function mensagemUsuario() {
    const nome = document.getElementById("nome").value.trim() //remove espaços em branco no início e no final
    const email = document.getElementById("login").value.trim()
    const telefone = document.getElementById("telefone").value.trim()
    const motivo = document.getElementById("motivo").value.trim()
    const mensagem = document.getElementById("mensagem").value.trim()
    const erro = document.getElementById("erro")
    const numero = "4788286146"

    erro.style.color = "red"

    if (nome === ""  || motivo === "") {
        if (nome === "") {
            erro.innerHTML = "Preencha o campo Nome completo"
        } else if (motivo === "") {
            erro.innerHTML = "Selecione o motivo do contato"
        } 
     
    } else {
        erro.innerHTML = ""
        
        let texto = `Olá, Aline! Gostaria de agendar uma consulta.\n \nNome: ${nome} \nMotivo: ${motivo}`
    
        if (email !== "") texto += `\nE-mail: ${email}`
        if (telefone !== "") texto += `\nTelefone: ${telefone}`
        if (mensagem !== "") texto += `\n\nMensagem: ${mensagem}`;
        
        const url = `http://wa.me/${numero}?text=${encodeURIComponent(texto)}`
        window.open(url, "_blank")
    }
}