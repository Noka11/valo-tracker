import './style.css'
import { partidas } from "./data/datos";

const nombreProyecto: string = "Valo-Tracker";
const nombreJugador = "NOKA";

const kills: number[] = partidas.map((partida) => partida.kills);
const muertes: number[] = partidas.map((partida) => partida.muertes);

let cantidadPartidas: number = kills.length;

console.log(nombreProyecto, nombreJugador, cantidadPartidas, kills, muertes);

function calcularPromedio(valores: number[]): number {
  let total = 0;
  for (const valor of valores) {
    total += valor;
  }
  return total / valores.length;
}

const promedioKills = calcularPromedio(kills);
const promedioMuertes = calcularPromedio(muertes);

console.log (promedioKills, promedioMuertes);

function calcularKD(kills: number, muertes: number): number {
  if (muertes === 0) return kills;
  return kills / muertes;
}
console.log(calcularKD(20, 5));

const elementoJugador = document.querySelector<HTMLElement>('#jugador');
const elementoPartidas = document.querySelector<HTMLElement>('#partidas');
const botonCalcular = document.querySelector<HTMLButtonElement>('#btn-calcular');
const elementoResultado = document.querySelector<HTMLElement>('#resultado');

if (elementoJugador && elementoPartidas && botonCalcular && elementoResultado) {
  elementoJugador.textContent = nombreJugador;
  elementoPartidas.textContent = cantidadPartidas.toString();

  botonCalcular.addEventListener('click', () => {
    const kd = calcularKD(promedioKills, promedioMuertes);
    elementoResultado.textContent = `El K/D promedio es: ${kd.toFixed(2)}`;
  });
}