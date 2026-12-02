/**
 * >>> CLIENTE DA API REAL <<<
 *
 * URL base vinda do .env. No Expo só variáveis que começam com EXPO_PUBLIC_ chegam ao app,
 * e o valor é fixado na hora em que o Metro inicia: depois de mexer no .env, reinicie com
 * `npx expo start -c`.
 * Se a variável do seu .env tiver outro nome, troque só aqui.
 */
const URL_BASE = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, ""); // sem "/" no final

const TEMPO_LIMITE_MS = 15000; // sem resposta nesse tempo, a requisição é cancelada

/** Erro de uma requisição à API. `status` 0 = sem rede, tempo esgotado ou resposta ilegível. */
export class ApiError extends Error {
    status: number;
    dados?: unknown; // corpo da resposta de erro (pode trazer a mensagem da API)

    constructor(status: number, mensagem: string, dados?: unknown) {
        super(mensagem);
        this.name = "ApiError";
        this.status = status;
        this.dados = dados;
    }
}

export type OpcoesRequisicao = {
    metodo?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; // padrão: GET, ou POST se houver corpo
    corpo?: unknown; // enviado como JSON
    token?: string; // access token; vira o cabeçalho Authorization: Bearer
};

/**
 * Faz uma requisição JSON à API e devolve o corpo já convertido.
 * Lança ApiError quando a resposta não é 2xx ou quando a comunicação falha.
 *
 * @param caminho começa com "/" (ex.: "/auth/token")
 */
export async function apiRequest<T = unknown>(caminho: string, opcoes: OpcoesRequisicao = {}): Promise<T> {
    if (!URL_BASE) {
        throw new Error("EXPO_PUBLIC_API_URL não está definida no .env");
    }

    const controlador = new AbortController();
    const cronometro = setTimeout(() => controlador.abort(), TEMPO_LIMITE_MS);

    try {
        const resposta = await fetch(`${URL_BASE}${caminho}`, {
            method: opcoes.metodo ?? (opcoes.corpo === undefined ? "GET" : "POST"),
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                ...(opcoes.token ? { Authorization: `Bearer ${opcoes.token}` } : {}),
            },
            body: opcoes.corpo === undefined ? undefined : JSON.stringify(opcoes.corpo),
            signal: controlador.signal,
        });

        // Lê o corpo mesmo em erro. Corpo vazio vira null; se não for JSON (ex.: página de erro
        // de um proxy), fica como texto, para o status não se perder.
        const texto = await resposta.text();
        let dados: unknown = null;
        if (texto) {
            try {
                dados = JSON.parse(texto);
            } catch {
                dados = texto;
            }
        }

        if (!resposta.ok) {
            throw new ApiError(resposta.status, `Erro ${resposta.status} em ${caminho}`, dados);
        }
        return dados as T;
    } catch (e) {
        if (e instanceof ApiError) throw e;
        // Sem rede, tempo esgotado ou falha ao ler a resposta
        throw new ApiError(0, `Falha de comunicação com a API: ${String(e)}`);
    } finally {
        clearTimeout(cronometro);
    }
}