import './style.css'
import heroImg from './assets/hero.png'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${typescriptLogo}" class="framework" alt="TypeScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/main.ts</code> and save to test <code>HMR</code></p>
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://www.typescriptlang.org" target="_blank">
          <img class="button-icon" src="${typescriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`



const nombreProyecto: string = "Valo-Tracker";
const nombreJugador = "NOKA";

const kills: number[] = [20, 15, 30, 25, 10];
const muertes: number[] = [5, 10, 8, 12, 6];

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