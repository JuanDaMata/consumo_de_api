import { URL_DA_API } from "./api.js";

export async function pegarDadosDaApi() {
    const resposta = await fetch(URL_DA_API);
    const corpo = await resposta.json();

    return corpo;
}