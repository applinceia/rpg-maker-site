// SCROLL DO CATALOGO

const catalogo = document.getElementById("catalogo")

const btnEsquerda = document.querySelector(".scroll-btn.esquerda")
const btnDireita = document.querySelector(".scroll-btn.direita")

btnDireita.addEventListener("click", () => {

catalogo.scrollBy({
left:300,
behavior:"smooth"
})

})

btnEsquerda.addEventListener("click", () => {

catalogo.scrollBy({
left:-300,
behavior:"smooth"
})

})

// PESQUISA DE SALAS

const inputPesquisa = document.getElementById("pesquisaSala")

inputPesquisa.addEventListener("keyup", function(){

let filtro = inputPesquisa.value.toLowerCase()

let linhas = document.querySelectorAll("#tabelaSalas tbody tr")

linhas.forEach(linha => {

let nomeSala = linha.children[1].innerText.toLowerCase()

if(nomeSala.includes(filtro)){

linha.style.display = ""

}else{

linha.style.display = "none"

}

})

})



// MENU MOBILE

const menuMobile = document.getElementById("menu-mobile")
const menu = document.getElementById("menu")

menuMobile.addEventListener("click", () => {

menu.classList.toggle("ativo")

})



// ANIMAÇÃO AO APARECER

const elementos = document.querySelectorAll("section, .rpg-destaque")

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("mostrar")

}

})

})

elementos.forEach(el => observer.observe(el))