import type { Pokemon } from "./pokeapi.js";
import { createInterface } from "node:readline";
import type { Interface } from "node:readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;

  cache: Cache;
  pokeAPI: PokeAPI;
  pokedex: Record<string, Pokemon>;

  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();

  // مدة الكاش (مثلاً 5 دقائق)
  const cache = new Cache(5 * 60 * 1000);
  const pokeAPI = new PokeAPI(cache);

  return {
    rl,
    commands,
    cache,
    pokeAPI,
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };
}

