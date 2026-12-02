const episodios = [

{
titulo:"EP.1 - O Match",
texto:`Não existe foto da nossa primeira conversa.

E talvez isso torne tudo ainda mais especial.

Tudo começou com uma mensagem no Instagram.

Uma conversa simples.

Sem imaginar que ela mudaria tanta coisa na minha vida.`
},

{
titulo:"EP.2 - Sexta-Feira",
imagem:"./imagens/imagem (3).jpeg",
texto:`Não tiramos foto naquela noite.

Mas eu lembro dela perfeitamente.

O cinema era apenas um programa.

Você acabou se tornando a melhor parte daquela sexta-feira.`
},

{
titulo:"EP.3 - O Primeiro Beijo",
imagem:"./imagens/imagem (5).jpeg",
texto:`Veio o sábado.

Entre cervejas, risadas e muita conversa.

Aconteceu o primeiro beijo.

E naquele momento percebi que você seria alguém difícil de esquecer.`
},

{
titulo:"EP.4 - Três Dias",
texto:`Sexta.

Sábado.

Domingo.

Três dias seguidos juntos.

O suficiente para começar uma história que eu jamais esqueceria.`
},

{
titulo:"EP.5 - Os Finais de Semana",
imagem:"./imagens/imagem (6).jpeg",
texto:`Lanches.

Cervejas.

Tereré.

Conversas sem fim.

E a felicidade de saber que o próximo final de semana estava chegando para te ver novamente.`
},

{
titulo:"EP.6 - Nosso Namoro",
imagem:"./imagens/imagem (8).jpeg",
texto:`Em apenas um mês eu já tinha certeza de uma coisa.

Queria você na minha vida.

Foi assim que começamos a namorar.`
},

{
titulo:"EP.7 - As Tempestades",
texto:`Nem toda história bonita é perfeita.

Tivemos inseguranças.

Discussões.

Momentos difíceis.

Mas alguns sentimentos são maiores que qualquer tempestade.`
},

{
titulo:"EP.8 - A Saudade",
imagem:"./imagens/imagem (13).jpeg",
texto:`Quando ficamos separados.

A saudade nunca foi embora.

Em todos os finais de semana.

Em todas as músicas.

Em todos os dias.

Você continuava comigo, mesmo distante.`
},

{
titulo:"EP.9 - O Reencontro",
texto:`Então decidimos conversar.

Sem orgulho.

Sem raiva.

E foi incrível.

A chama estava ali.

Mais madura.

Mais forte.

Mais verdadeira.`
},

{
titulo:"EP.10 - Cecilia",
imagem:"./imagens/imagem (2).jpeg",
texto:`Quando conheci você.

Conheci também uma pequena menina muito especial.

A Cecilia.

E toda vez que ela me chama de tio.

Sem perceber.

Ela melhora o meu dia.`
},

{
titulo:"FINAL DA TEMPORADA ❤️",
imagem:"./imagens/imagem (14).jpeg",
texto:`Nós erramos.

Nós acertamos.

Nos afastamos.

Voltamos.

Crescemos.

E depois de tudo isso.

Ainda escolho você.

Não porque somos perfeitos.

Mas porque você continua sendo a pessoa que meu coração procura.

Obrigado pelas risadas.

Pelas cervejas.

Pelos tererés.

Pelas conversas.

Pela companhia.

E por continuar escrevendo essa história comigo.

EU TE AMO ❤️

STATUS DA SÉRIE:

RENOVADA.

PRÓXIMA TEMPORADA:

Mais cervejas.
Mais tererés.
Mais risadas.
Mais domingos juntos.
Mais nós.
`
}

];

let episodioAtual = 0;

function abrirEpisodio(numero){

    episodioAtual = numero;

    document.getElementById("modal").style.display = "flex";

    document.getElementById("titulo").innerText =
    episodios[numero].titulo;

    document.getElementById("texto").innerText =
    episodios[numero].texto;

    const foto = document.getElementById("fotoEpisodio");

    if(episodios[numero].imagem){
        foto.style.display = "block";
        foto.src = episodios[numero].imagem;
    }else{
        foto.style.display = "none";
    }
    const anterior =
document.getElementById("anteriorBtn");

const proximo =
document.getElementById("proximoBtn");

const reiniciar =
document.getElementById("reiniciarBtn");

if(numero === episodios.length - 1){

    anterior.style.display = "none";
    proximo.style.display = "none";
    reiniciar.style.display = "flex";

}else{

    anterior.style.display = "flex";
    proximo.style.display = "flex";
    reiniciar.style.display = "none";

}

}
function proximoEpisodio(){

    if(episodioAtual < episodios.length - 1){

        episodioAtual++;

        abrirEpisodio(episodioAtual);

    }

}
function episodioAnterior(){

    if(episodioAtual > 0){

        episodioAtual--;

        abrirEpisodio(episodioAtual);

    }

}

function fecharModal(){

    document.getElementById("modal").style.display = "none";

}
function iniciarHistoria(){

    const musica = document.getElementById("musica");

    musica.play()
    .catch(error => console.log(error));

    abrirEpisodio(0);
}

function reiniciarHistoria(){

    abrirEpisodio(0);

    const topo = document.querySelector(".conteudo");

    topo.scrollIntoView({
        behavior:"smooth",
        block:"start"
    });

}