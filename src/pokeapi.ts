import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: Array<{
    pokemon: { name: string; url: string };
  }>;
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: { name: string; url: string };
  }>;
  types: Array<{
    slot: number;
    type: { name: string; url: string };
  }>;
};


export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cache: Cache) {
    this.cache = cache;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocations>(url);
    if (cached !== undefined) return cached;

    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as ShallowLocations;
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached !== undefined) return cached;

    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as Location;
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached !== undefined) return cached;

    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as Pokemon;
    this.cache.add(url, data);
    return data;
  }
}

