import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const trimmed = input.trim().toLowerCase();
  if (trimmed.length === 0) return [];
  return trimmed.split(/\s+/);
}

export function startREPL(state: State): void {
  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const [commandName, ...args] = words;
    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      if (err instanceof Error) console.log(err.message);
      else console.log(err);
    }

    state.rl.prompt();
  });
}

