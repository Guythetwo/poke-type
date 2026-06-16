import React from "react";

import { Pokedata } from "../funtion/pokecard";
import { TYPE_MAP } from "../funtion/typePokedata";
import Image from "next/image";

interface PokemonViewProps {
  pokemon: Pokedata | null;
  isLoading: boolean;
  answered: boolean;
}

export const PokemonView: React.FC<PokemonViewProps> = ({
  pokemon,
  isLoading,
  answered,
}) => {
  if (isLoading)
    return (
      <div className="text-slate-400 font-bold animate-pulse">กำลังโหลด...</div>
    );
  if (!pokemon)
    return <div className="text-slate-500 italic">โปรดกดปุ่มสุ่มโปเกมอน</div>;

  return (
    <div className="flex flex-col items-center">
      {!isLoading && pokemon && (
        <div className="flex flex-col items-center">
          <div className="relative mb-6">
            <Image
              src={pokemon.image}
              className={`transition-all duration-700 ease-in-out drop-shadow-2xl ${
                answered
                  ? "brightness-100 contrast-100"
                  : "brightness-0 contrast-0"
              }`}
              alt="pokemon_img"
              width={250}
              height={250}
              quality={100}
              priority
            />
          </div>

          <h1 className="text-2xl font-black text-slate-100 mb-4 tracking-wider">
            {answered ? pokemon.name.toUpperCase() : "?????"}
          </h1>

          <div className="flex gap-3 items-center">
            {pokemon.types.map((type, id) => {
              const typeInfo = TYPE_MAP[type as keyof typeof TYPE_MAP];
              return (
                <span
                  key={id}
                  className={`px-6 py-2 rounded-full text-xs font-black uppercase transition-all duration-500 shadow-lg border border-white/5 ${
                    answered
                      ? `${typeInfo?.bg || "bg-slate-700"} ${typeInfo?.text || "text-white"}`
                      : "bg-black text-black select-none"
                  }`}
                >
                  {answered ? typeInfo?.name.split(" ")[0] || type : "???"}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
