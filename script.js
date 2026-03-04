function generateNumber() {
    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)
    const resultado = document.querySelector(".resultado")
    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    if (min > max) {
        resultado.style.color = "red"
        resultado.innerHTML = ("O valor mínimo tem que ser maior que o valor máximo")

    }
    if (max > min){
        resultado.style.color = "white"
        resultado.innerHTML = result
    }

}




