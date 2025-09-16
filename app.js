// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];

function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;
    if (nombre !== '') {
        listaAmigos.push(nombre);
        mostrarLista();
        console.log(listaAmigos);

        // console.log(listaAmigos[0]);
    } else {
        alert('Ingrese un nombre valido')
    }
    limpiarCaja();
}

function limpiarCaja() {
    document.querySelector('#amigo').value = '';
}

function mostrarLista() {
    let lista = document.querySelector('#listaAmigos')
    lista.innerHTML = '';

    for (let i = 0; i < listaAmigos.length; i++) {
        lista.innerHTML += '<li>' + listaAmigos[i] + '</li>';
    }
}

function sortearAmigo() {
    let unico = document.querySelector('#resultado')
    unico.innerHTML = '';
    //#resultado es el id del ganador
    if (listaAmigos.length > 0) {
        let ganador = random();
        let name = listaAmigos[ganador];
        console.log(name);

        unico.innerHTML = `El amigo secreto es: ${name}`;
        document.getElementById('listaAmigos').innerHTML = '';
        listaAmigos = [];
    } else {
        alert('La lista de amigos esta vacia');
    }

}

function random() {
    let indiceRandom = Math.floor(Math.random() * listaAmigos.length)
    console.log(indiceRandom);
    return indiceRandom;
}


