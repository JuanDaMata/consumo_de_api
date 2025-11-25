function criarLinhasDaLista (nome, email) {
    const linha = document.createElement("li");
    linha.textContent = `Nome: ${nome}, E-mail: ${email}`;
    linha.style.color = "#6B7280";
    linha.style.margin = "15px";
    return linha;
}

const lista = document.getElementById("retornoDaApi");
const botao = document.getElementById("botao");
import { pegarDadosDaApi } from "./services.js";

async function main() {
    const dadosDaApi = await pegarDadosDaApi();

    dadosDaApi.forEach(dadoApi => {
        const linha = criarLinhasDaLista(dadoApi.name, dadoApi.email);
        lista.append(linha);
    });      
}

const mensagemDeErro = document.getElementById("mensagemErro");

botao.addEventListener("click", async () => {
    try {
        await main();
    } catch (e) {
        mensagemDeErro.textContent = "Erro ao buscar os dados";
        mensagemDeErro.style.color = "red";        
        mensagemDeErro.style.display = "inline";
    }
})
