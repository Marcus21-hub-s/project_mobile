import { router } from "expo-router";
import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from "react";

import type { Professor } from "../data/entities/professor";
import { supabase } from "../src/app/supabase";
import { ApiError, apiRequest, type OpcoesRequisicao } from "./http";
import { renovarToken } from "./login";

/**
 * Dados guardados enquanto o usuário está logado (só na memória do app).
 * - userId: uuid do usuário
 * - professor: professor associado a esse usuário (id e nome)
 * - accessToken / refreshToken: tokens devolvidos pela API no login
 */
export type SessaoUsuario = {
    userId: string;
    professor: Professor;
    accessToken: string;
    refreshToken: string;
};

type SessaoContextValue = {
    userId: string | null;
    professor: Professor | null;
    accessToken: string | null;

    iniciarSessao: (sessao: SessaoUsuario) => void;

    encerrarSessao: () => Promise<void>;

    /**
     * Requisição à API já com o token da sessão. Se a API responder 401 (access token vencido),
     * renova o token e tenta de novo uma vez. Se a renovação falhar por o refresh ter vencido,
     * a sessão é encerrada e o usuário volta ao login.
     * Ainda não é usada pelas outras telas: elas seguem no Supabase até serem migradas.
     */
    fetchAutenticado: <T = unknown>(caminho: string, opcoes?: Omit<OpcoesRequisicao, "token">) => Promise<T>;
};


const SessaoContext = createContext<SessaoContextValue | undefined>(undefined);

export function SessaoProvider({ children }: { children: ReactNode }) {
    const [sessao, setSessao] = useState<SessaoUsuario | null>(null);

    // Cópia da sessão atual: funções assíncronas leem daqui para não pegar um valor velho do estado
    const sessaoRef = useRef<SessaoUsuario | null>(null);

    // Renovação em andamento: várias requisições com 401 ao mesmo tempo esperam a MESMA renovação
    const renovacao = useRef<Promise<string | null> | null>(null);

    // Atualiza o estado e a cópia juntos
    const guardar = useCallback((nova: SessaoUsuario | null) => {
        sessaoRef.current = nova;
        setSessao(nova);
    }, []);

    const iniciarSessao = useCallback((nova: SessaoUsuario) => guardar(nova), [guardar]);

    const encerrarSessao = useCallback(async () => {
        guardar(null);
        // TODO: remover quando as outras telas deixarem de usar o Supabase (elas ainda dependem da sessão dele)
        await supabase.auth.signOut();
    }, [guardar]);

    /** Pede um access token novo. Devolve o token, ou null se não foi possível renovar. */
    const renovarSessao = useCallback((): Promise<string | null> => {
        if (!renovacao.current) {
            renovacao.current = (async () => {
                const atual = sessaoRef.current;
                if (!atual) return null;

                try {
                    const tokens = await renovarToken(atual.refreshToken);
                    guardar({ ...atual, ...tokens });
                    return tokens.accessToken;
                } catch (e) {
                    // Em `catch`, `e` é `unknown`: só lemos o status depois de confirmar que é um ApiError
                    const status = e instanceof ApiError ? e.status : undefined;

                    // Refresh recusado ou vencido: a sessão acabou, o usuário precisa entrar de novo.
                    // Falha de rede/servidor não derruba a sessão: tenta de novo na próxima requisição.
                    if (status !== undefined && [400, 401, 403].includes(status)) {
                        await encerrarSessao();
                        router.replace("/");
                    }
                    return null;
                } finally {
                    renovacao.current = null;
                }
            })();
        }
        return renovacao.current;
    }, [guardar, encerrarSessao]);

    const fetchAutenticado = useCallback(
        async <T,>(caminho: string, opcoes: Omit<OpcoesRequisicao, "token"> = {}): Promise<T> => {
            const token = sessaoRef.current?.accessToken;
            if (!token) throw new ApiError(401, "Sem sessão ativa");

            try {
                return await apiRequest<T>(caminho, { ...opcoes, token });
            } catch (e) {
                // Em `catch`, `e` é `unknown`: só lemos o status depois de confirmar que é um ApiError
                const erro = e instanceof ApiError ? e : null;
                if (!erro || erro.status !== 401) throw e;

                // Access token vencido: renova e repete a requisição UMA vez
                const novoToken = await renovarSessao();
                if (!novoToken) throw e;
                return apiRequest<T>(caminho, { ...opcoes, token: novoToken });
            }
        },
        [renovarSessao],
    );

    const value = useMemo<SessaoContextValue>(
        () => ({
            userId: sessao?.userId ?? null,
            professor: sessao?.professor ?? null,
            accessToken: sessao?.accessToken ?? null,
            iniciarSessao,
            encerrarSessao,
            fetchAutenticado,
        }),
        [sessao, iniciarSessao, encerrarSessao, fetchAutenticado],
    );

    return <SessaoContext.Provider value={value}>{children}</SessaoContext.Provider>;
}


export function useAuth(): SessaoContextValue {
    const contexto = useContext(SessaoContext);
    if (!contexto) {
        throw new Error("useAuth deve ser usado dentro de <SessaoProvider>");
    }
    return contexto;
}