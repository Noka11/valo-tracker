import type { Agente } from "../models/agente";
import type { Mapa } from "../models/mapa";
import type { Partida } from "../models/partida";
import type { PartidaDTO } from "../models/partida.dto";
import { buscarAgentePorNombre } from "./partidas";

export function mapearPartidaDTO(
    dto: PartidaDTO,
    id: number,
    agentes: Agente[],
    mapas: Mapa[]
): Partida | undefined {
    const agente = buscarAgentePorNombre(agentes, dto.agente);
    const mapa = mapas.find((m) => m.nombre === dto.mapa);

    if (!agente || !mapa) {
        return undefined;
    }

    return {
        id,
        agente,
        mapa,
        kills: dto.kills,
        muertes: dto.deaths,
        resultado: dto.win ? "victoria" : "derrota"
    };
}