//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function mostrarMensagem(texto, tipo = "info") {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li class="${tipo}">${texto}</li>`;
}

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        mostrarMensagem("⚠️ Por favor, insira um nome antes de adicionar!", "erro");
        return;
    }
    if (amigos.includes(nome)) {
        mostrarMensagem("⚠️ Esse nome já foi adicionado!", "erro");
        return;
    }

    amigos.push(nome);
    atualizarLista();
    mostrarMensagem(`✅ ${nome} foi adicionado com sucesso!`, "sucesso");
    input.value = "";
    input.focus();
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    if (amigos.length === 0) {
        lista.innerHTML = `<li class="info">Nenhum amigo adicionado ainda.</li>`;
        return;
    }

    amigos.forEach((amigo, i) => {
        const li = document.createElement("li");
        li.innerHTML = `${amigo} <button class="btn-remove" onclick="removerAmigo(${i})">❌</button>`;
        lista.appendChild(li);
    });
}

function removerAmigo(indice) {
    const amigoRemovido = amigos.splice(indice, 1);
    atualizarLista();
    mostrarMensagem(`❌ ${amigoRemovido} foi removido.`, "info");
}

function animarSorteio() {
    if (amigos.length === 0) {
        mostrarMensagem("⚠️ Adicione pelo menos um amigo antes de sortear!", "erro");
        return;
    }

    let i = 0;
    const interval = setInterval(() => {
        const indice = i % amigos.length;
        mostrarMensagem(`🎲 Sorteando... ${amigos[indice]} 🎲`, "info");
        i++;
    }, 150);

    setTimeout(() => {
        clearInterval(interval);
        sortearAmigo();
    }, 1500);
}

function sortearAmigo() {
    if (amigos.length === 0) {
        mostrarMensagem("⚠️ Nenhum amigo para sortear!", "erro");
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceSorteado];
    mostrarMensagem(`🎉 O amigo sorteado é: <strong>${amigoSorteado}</strong>! 🎉`, "sucesso");
}

document.getElementById("amigo").addEventListener("keypress", (e) => {
    if (e.key === "Enter") adicionarAmigo();
});
