import { Pokedata } from "./pokecard";

export const getPokemonCardData = async (
  nameOrId: number,
): Promise<Pokedata | null> => {
  // สมมติการ fetch ข้อมูลและ return ค่าให้ตรงตาม Interfac
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${nameOrId}`,
    );
    const data = await response.json();

    return {
      name: data.name,
      image: data.sprites.other["official-artwork"].front_default || data.sprites.front_default,
      types: data.types.map((t: any) => t.type.name),
    };
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการสุ่ม:", error);
    return null;
  }
};
