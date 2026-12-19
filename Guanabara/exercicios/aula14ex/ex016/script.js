function contar() {
    let ini = document.getElementById('inicio')
    let fim = document.getElementById('fim')
    let passo = document.getElementById('passo')
    let res = document.getElementById('res')

    let i = Number(ini.value)
    let f = Number(fim.value)
    let p = Number(passo.value)

    if (ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0) {
        res.innerHTML = 'Impossível contar! Preencha todos os campos.'
    } else if (i <= 0 || f <= 0 || p <= 0) {
        res.innerHTML = 'Erro: nenhum valor pode ser 0 ou negativo!'
    } else if (p > f) {
        res.innerHTML = 'Erro: o passo não pode ser maior que o fim!'
    } else {
        res.innerHTML = 'Contando: <br>'
        for (let c = i; c <= f; c += p) {
            res.innerHTML += `${c} 👉 `
        }
        res.innerHTML += '🏁'
    }
}