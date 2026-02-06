# pokedex-ts 🧭⚡️
A command-line Pokédex REPL built with **TypeScript** and the **PokéAPI**.  
Explore locations, discover Pokémon, catch them, inspect details, and view your Pokédex - with a simple in-memory cache to speed things up.

> **Context:** This project is part of the **FTS Internship** at **Boot.dev** (guided project stage).  
> Course link: https://www.boot.dev/courses/build-pokedex-cli-typescript

---

## Features
- ✅ Interactive **REPL** prompt (`Pokedex >`)
- ✅ Command registry (easy to add new commands)
- ✅ **Map** pagination through PokéAPI location areas
- ✅ **Explore** an area to list Pokémon encounters
- ✅ **Catch** Pokémon with probability based on base experience
- ✅ **Inspect** caught Pokémon (no extra API call needed)
- ✅ **Pokedex** command to list all caught Pokémon
- ✅ In-memory **cache** with TTL + reap loop cleanup
- ✅ Unit tests using **Vitest**

---

## Tech Stack
- **TypeScript** (strict mode)
- **Node.js** (ES Modules)
- **Vitest** (unit testing)
- **PokéAPI** (data source)

---

## Requirements
- Node.js (recommended via `.nvmrc`)
- npm

If you use nvm:
```bash
nvm use
