import type { Agente } from "./agente";
import type { Mapa } from "./mapa";

export type ResultadoPartida = "victoria" | "derrota" | "empate";

export interface Partida {
    readonly id: number;
    agente: Agente;
    mapa: Mapa;
    kills: number;
    muertes: number;
    resultado: ResultadoPartida;
}