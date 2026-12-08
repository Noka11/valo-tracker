export type RolAgente =  "duelista" | "iniciador" | "controlador" | "centinela";
export type DificultadAgente = 1 | 2 | 3 | 4 | 5;

export interface Agente {
    readonly id: number;
    nombre: string;
    rol: RolAgente;
    dificultad?: DificultadAgente;
}