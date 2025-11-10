export const locations = [
  {
    id: "entrada",
    name: "inicia-entrada",
    image: "image:/imagenes/inicia-entrada.JPG",
    mapPosition: { x: 25, y: 70 },
    connections: {
      forward: "patio-central",
      back: null,
      left: null,
      right: null
    }
  },
  {
    id: "patio-central",
    name: "Patio Central",
    image: "/imagenes/exr.jpg",
    mapPosition: { x: 50, y: 60 },
    connections: {
      forward: "edificio-a",
      back: "entrada",
      left: "biblioteca",
      right: "cafeteria"
    }
  },
  {
    id: "edificio-a",
    name: "Edificio A",
    image: "/imagenes/edificio-a.jpg",
    mapPosition: { x: 35, y: 45 },
    connections: {
      forward: "edificio-b",
      back: "patio-central",
      left: "biblioteca",
      right: null
    }
  },
  {
    id: "edificio-b",
    name: "Edificio B",
    image: "/imagenes/edificio-b.jpg",
    mapPosition: { x: 50, y: 35 },
    connections: {
      forward: "edificio-c",
      back: "edificio-a",
      left: null,
      right: "cafeteria"
    }
  },
  {
    id: "edificio-c",
    name: "Edificio C",
    image: "/imagenes/edificio-c.jpg",
    mapPosition: { x: 65, y: 40 },
    connections: {
      forward: null,
      back: "edificio-b",
      left: null,
      right: "laboratorios"
    }
  },
  {
    id: "biblioteca",
    name: "Biblioteca Central",
    image: "/imagenes/biblioteca.jpg",
    mapPosition: { x: 30, y: 50 },
    connections: {
      forward: "patio-central",
      back: null,
      left: null,
      right: null
    }
  },
  {
    id: "cafeteria",
    name: "Cafetería",
    image: "/imagenes/cafeteria.jpg",
    mapPosition: { x: 70, y: 55 },
    connections: {
      forward: "laboratorios",
      back: null,
      left: "patio-central",
      right: null
    }
  },
  {
    id: "laboratorios",
    name: "Laboratorios de Cómputo",
    image: "/imagenes/inicia-entrada.jpg",
    mapPosition: { x: 80, y: 45 },
    connections: {
      forward: null,
      back: "cafeteria",
      left: "edificio-c",
      right: null
    }
  }
];

export const campusMapImage = "/imagenes/mapa.jpg";
