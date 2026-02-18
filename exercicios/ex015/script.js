function verificar(){
    var data =new Date()
    var ano =data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    if (fano.value.length == 0 || Number(fano.value) > ano){
        window.alert('[ERRO] verifique os dados e tente novamente!')
    } else{
        var fsex= document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var gênero =''
        var img = document.createElement('img')
        img.setAttribute('id','foto')
        if (fsex[0].checked){
            gênero = 'Homem'
            if (idade >=0 && idade < 10){
                img.setAttribute('src', 'IMAGE/criançah.png')
            }else if (idade < 21){
                img.setAttribute('src', 'IMAGE/jovemh.png')

            }else if (idade < 50){
                img.setAttribute('src', 'IMAGE/homem.png')

            }else{
                img.setAttribute('src', 'IMAGE/velho.png')
            }
        } else if (fsex[1].checked) {
            gênero ='Mulher'
            if (idade >=0 && idade < 10){
                img.setAttribute('src', 'IMAGE/criançam.png')
            }else if (idade < 21){
                img.setAttribute('src', 'IMAGE/jovemm.png')
            }else if (idade < 50){
                img.setAttribute('src', 'IMAGE/mulher.png')
            }else{
                img.setAttribute('src', 'IMAGE/velha.png')
            }
        } 
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos`
        res.appendChild(img)

    }
}