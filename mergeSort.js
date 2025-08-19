const listaLivros = require('./array.js');

function mergeSort(array){

    if(array.length > 1){
        const meio = Math.floor(array.length / 2);
        const parte1 = mergeSort(array.slice(0, meio));
        const parte2 = mergeSort(array.slice(meio, array.length));
        array = ordena(parte1, parte2);
    }
    return array;

    function ordena(parte1, parte2){
        let posicaoInicialParte1 = 0;
        let posicaoInicialParte2 = 0;
        const listaFinal = [];
        let atual = 0;

        while(posicaoInicialParte1 < parte1.length && posicaoInicialParte2 < parte2.length){
            let listaParte1 = parte1[posicaoInicialParte1];
            let listaParte2 = parte2[posicaoInicialParte2];

            if(listaParte1.preco < listaParte2.preco){
                listaFinal[atual] = listaParte1
                posicaoInicialParte1++;
            }else{
                listaFinal[atual] = listaParte2
                posicaoInicialParte2++;
            }
            atual++;
        }
        while(posicaoInicialParte1 < parte1.length){
            listaFinal[atual] = parte1[posicaoInicialParte1];
            posicaoInicialParte1++;
            atual++;
        }
        while(posicaoInicialParte2 < parte2.length){
            listaFinal[atual] = parte2[posicaoInicialParte2];
            posicaoInicialParte2++;
            atual++;
        }
        return listaFinal;
    }
}
console.log(mergeSort(listaLivros));

