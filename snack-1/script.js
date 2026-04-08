// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e 
// restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

function getPostTitle(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id} `)
            //transformazione in json 
            .then(response => response.json())
            .then(response => resolve(response.title))
            .catch(error => reject(error))

    })
}

getPostTitle(1)
    // response = title
    .then(response => console.log("il titolo del fim è : ", response))
    .catch(error => console.error(error))

//  Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. 
// Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, 
// recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.


function getPost(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            //transformazione in json 
            .then(response => response.json())
            .then(post => {
                fetch(`https://dummyjson.com/users/${post.userId}`)
                    .then(response => response.json)
                    .then(user => {
                        const result = {
                            ...post,
                            user // user = user 
                        }
                        resolve(result);

                    })
            })
            .catch(error => reject(error))

    })
}

getPost(1)
    // response = title
    .then(response => console.log("il post completo è : ", response))
    .catch(error => console.error(error))


