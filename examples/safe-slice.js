import { safeHead } from "../src/safeHead.js";

console.log(safeHead("🇬🇧", 1));
// "🇬"

console.log(safeHead("A flag 🇬🇧", 8));
// "A flag 🇬"
