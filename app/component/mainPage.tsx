"use client";

import { useEffect, useState } from "react";
import { getPokemonByRandom } from "../funtion/getPokeByrandom";
import { Pokedata } from "../funtion/pokecard";
import { PokemonView } from "./deplayPokemon";

import { TypeSelect } from "./selectType";

import { TYPE_MAP } from "../funtion/typePokedata";

export default function Mainpage() {
  const [answered, setAnswered] = useState(false);
  const [pokedata, setPokedata] = useState<Pokedata | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [guess, setGuess] = useState<keyof typeof TYPE_MAP>("none");
  const [guess2, setGuess2] = useState<keyof typeof TYPE_MAP>("none");

  const getPokemon = async (): Promise<void> => {
    setAnswered(false);
    setLoading(true);
    setGuess("none");
    setGuess2("none");
    const pokemon_data = await getPokemonByRandom();
    setPokedata(pokemon_data);
    setLoading(false);
  };

  useEffect(() => {
    getPokemon();
  }, []);

  const handleAction = () => {
    if (answered) {
      getPokemon();
    } else {
      setAnswered(true);
    }
  };

  return (
    <div className="flex flex-col items-center pt-4 pr-2 pl-2 max-w-xl mx-auto min-h-screen">
      <h1 className="text-3xl font-black text-slate-100 mb-8 uppercase tracking-tighter italic">
        Who's that <span className="text-rose-500">TYPE Pokemon?</span>
      </h1>

      <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 shadow-2xl w-full flex flex-col items-center mb-8 backdrop-blur-sm">
        <PokemonView
          pokemon={pokedata}
          isLoading={loading}
          answered={answered}
        />
      </div>

      {!loading && pokedata && (
        <div className="w-full space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <TypeSelect label="ธาตุหลัก" guess={guess} setguess={setGuess} />
            <TypeSelect label="ธาตุรอง" guess={guess2} setguess={setGuess2} />
          </div>

          <button
            className={`w-full font-black py-2 rounded-2xl transition-all active:scale-95 shadow-lg mt-2 text-xl uppercase ${
              answered
                ? "bg-rose-500 hover:bg-rose-600 text-white"
                : "bg-emerald-500 hover:bg-emerald-600 text-white"
            }`}
            onClick={handleAction}
            disabled={loading}
          >
            {loading ? "กำลังโหลด..." : answered ? "สุ่มตัวใหม่" : "เฉลยคำตอบ"}
          </button>
        </div>
      )}
    </div>
  );
}
