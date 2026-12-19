// console.log("Olá, Mundo!");

// Tipos Primitivos
const numero = 5;
const numeroDecimal = 5.686;
const texto = "Ola, Mundo!";

// console.log(texto);

// Tipos de Referênca
const array = [5, 25, "texto1", "texto2", [5, 97]];
// O tipo de referencia NÃO guardo o valor, mas sim o ENDEREÇO

const array2 = array;
array[0] = 100

console.log(array2)// Você não esta copiando o valor, mas sim o ENDEREÇO
console.log(array)

const object = {
    chave1: "valor1",
    chave2: 5,
    chave3: "valor3",
    chave4: [5, 97],
    chave5: {
        novaChave1: 5,
    }
};

// console.log(object.chave1);
