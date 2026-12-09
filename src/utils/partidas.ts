import type { Agente } from "../models/agente";
import type { Partida } from "../models/partida";

export function filtrarPartidasPorAgente(partidas: Partida[], nombreAgente: string): Partida[] {
    return partidas.filter((partida) => partida.agente.nombre === nombreAgente);
}

export function buscarAgentePorNombre(agentes: Agente[], nombre: string): Agente | undefined {
    return agentes.find((agente) => agente.nombre === nombre);
    }