// Colores oficiales y nombres en español de los 18 tipos de pokémon
export const TIPOS = {
  normal:   { color: "#A8A77A", nombre: "Normal" },
  fire:     { color: "#EE8130", nombre: "Fuego" },
  water:    { color: "#6390F0", nombre: "Agua" },
  electric: { color: "#F7D02C", nombre: "Eléctrico" },
  grass:    { color: "#7AC74C", nombre: "Planta" },
  ice:      { color: "#96D9D6", nombre: "Hielo" },
  fighting: { color: "#C22E28", nombre: "Lucha" },
  poison:   { color: "#A33EA1", nombre: "Veneno" },
  ground:   { color: "#E2BF65", nombre: "Tierra" },
  flying:   { color: "#A98FF3", nombre: "Volador" },
  psychic:  { color: "#F95587", nombre: "Psíquico" },
  bug:      { color: "#A6B91A", nombre: "Bicho" },
  rock:     { color: "#B6A136", nombre: "Roca" },
  ghost:    { color: "#735797", nombre: "Fantasma" },
  dragon:   { color: "#6F35FC", nombre: "Dragón" },
  dark:     { color: "#705746", nombre: "Siniestro" },
  steel:    { color: "#B7B7CE", nombre: "Acero" },
  fairy:    { color: "#D685AD", nombre: "Hada" },
};

export const colorDeTipo = (tipo) => TIPOS[tipo]?.color ?? "#777";
export const nombreDeTipo = (tipo) => TIPOS[tipo]?.nombre ?? tipo;

// Traducción de los nombres de stats que devuelve la API
export const STATS_ES = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "At. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidad",
};
