import React, { Dispatch, SetStateAction } from "react";
import { TYPE_MAP } from "../funtion/typePokedata";

type PokemonTypeKeys = keyof typeof TYPE_MAP;

interface TypeProps {
  label: string;
  guess: PokemonTypeKeys;
  setguess: Dispatch<SetStateAction<PokemonTypeKeys>>;
}

export const TypeSelect: React.FC<TypeProps> = ({ label, guess, setguess }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1 text-slate-300">{label}</label>
      <div className="relative">
        <select
          value={guess}
          onChange={(e) => setguess(e.target.value as PokemonTypeKeys)}
          className={`w-full text-sm font-bold p-3 rounded-xl appearance-none cursor-pointer border focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition ${
            guess !== "none"
              ? `${TYPE_MAP[guess]?.bg} ${TYPE_MAP[guess]?.text} border-transparent`
              : "bg-slate-800 border-slate-700 text-slate-300"
          }`}
        >
          {Object.keys(TYPE_MAP).map((type) => (
            <option key={type} value={type} className="bg-slate-800 text-slate-100 font-bold">
              {TYPE_MAP[type as PokemonTypeKeys].name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
