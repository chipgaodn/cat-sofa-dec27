// One image: the cat who definitely didn't touch the sofa.
// The program copies the committed image to the output path.
import { copyFileSync, mkdirSync } from "node:fs";

// Resolve the image next to this file so the copy works from any cwd.
const source = new URL("./entry.png", import.meta.url);
mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log("entry.png written: innocent cat, guilty cushion");
