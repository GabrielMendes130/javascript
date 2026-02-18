var agora = new Date()
var hora = agora.getHours()
console.log(`Agora são ${hora} horas`)
if (hora<18 && hora>=12){
    console.log('Boa Tarde')
} 
else if (hora>=18 || hora<=4){
    console.log('Boa noite!')
} 
else{
    console.log('Bom dia!')
}