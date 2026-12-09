# ValoTracker

Mini tracker de rendimiento para **Valorant**, desarrollado con **Vite + TypeScript** (modo estricto). Calcula el K/D promedio de un jugador a partir de una colección de partidas tipadas y lo muestra en pantalla.

Este proyecto es la base de mi Proyecto Final: un tracker de Valorant junto con un portal de guías de agentes y mapas.

> Proyecto educativo sin fines de lucro. No está afiliado ni respaldado por Riot Games. Valorant es marca registrada de Riot Games, Inc.

## Qué hace

- Muestra el nombre del jugador y la cantidad de partidas analizadas.
- Al presionar **Calcular K/D**, calcula el promedio de kills y de muertes de las partidas y muestra el K/D resultante.

Los datos son de ejemplo y están definidos en `src/data/datos.ts`.

## Tecnologías

- [Vite](https://vite.dev/) (plantilla Vanilla + TypeScript)
- TypeScript con `"strict": true`
- HTML5 y CSS3
- Node.js y npm

## Instalación y uso

Requiere tener instalado [Node.js](https://nodejs.org/) (versión LTS reciente) y npm.

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Noka11/valo-tracker.git
   cd valo-tracker
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Abrir en el navegador la dirección que indica la terminal (por lo general `http://localhost:5173/`).
4. Generar la versión de producción:
   ```bash
   npm run build
   ```
   El resultado queda en la carpeta `dist/`. Para verlo localmente: `npm run preview`.

## Modelos de datos

Los modelos están en `src/models/`, un archivo por entidad, y se importan con `import type`.

### Entidades

| Entidad | Archivo | Qué representa | Propiedades |
|---|---|---|---|
| `Agente` | `agente.ts` | Un agente jugable de Valorant | `id` (solo lectura), `nombre`, `rol`, `dificultad` (opcional) |
| `Mapa` | `mapa.ts` | Un mapa del juego | `id` (solo lectura), `nombre`, `cantidadSitios` |
| `Partida` | `partida.ts` | Una partida jugada | `id` (solo lectura), `agente`, `mapa`, `kills`, `muertes`, `resultado` |

### Relaciones

`Partida` se relaciona con las otras dos entidades por **composición**: cada partida contiene un objeto `Agente` (el agente que se jugó) y un objeto `Mapa` (donde se jugó). Así, `partida.agente.nombre` o `partida.mapa.cantidadSitios` se consultan directamente.

```
Partida ──contiene──> Agente
        ──contiene──> Mapa
```

### Valores restringidos (uniones de literales)

- `RolAgente`: `"duelista" | "iniciador" | "controlador" | "centinela"`
- `ResultadoPartida`: `"victoria" | "derrota" | "empate"`

De esta forma, las propiedades `rol` y `resultado` no admiten cualquier texto, solo los valores válidos.

### Propiedades de solo lectura y opcionales

- `id` es `readonly` en las tres entidades: se asigna al crear el objeto y no se puede reasignar.
- `dificultad` en `Agente` es opcional (`dificultad?`).

### DTO y mapper

`PartidaDTO` (`partida.dto.ts`) representa los datos de una partida tal como podrían llegar desde afuera (un formulario o una API):

| `PartidaDTO` | `Partida` |
|---|---|
| `agente: string` (nombre) | `agente: Agente` (objeto) |
| `mapa: string` (nombre) | `mapa: Mapa` (objeto) |
| `deaths: number` | `muertes: number` |
| `win: boolean` | `resultado: ResultadoPartida` |
| (sin `id`) | `id: number` |

La función `mapearPartidaDTO` (`src/utils/mappers.ts`) transforma un DTO en una `Partida`: busca el agente y el mapa por nombre, convierte `deaths` en `muertes`, `win` en `"victoria"` o `"derrota"` y asigna el `id`. Si el agente o el mapa no existen, devuelve `undefined`.

### Colecciones y funciones tipadas

- Colecciones en `src/data/datos.ts`: `agentes: Agente[]`, `mapas: Mapa[]` y `partidas: Partida[]`.
- `filtrarPartidasPorAgente(partidas, nombreAgente): Partida[]` usa `filter()`.
- `buscarAgentePorNombre(agentes, nombre): Agente | undefined` usa `find()`.
- `calcularPromedio(valores): number` y `calcularKD(kills, muertes): number` calculan las estadísticas que se muestran.
- Las listas de kills y muertes se obtienen de `partidas` con `map()`.

## Estructura

```
├── public/
├── src/
│   ├── models/
│   │   ├── agente.ts
│   │   ├── mapa.ts
│   │   ├── partida.ts
│   │   └── partida.dto.ts
│   ├── data/
│   │   └── datos.ts
│   ├── utils/
│   │   ├── partidas.ts
│   │   └── mappers.ts
│   ├── main.ts
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

## Próximos pasos

- Cargar partidas desde formularios, usando el DTO y el mapper.
- Mostrar el listado de agentes y mapas en la interfaz.
- Filtros y estadísticas por agente y por mapa.

## Autor

**Marcos** — Estudiante de la Diplomatura Full Stack, Coderhouse.