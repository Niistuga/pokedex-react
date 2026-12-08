import { create } from "zustand";

export const useTeamStore = create((set) => ({
  team: [],
  addPokemon: (pokemon) =>
    set((state) => {
      if (state.team.length >= 6) return state;
      if (state.team.some((p) => p.id === pokemon.id)) return state;
      return {
        team: [
          ...state.team,
          {
            id: pokemon.id,
            name: pokemon.name,
            image: pokemon.image,
          },
        ],
      };
    }),
  removePokemon: (id) =>
    set((state) => ({
      team: state.team.filter((p) => p.id !== id),
    })),
}));
