import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "../api/authContext";
import { COR } from "../data/cores";
import { iniciais } from "../data/formatacao";

// true quando o app está rodando no navegador
const EH_WEB = Platform.OS === "web";

// o portal do react-dom desenha um componente direto no <body>,
// fora de todas as camadas da tela. No celular essa linha nem é executada.
const createPortal = EH_WEB ? require("react-dom").createPortal : undefined;

export default function PerfilMenu() {
    
    const { professor, encerrarSessao } = useAuth();

    // true = janelinha aberta, false = fechada
    const [aberto, setAberto] = useState(false);

    // localização da janela no mobile
    const insets = useSafeAreaInsets();

    // localização no web e ação do mouse para ficar
    const areaRef = useRef<View>(null); // referência ao avatar, para medir onde ele está na tela
    const menuRef = useRef<any>(null);
    const [posicao, setPosicao] = useState<{ top: number; right: number } | null>(null);
    const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Ao sair da tela, cancela qualquer fechamento agendado
    useEffect(() => {
        return () => {
            if (temporizador.current) clearTimeout(temporizador.current);
        };
    }, []);

    // Fecha o menu web quando o usuário clica fora dele
    useEffect(() => {
        if (!EH_WEB || !aberto) return;

        function detectarCliqueFora(evento: MouseEvent) {
            const alvo = evento.target as Node;

            const clicouNoAvatar = areaRef.current &&
                (areaRef.current as any).contains?.(alvo);

            const clicouNoMenu = menuRef.current?.contains(alvo);

            if (!clicouNoAvatar && !clicouNoMenu) {
                setAberto(false);
            }
        }

        document.addEventListener("mousedown", detectarCliqueFora);

        return () => {
            document.removeEventListener("mousedown", detectarCliqueFora);
        };
    }, [aberto]);

    // Cancela o fechamento agendado (o mouse voltou para o avatar ou para a janelinha)
    function cancelarFechamento() {
        if (temporizador.current) {
            clearTimeout(temporizador.current);
            temporizador.current = null;
        }
    }

    // Descobre onde o avatar está na janela do navegador e calcula onde ficará a janelinha
    function medirAvatar() {
        areaRef.current?.measureInWindow((x, y, largura, altura) => {
            // Largura útil da página (sem a barra de rolagem)
            const larguraPagina = (globalThis as any).document.documentElement.clientWidth;
            setPosicao({
                top: y + altura,                      // logo abaixo do avatar
                right: larguraPagina - (x + largura), // alinhada à direita do avatar
            });
        });
    }

    function abrirWeb() {
        cancelarFechamento();
        medirAvatar();
        setAberto(true);
    }

    // Fecha com um pequeno atraso. Isso dá tempo de o mouse ir do avatar até a
    // janelinha, sem ela sumir no meio.
    function fecharWebComAtraso() {
        cancelarFechamento();
        temporizador.current = setTimeout(() => setAberto(false), 200);
    }

    async function sair() {
        cancelarFechamento();
        setAberto(false);        // fecha a janelinha
        await encerrarSessao();  // limpa a sessão do app e faz signOut no Supabase
        router.replace("/");     // volta para a tela inicial
    }

    // O conteúdo da janelinha (nome + botão Sair) é o mesmo no mobile e na web
    const conteudoMenu = (
        <View style={styles.menu}>
            <Text style={styles.nome} numberOfLines={1}>
                {professor?.nome ?? "Professor"}
            </Text>

            <Pressable style={styles.botaoSair} onPress={sair} accessibilityRole="button">
                <Text style={styles.botaoSairTexto}>Sair</Text>
            </Pressable>
        </View>
    );

    function alternarMenu() {
        if (EH_WEB) {
            if (aberto) {
                setAberto(false);
            } else {
                medirAvatar();
                setAberto(true);
            }

            return;
        }

        setAberto((anterior) => !anterior);
    }
    // O avatar com as iniciais
    const avatar = (
        <Pressable
            onPress={alternarMenu}
            style={styles.avatar}
            accessibilityRole="button"
            accessibilityLabel={`Perfil de ${professor?.nome ?? "professor"}`}
        >
            <Text style={styles.avatarTexto}>{iniciais(professor?.nome)}</Text>
        </Pressable>
    );

    /* ---------------------------- VERSÃO WEB ---------------------------- */

/* ---------------------------- VERSÃO WEB ---------------------------- */
    if (EH_WEB) {
        return (
            <>
                {/* Avatar: abre e fecha o menu por clique */}
                <Pressable
                    ref={areaRef}
                    style={styles.areaWeb}
                >
                    {avatar}
                </Pressable>

                {/* Menu flutuante: renderizado diretamente no body do navegador */}
                {aberto && posicao && createPortal(
                    <>
                        {/* Fundo escurecido: fica atrás do menu */}
                        <View style={styles.fundoWeb} />

                        {/* Menu flutuante */}
                        <View
                            ref={menuRef}
                            style={[ styles.dropdownWeb,
                                { top: posicao.top, right: posicao.right } as any,
                            ]}
                        >
                            {conteudoMenu}
                        </View>
                    </>,
                    (globalThis as any).document.body,
                )}
            </>
        );
    }

    /* --------------------------- VERSÃO MOBILE -------------------------- */
    return (
        <>
            {avatar}

            <Modal
                transparent
                visible={aberto}
                animationType="fade"
                onRequestClose={() => setAberto(false)} // botão voltar do Android fecha
            >
            {/* tocar fora do menu fecha a janelinha */}
                <Pressable
                    style={[
                        styles.fundo,
                        { paddingTop: insets.top + 64 }
                    ]}
                    onPress={() => setAberto(false)}
                >
                    {/* Impede que o toque dentro do menu feche o Modal */}
                    <Pressable onPress={(evento) => evento.stopPropagation()}>
                        {conteudoMenu}
                    </Pressable>
                </Pressable>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COR.destaque,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarTexto: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },

    // container do avatar
    areaWeb: { marginLeft: 8 },

    // a janelinha é fixa na janela do navegador, ignorando as camadas da tela.
    // O top e o right são calculados em medirAvatar(). zIndex alto = por cima de tudo.
    dropdownWeb: {
        position: "fixed" as any,
        zIndex: 9999,
        paddingTop: 8, // união entre o avatar e a janelinha
    },

    // fundo escurecido do Modal no mobile
    fundo: {
        flex: 1,
        width: "100%",
        backgroundColor: "rgba(18, 38, 63, 0.25)",
        alignItems: "flex-end",
        paddingHorizontal: 16,
    },

    fundoWeb: {
    position: "fixed" as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(18, 38, 63, 0.25)",
    zIndex: 9998,
    },

    // estilo da janela(é igual tanto no web quanto mobile)
    menu: {
        minWidth: 180,
        backgroundColor: COR.superficie,
        borderRadius: 14,
        padding: 12,
        borderWidth: 1,
        borderColor: COR.linha,
        elevation: 6, 
    },
    nome: { fontSize: 14, fontWeight: "700", color: COR.tinta, marginBottom: 10 },
    botaoSair: {
        backgroundColor: COR.tinta,
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: "center",
    },
    botaoSairTexto: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
});