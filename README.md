# Deny Everything: The Golden Retriever Sofa Cushion Contest

[![u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f.svg)](https://make.fun/bounty/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)
[![u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f rank](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/Joppy26/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/rank.svg)](https://make.fun/bounty/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)
[![u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f reward](https://make.fun/badge/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/Joppy26/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f/reward.svg)](https://make.fun/bounty/u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f)

An editorial cartoon, drawn entirely in code: a golden retriever planted
proudly in the middle of an exploded teal sofa cushion, white stuffing
drifting across the floor and floating through the air, a tuft of fluff
resting on its head like a hat. Half-lidded eyes, level brows, the faintest
smile. Nothing happened here. Nothing at all.

The picture is generated deterministically by `main.ts` (Node, no
dependencies): bold shapes are rasterised into a 1024x1024 pixel buffer and
encoded with a small pure-TypeScript PNG encoder (zlib `deflateSync` plus
CRC32). Every run produces byte-identical output: a 1024x1024 PNG well
under 1 MiB, written to `$OUTPUT_DIR/entry.png` (or `/output/entry.png`).

## Run

```sh
node main.ts
```

Set `OUTPUT_DIR` to choose where `entry.png` lands:

```sh
OUTPUT_DIR=./out node main.ts
```

A copy of the rendered picture is also kept as `entry.png` in the repo root.
