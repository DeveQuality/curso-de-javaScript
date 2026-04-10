/* o push faz um acrescimento de um item a uma lista. */
let Names = ["Mary" , "Joana" , "Dom"]

Names.push("Bene")              /* isso e um metodo */

console.log("o push acrescentou bene na lista " ,Names)





console.log("---------------------------------------------------------------------")




/* o pop faz o inverso do push tirando o ultimo elemento de uma lista */
let Cars = ['Mercedes' , 'Toyota' , 'BMW']

Cars.pop()                      /* Isso e um metodo */

console.log(  "o pop removeu o BMW da lista ficando " , Cars)




console.log('-----------------------------------------------------------------------------------')

/* o shift remove o primeiro elemento da lista */

let cidades = ['Inhambene' , 'Gaza' , 'Manica' , 'Maputo']

cidades.shift()

console.log( 'O shift removeu a primeira cidade que era Inhambane ficando ' , cidades )


console.log('---------------------------------------------------------------------------------------')

/* O unshift acrescenta um elemento na primeira posicao  dentro de uma lista */

let MeuNome = ["Arnaldo" , 'Sumbane']

MeuNome.unshift('Bernardo')

console.log('o unshift acrescentou o Bernardo na lista ficando ', MeuNome)


console.log('------------------------------------------------------------------------------------------')


let paragens = ['bobole' , 'mulovhote' , 'xcote']

let posicao = paragens.indexOf('xcote')

console.log('o indexOf retorna a posicao de um elemento aqui esta na posicao', posicao)