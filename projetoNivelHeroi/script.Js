/*Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**"*/

let Heroi = ["Horiquini", 10500]
let ranking = ""

if(Heroi[1] <= 1000){
    ranking = "Ferro"
}else if (Heroi[1] <= 2000){
    ranking = "Bronze"
}else if (Heroi[1] <= 5000){
    ranking = "Prata"
}else if (Heroi[1] <= 7000){
    ranking = "Ouro"
}else if (Heroi[1] <=8000){
    ranking = "Platina"
}else if (Heroi[1] <=9000){
    ranking = "Ascendente"
}else if (Heroi[1] <=10000){
    ranking = "Imortal"
}else{
    ranking = "Radiante"
}

console.log("O Herói de nome " + Heroi[0] + " está no nivel de " + ranking)