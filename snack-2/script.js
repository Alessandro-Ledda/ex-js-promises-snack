// Crea la funzione lanciaDado() che restituisce una Promise che, 
// dopo 3 secondi, genera un numero casuale tra 1 e 6. 
// Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

function lanciaDado() {
    return new Promise((resolve, reject) => {
        console.log("sto lanciando il dado....")
        setTimeout(() => {
            const numeroCasuale = Math.random() < 0.2;
            if (numeroCasuale) {
                reject("il dado si è incastrato..")
            } else {
                const risultatoLancio = Math.floor(Math.random() * 6) + 1;
                resolve(risultatoLancio);
            }

        }, 3000);
    });
}

lanciaDado()
    .then(risultatoLancio => console.log(`il dado ha generato il numero:`, risultatoLancio))
    .catch(error => console.error(error))


//  Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato.
// Se il numero esce due volte di fila, stampa "Incredibile!".

function creaLanciaDado() {

    let ultimoTiro = null;

    return function () {
        return new Promise((resolve, reject) => {
            console.log("sto lanciando il dado....");
            setTimeout(() => {
                const numeroCasuale = Math.random() < 0.2;
                if (numeroCasuale) {

                    // resetto il tiro prima dell' errore 
                    ultimoTiro = null;
                    reject("il dado si è incastrato..")
                } else {
                    const risultatoLancio = Math.floor(Math.random() * 6) + 1;
                    if (risultatoLancio === ultimoTiro) {
                        console.log("INCREDIBILE..");
                    }

                    // salvo il risultato corrente nella nostra var 
                    ultimoTiro = risultatoLancio;
                    resolve(risultatoLancio);
                }

            }, 3000);
        });
    }
}

// memorizazione funzione in var
const salvaLancioDado = creaLanciaDado();

salvaLancioDado()
    .then(result => console.log("il dado ha generato:", result))
    .catch(error => console.error(error))