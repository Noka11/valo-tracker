# ValoTracker

Mini tracker de rendimiento para **Valorant**, desarrollado con **Vite + TypeScript** (modo estricto). Calcula el K/D promedio de un jugador a partir de los datos de sus últimas partidas y lo muestra en pantalla.

Este proyecto es la base de mi Proyecto Final: un tracker de Valorant junto con un portal de guías de agentes y mapas.

> Proyecto educativo sin fines de lucro. No está afiliado ni respaldado por Riot Games. Valorant es marca registrada de Riot Games, Inc.

## Qué hace

- Muestra el nombre del jugador y la cantidad de partidas analizadas.
- Al presionar **Calcular K/D**, calcula el promedio de kills y de muertes y muestra el K/D resultante.

Los datos de las partidas son de ejemplo (arrays de kills y muertes definidos en `src/main.ts`).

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
   El resultado queda en la carpeta `dist/`. Para verlo localmente:
   ```bash
   npm run preview
   ```

## Estructura

```
├── public/            archivos estáticos
├── src/
│   ├── main.ts        lógica en TypeScript
│   └── style.css      estilos
├── index.html         estructura de la página
├── package.json       scripts y dependencias
├── package-lock.json  versiones exactas de las dependencias
├── tsconfig.json      configuración de TypeScript (strict activado)
└── .gitignore         excluye node_modules/ y dist/
```

## Código TypeScript

- **Variables tipadas** con anotación explícita (`: string`, `: number`) y con inferencia.
- **Arrays tipados** (`number[]`) para las kills y las muertes de cada partida.
- **Funciones con parámetros y retorno tipados:**
  - `calcularPromedio(valores: number[]): number`
  - `calcularKD(kills: number, muertes: number): number`
- **Interacción:** un evento `click` que actualiza el contenido de la interfaz.

## Próximos pasos

- Modelar los datos con interfaces y tipos.
- Cargar partidas desde formularios.
- Incorporar agentes y mapas.

## Autor

**Marcos** — Estudiante de la Diplomatura Full Stack, Coderhouse.
