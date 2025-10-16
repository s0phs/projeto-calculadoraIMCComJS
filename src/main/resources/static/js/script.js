function validarAltura(){
    const auxAltura = document.getElementById("altura")
    const auxErro = document.getElementById("erro")
    auxErro.textContent = ""

    //atribui auxAltura para valor se tiver conteudo na variavel, se nao, atribui uma String vazia
    const valor = (auxAltura.value || "").trim().replace(",",".")
    const altura = Number(valor) //converte para numero a String

    if(!Number.isFinite(altura)){
        auxErro.textContent = "Você deve digitar um número válido (ex: 1,75)"
        auxAltura.focus()//leva o ponteiro para altura
        return false
    }

    if(altura < 0.65 || altura > 2.51) {
        auxErro.textContent = "A altura deve estar entre 0.65m e 2.51m"
        auxAltura.focus()
        return false
    }
    return true
}