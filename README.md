# Primo Pre-Test Merge

## Description

This project implements a TypeScript function `merge` that merges three integer arrays into a single **ascending sorted array**.

* `collection_1` and `collection_3` are already sorted ascending.
* `collection_2` is sorted descending and will be reversed during merge.
* The merge is done **without using built-in `sort()`**.

Unit tests are implemented using **Jest**.

---

## Project Structure

```
primo-pre-test-merge/
│
├─ src/
│  └─ merge.ts           # merge function implementation
│
├─ test/
│  └─ merge.test.ts      # Jest unit tests
│
├─ jest.config.mjs       # Jest configuration for ES Modules
├─ tsconfig.json         # TypeScript configuration
├─ package.json
└─ README.md
```

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Fong-fong/primo-pre-test-merge.git
cd primo-pre-test-merge
```

2. Install dependencies:

```bash
npm install
```

---

## Build

Compile TypeScript source files to `dist/`:

```bash
npm run build
```

* Output JavaScript files will be in the `dist/` folder.
* The compiled files are **not used for testing**; Jest runs the TypeScript files directly via `ts-jest`.

---

## Run Tests

Run all Jest unit tests:

```bash
npm test
```

* Tests cover normal merge cases, edge cases (empty arrays), duplicates, negative numbers, and the specific case where only `collection_2` is provided.

---

## Example Usage

```ts
import { merge } from "./src/merge";

const collection_1 = [1, 3, 5];
const collection_2 = [6, 4, 2]; // descending
const collection_3 = [7, 8, 9];

const result = merge(collection_1, collection_2, collection_3);
console.log(result);
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

---

## Notes

* The project uses **ES Modules** (`"type": "module"` in `package.json`).
* Jest is configured with `ts-jest` to run TypeScript tests directly.

