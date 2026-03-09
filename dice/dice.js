const botao = document.getElementById("rolar")
const resultado = document.getElementById("resultado")
const historico = document.getElementById("historico")
const dado = document.getElementById("dado")
const som = document.getElementById("somDado")

botao.addEventListener("click", rolarCustom)

function rolarRapido(lados){

document.getElementById("quantidade").value = 1
document.getElementById("lados").value = lados
document.getElementById("bonus").value = 0

rolarCustom()

}

function rolarCustom(){

const qtd = Number(document.getElementById("quantidade").value)
const lados = Number(document.getElementById("lados").value)
const bonus = Number(document.getElementById("bonus").value)

som.currentTime = 0
som.play()

dado.classList.add("rolando")

setTimeout(()=>{

let resultados=[]
let soma=0

for(let i=0;i<qtd;i++){

let roll=Math.floor(Math.random()*lados)+1

resultados.push(roll)
soma+=roll

}

soma+=bonus

resultado.innerText=soma

let linha=document.createElement("li")

linha.innerText=`${qtd}d${lados} + ${bonus} → [${resultados.join(", ")}] = ${soma}`

historico.prepend(linha)

dado.classList.remove("rolando")

},500)

}