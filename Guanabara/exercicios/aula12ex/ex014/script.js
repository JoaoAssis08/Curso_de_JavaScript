function carregar(){
    var msg = document.getElementById('msg')
    var img = document.getElementById('immagem')
    var data = new Date()
    var hora = data.getHours()
    //var hora = 20;
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12){
        //BOM DIA!
        img.src = 'imagens/manha.png'
        document.body.style.background = '#E0C171'
    } else if (hora >= 12 && hora <= 18){
        //BOA TARDE!
        img.src = 'imagens/tarde.png'
        document.body.style.background = '#E9953D'
    } else{
        //BOA NOITE!
        img.src = 'imagens/noite.png'
        document.body.style.background = '#3E312B'
    }

}