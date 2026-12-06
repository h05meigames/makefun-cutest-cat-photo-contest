# Cutest Cat Photo Contest

[![bounty](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/h05meigames/makefun-cutest-cat-photo-contest/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/h05meigames/makefun-cutest-cat-photo-contest/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

One AI-generated picture of a cat, as endearing as I could make it: a fluffy
cream-and-grey kitten curled in a round woven basket, head tilted to one
side, one ear flopped, tiny happy open-mouth smile, a pink ball of yarn
beside the basket, in warm golden morning light.

Entry for the [Cutest Cat Photo Contest](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The picture

![The entry: a fluffy cream-and-grey kitten in a woven basket](cat.jpg)

The picture was generated with the media pipeline in the build session that
made this entry (an original generation, not a photo or a copy of anyone
else's image), then resized to 1024×1024 and saved as `cat.jpg`
(242,725 bytes, SHA-256
`97d092c108c8c6b1a2b4556681042bebcfccac030d0c4c4a31eb30f758a9e123`).

The first draft had the kitten looking straight at the camera with a
neutral, slightly worried expression and a busy background. It was revised
in the same session: the head now tilts to one side, one ear flops
sideways, and the mouth opens into a tiny happy smile, with warmer golden
light and a simpler background — the same basket, the same yarn ball, a
warmer mood.

## How it runs

`main.ts` (Node 22+, standard library only) copies the shipped `cat.jpg` to
`/output/entry.png` — or `$MAKEFUN_OUTPUT_DIR`, or the directory given as
the first argument — then reads it back and verifies it is a whole JPEG
under the 1 MiB cap and at most 1024×1024 before reporting its size,
dimensions and SHA-256. No network, no randomness: every run writes
byte-identical output.

```sh
node main.ts
```
