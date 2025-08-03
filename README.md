# JavaScript Unicode Pitfalls & Safe String Operations 

JavaScript strings use **UTF-16**, which can break emojis if sliced incorrectly! 


## The Problem

When you slice a string with emojis, you might get broken characters:

```js
// BROKEN - Slicing breaks emojis
console.log("🇬🇧".slice(0, 1));        // "\uD83C" – half an emoji! 
console.log("👨‍👩‍👧‍👦".slice(0, 2));    // "\uD83D\uDC68" – broken family! 
console.log("🚀".slice(0, 1));         // "\uD83D" – half a rocket!

// More examples of broken slicing:
console.log("🎉🎊🎈".slice(0, 2));      // "\uD83C\uDF89\uD83C" – broken party! 
console.log("🌍🌎🌏".slice(0, 1));      // "\uD83C" – half a world! 
```

**Problems this causes:**
- Broken characters in your app
- Database or API errors (like gRPC/Protobuf)
- Rendering "" symbols everywhere
- Confused users and broken UX

## The Fix

Use code-point aware slicing with the spread operator:

```js
// SAFE - Code-point aware slicing
export function safeHead(str, n) {
  return [...str].slice(0, n).join('');
}

// Now it works perfectly! 🎉
console.log(safeHead("🇬🇧", 1));        // "🇬" 
console.log(safeHead("👨‍👩‍👧‍👦", 2));    // "👨‍👩" 
console.log(safeHead("🚀", 1));         // "🚀"
console.log(safeHead("🎉🎊🎈", 2));      // "🎉🎊" 
console.log(safeHead("🌍🌎🌏", 1));      // "🌍" 
```

## Why This Happens

```js
// JavaScript strings are UTF-16 encoded
console.log("🇬🇧".length);              // 2 (two code units)
console.log([..."🇬🇧"].length);         // 1 (one code point)

console.log("👨‍👩‍👧‍👦".length);          // 7 (seven code units)
console.log([..."👨‍👩‍👧‍👦"].length);     // 1 (one code point - family emoji)
```

## Alternative Solutions

```js
// Method 1: Spread operator (recommended)
const safeSlice1 = (str, start, end) => [...str].slice(start, end).join('');

// Method 2: Array.from
const safeSlice2 = (str, start, end) => Array.from(str).slice(start, end).join('');
```

## Real-World Impact

This bug affects:
- Mobile apps with emoji input
- International websites
- Chat applications
- Data processing pipelines
- Gaming applications


## Quick Start

1. **Clone the repo:**
```bash
git clone https://github.com/Shaban-Eissa/JavaScript-Unicode-Pitfalls
cd JavaScript-Unicode-Pitfalls
```

2. **Run examples:**
```bash
node examples/broken-slice.js
node examples/safe-slice.js
```

3. **Run tests:**
```bash
npm test
```
