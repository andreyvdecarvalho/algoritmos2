//utilzando os metodos do JavaScript para codar
const livros = require('./array.js');

function mergeSort(lista){

    if(lista.length > 1){
        const meio = Math.floor(lista.length / 2);
        const parte1 = mergeSort(lista.slice(0, meio));
        const parte2 = mergeSort(lista.slice(meio, lista.length));
        lista = ordenar(parte1, parte2);
    }
    return lista;

    function ordenar(parte1, parte2){
        let posicaoAtualLista1 = 0;
        let posicaoAtualLista2 = 0;
        const resultado = [];
        while(posicaoAtualLista1 < parte1.length && posicaoAtualLista2 < parte2.length){
            let produtoLista1 = parte1[posicaoAtualLista1];
            let produtoLista2 = parte2[posicaoAtualLista2];
            if(produtoLista1.preco < produtoLista2.preco){
                resultado.push(produtoLista1);
                posicaoAtualLista1++;
            }else{
                resultado.push(produtoLista2);
                posicaoAtualLista2++;
            }
        }
        return resultado.concat(posicaoAtualLista1 < parte1.length 
            ? parte1.slice(posicaoAtualLista1)
            : parte2.slice(posicaoAtualLista2));
    }
    
}
console.log(mergeSort(livros));