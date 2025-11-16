import pokemonApi from "@/api/pokemonApi";

describe("PokemonApi", () => {
  test("axios debe estar configurado con el api de pokemon", async () => {
    expect(pokemonApi.defaults.baseURL).toBe(
      "https://pokeapi.co/api/v2/pokemon"
    );
  });
});
