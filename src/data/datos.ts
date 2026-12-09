import type { Agente } from "../models/agente";
import type { Mapa } from "../models/mapa";
import type { Partida } from "../models/partida";

/* ---------- Agentes ---------- */
export const jett: Agente = { id: 1, nombre: "Jett", rol: "duelista", dificultad: 5};
export const sage: Agente = { id: 2, nombre: "Sage", rol: "centinela", dificultad: 1};
export const sova: Agente = { id: 3, nombre: "Sova", rol: "iniciador", dificultad: 3};

export const agentes: Agente[] = [jett, sage, sova,];

/* ---------- Mapas ---------- */
export const haven: Mapa = { id: 1, nombre: "Haven", cantidadSitios: 3 };
export const bind: Mapa = { id: 2, nombre: "Bind", cantidadSitios: 2 };
export const lotus: Mapa = { id: 3, nombre: "Lotus", cantidadSitios: 3 };

export const mapas: Mapa[] = [haven, bind, lotus];

/* ---------- Partidas ---------- */
export const partidas: Partida[] = [
    { id: 1, agente: jett, mapa: haven, kills: 20, muertes: 5, resultado: "victoria" },
    { id: 2, agente: sage, mapa: bind, kills: 15, muertes: 10, resultado: "derrota" },
    { id: 3, agente: sova, mapa: lotus, kills: 25, muertes: 8, resultado: "victoria" },
];


