const xp = 10.005
let elo = ""
const nome = 'Marcos'
if (xp < 1.000){
    elo = 'Ferro'
}else if(xp > 1.001 && xp < 2.000 ){
    elo = 'Bronze'
}else if(xp > 2.001  && xp < 5.000 ){
    elo = 'Prata'
}else if(xp > 5.001 && xp < 6.000 ){
    elo = 'Ouro'
}else if(xp > 7.001 && xp < 8.000 ){
    elo = 'Platina'
}else if(xp > 8.001 && xp < 9.000 ){
    elo = 'Ascendente'
}else if(xp > 9.001 && xp < 10.000 ){
    elo = 'Imortal'
}else if(xp > 10.001 ){
    elo = 'Radiante'
}

console.log(`O Herói de nome ${nome} está no elo de ${elo}`);
