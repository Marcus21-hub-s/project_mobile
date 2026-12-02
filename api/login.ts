import type { Professor } from "../data/entities/professor";
import type { SessaoUsuario } from "./authContext";
import { ApiError, apiRequest } from "./http";

/**
 * Motivos de falha do login, para a tela poder mostrar a mensagem certa:
 * - credenciais: a API recusou o e-mail/matrícula ou a senha
 * - sem_professor: o login funcionou, mas o usuário não tem professor associado
 * - falha: sem rede, tempo esgotado ou erro do servidor
 */
export type MotivoErro = "credenciais" | "sem_professor" | "falha";

type LoginProps = {
    email: string;
    password: string;
    onError: (motivo: MotivoErro) => void;
    onSuccess: (sessao: SessaoUsuario) => void;
}

/** Par de tokens da sessão. */
export type Tokens = {
    accessToken: string; // vai no cabeçalho de cada requisição; vence logo
    refreshToken: string; // só serve para pedir um access token novo
};

/**
 * >>> FORMATO ASSUMIDO DA API (confira com a documentação e ajuste aqui) <<<
 *
 * POST /auth/token
 *   corpo:     { "email": "...", "password": "..." }
 *   resposta:  { "access_token": "...", "refresh_token": "...",
 *                "user": { "id": "<uuid>" },
 *                "professor": { "id": 1, "nome": "..." } | null }
 */
type RespostaToken = {
    access_token: string;
    refresh_token: string;
    user: { id: string };
    professor: Professor | null;
};

/**
 * POST /auth/token/refresh
 *   corpo:     { "refresh_token": "..." }
 *   resposta:  { "access_token": "...", "refresh_token": "..." }   (refresh_token só se a API o girar)
 */
type RespostaRefresh = {
    access_token: string;
    refresh_token?: string;
};

/** Status com que a API costuma recusar credenciais (inválidas, ausentes ou sem permissão). */
const STATUS_CREDENCIAIS = [400, 401, 403, 422];

/**
 * Faz o login na API (POST /auth/token). Se der certo, entrega ao onSuccess a sessão
 * que a tela deve guardar no contexto: uuid do usuário, professor e os dois tokens.
 */
export async function handleLogin({ email, password, onError, onSuccess }: LoginProps) {
    let resposta: RespostaToken;

    try {
        // Troque "email" pelo nome do campo que a API espera (ex.: "username"), se for outro
        resposta = await apiRequest<RespostaToken>("/auth/token/", { corpo: { email, password } });
    } catch (e) {
        const recusou = e instanceof ApiError && STATUS_CREDENCIAIS.includes(e.status);
        onError(recusou ? "credenciais" : "falha");
        return;
    }

    if (!resposta.professor) {
        onError("sem_professor");
        return;
    }

    onSuccess({
        userId: resposta.user.id,
        professor: resposta.professor,
        accessToken: resposta.access_token,
        refreshToken: resposta.refresh_token,
    });
}

/**
 * Troca o refresh token por um access token novo (POST /auth/token/refresh).
 * Lança ApiError: 400/401/403 = refresh recusado ou vencido (a sessão acabou);
 * status 0 ou 5xx = problema de comunicação (a sessão pode continuar válida).
 */
export async function renovarToken(refreshToken: string): Promise<Tokens> {
    const resposta = await apiRequest<RespostaRefresh>("/auth/token/refresh", {
        corpo: { refresh_token: refreshToken },
    });

    return {
        accessToken: resposta.access_token,
        // Se a API não devolver um refresh token novo, continua valendo o atual
        refreshToken: resposta.refresh_token ?? refreshToken,
    };
}