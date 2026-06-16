import { getPokemonCardData } from "./getPokemon";
import { getRandomID } from "./randomId";
import { Pokedata } from "./pokecard";

export const getPokemonByRandom = async (): Promise<Pokedata | null> => {
  const newid = getRandomID();
  const data = await getPokemonCardData(newid);

  return data;
};
