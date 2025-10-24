//forma de selecionar as tags html usando o DOM

document.querySelector("button");

const btn = document.getElementById("btn"); //variavel chamada btn = dom acessando o html e selecionando o button atraves do id "btn"
console.log(btn);

// Uma variável para controlar o Modo (claro/escuro)
let mode = true; // true = claro / false = escuro

// Adicionando um evento de clique ao botão - pegamos o botão e adicionamos um evento de clique
// () => {} é como se fosse um fofoqueiro que quando o botão for clicado ele vai contar para a gente o que aconteceu. 
btn.addEventListener("click", () => {
    alert("Olha a fofoca! O botão foi clicado!"); 
}); 

// Função para alternar entre os modos