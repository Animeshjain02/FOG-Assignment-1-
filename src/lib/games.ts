export interface Game {
  id: string;
  title: string;
  image: string;
  genre: string;
}

export const games: Game[] = [
  {
    id: "shooter",
    title: "Shooter",
    image: "/shooter.jpg",
    genre: "Action / FPS",
  },
  {
    id: "red-light-green-light",
    title: "Red Light Green Light",
    image: "/red_light_green_light.jpg",
    genre: "Survival / Thriller",
  },
  {
    id: "find-the-color",
    title: "Find the Color",
    image: "/find_the_color.jpg",
    genre: "Puzzle / Casual",
  },
  {
    id: "escape-the-lava",
    title: "Escape the Lava",
    image: "/escape_the_lava.jpg",
    genre: "Platformer / Arcade",
  },
];
