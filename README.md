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

## The Fix

Use code-point aware slicing with the spread operator:

```js
// SAFE - Code-point aware slicing
export function safeHead(str, n) {
  return [...str].slice(0, n).join('');
}

// Now it works perfectly! 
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

## Common Unicode Pitfalls & Solutions

### 1. slice(), substring(), substr()
**Problem:** Cuts by code units, not whole characters → breaks emojis.

```js
console.log("🇬🇧".slice(0, 1));      
// ❌ "\uD83C" (broken half)
console.log("🇬🇧".substring(0, 1)); 
// ❌ "\uD83C"
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"].slice(0, 1).join(""));
// "🇬"
```

### 2. charAt() and charCodeAt()
**Problem:** Returns only part of a surrogate pair for emojis.

```js
console.log("🇬🇧".charAt(0));      // ❌ "\uD83C" (half)
console.log("🇬🇧".charCodeAt(0)); // ❌ 55356 (half code unit)
```

**✅ Safe alternative:**
```js
console.log(Array.from("🇬🇧")[0]); 
// "🇬" (full character)
```

### 3. length
**Problem:** Counts UTF‑16 code units, not visible characters.

```js
console.log("🇬🇧".length);  // ❌ 2 (looks like 1 char)
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"].length); // 1 (code points)
```

### 4. split('')
**Problem:** Splits by code units, breaking emojis.

```js
console.log("🇬🇧".split('')); 
// ❌ ["\uD83C", "\uDDEC"]
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"]); 
// ["🇬", "🇧"]
```

### 5. reverse() after split('')
**Problem:** Reverses halves → produces invalid emoji.

```js
console.log("🇬🇧".split('').reverse().join('')); 
// ❌ "\uDDEC\uD83C" (broken)
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"].reverse().join('')); 
// "🇧🇬"
```

### 6. substr()
**Problem:** Deprecated and has the same issue as slice().

```js
console.log("🇬🇧".substr(0, 1)); 
// ❌ "\uD83C"
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"].slice(0, 1).join('')); 
// "🇬"
```

### 8. padEnd / padStart + unsafe slicing
**Problem:** If you slice first, you can cut an emoji in half and then pad garbage:

```js
console.log("🇬🇧".slice(0, 1).padEnd(3, '*'));
// ❌ Broken padded string
```

**✅ Safe alternative:**
```js
console.log([..."🇬🇧"].slice(0,1).join('').padEnd(3, '*'));
// ✅ Safe padded string
```

## Key Rules to Avoid Bugs

- **Use `[...string]` or `Array.from(string)`** for code point safe operations
- **Use `grapheme-splitter`** for real visible characters (grapheme clusters)
- **Never trust `length`, `slice()`, `split('')`, or `charAt()`** when emojis are possible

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
