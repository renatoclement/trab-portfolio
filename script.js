document
.getElementById("form")
.addEventListener("submit", function(e){

    e.preventDefault();

    let nome =
    document.getElementById("nome").value;

    let email =
    document.getElementById("email").value;

    let mensagem =
    document.getElementById("mensagem").value;

    // Validação
    if(nome === "" ||
       email === "" ||
       mensagem === ""){

        alert("Preencha todos os campos!");
        return;
    }

    // Validação de email
    if(!email.includes("@")){

        alert("Digite um email válido!");
        return;
    }

    // Mensagem de sucesso
    document
    .getElementById("msg")
    .innerText =
    "Mensagem enviada com sucesso!";

    // Limpa formulário
    document
    .getElementById("form")
    .reset();

});