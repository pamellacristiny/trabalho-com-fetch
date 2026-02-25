const botao = document.getElementById("botao");
const texto = document.getElementById("texto");
const imagem = document.getElementById("imagem");

botao.addEventListener("click", ()=>{
    fetch("https://pokeapi.co/api/v2/pokemon/4")
    .then(resposta => resposta.json())
   .then(dados => {
    texto.textcontent = dados. name;
    imagem.src = dados.sprites.front_default;;

   });
});


