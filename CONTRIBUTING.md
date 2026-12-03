# Contributing to Gramofon

Thanks for helping. Issues, ideas and pull requests are all welcome. Gramofon is MIT licensed (see [LICENSE](LICENSE)),
and by sending a pull request you agree that your contribution is released under the same license.

## Credit

Everyone whose contribution is merged is credited by name in Gramofon's party room. The party room is still being built;
names from before it opens are added when it does. Tell us in your pull request which name you'd like shown (your GitHub
name if you say nothing).

Contributions are unpaid.

Merged changes reach https://gramofon.heylogram.com with the daily update, so your work is live within a day of merging.

## Bring your own character

The party room is its own room, separate from the gramophone room, and it's open to guests: anyone can bring a character
to it, and so can brands. Open a "Bring a character to the party room" issue first, with a description or a sketch, so we
can agree on it before you draw.

- Characters are drawn by code, like everything else in Gramofon: no image or model files.
- Only bring a character that's yours, or that you're allowed to bring for its owner.
- Each character lives in its own folder with a short `README.md` (who it belongs to, how it moves) and, if you want a
  license other than MIT for it, its own `LICENSE`. A brand can keep its character's rights this way; the rest of
  Gramofon stays MIT.
- No characters that harass or mock real people or groups (see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)).

## Where to start

- Issues labelled `good first issue` are small and self-contained.
- Issues labelled `help wanted` are bigger, or need something we can't do ourselves (a real device, a browser we don't have).
- Have an idea for the rooms, the characters, the party room or the player? Open an issue and describe it. A sketch or a
  few sentences is enough; it doesn't need code.

Please comment on an issue before you start, so two people don't do the same work.

## Running it

- Tests: `npm test` (Node 22, no packages needed). They cover the player, the radio, tempo and analysis, and the server's rules.
- The site is plain HTML, CSS and JavaScript in `site/`. Serve it with any static web server.
- Names inside the code (functions, variables, server messages) are in Turkish, the language Gramofon is written in.
  Everything a listener sees is in English. Ask in the issue if a name is unclear.

## The drawing core

Every frame is drawn by code in `drawing/` (C++17), compiled to WebAssembly into `site/engine/` with `cd drawing && sh build.sh`.

CI rebuilds it with **Emscripten 7.0.0** (`emscripten/emsdk:7.0.0`) and checks that the result is byte for byte the
committed `site/engine/gramofon-core.wasm` and `gramofon-core.js`. If you change anything in `drawing/`, build with that
exact version and commit both files, or the check fails. The easiest way is the same container:

```sh
docker run --rm -v "$PWD":/src -w /src/drawing emscripten/emsdk:7.0.0 sh build.sh
```

Keep everything drawn by code: no image or model files for the rooms or the characters.

## Pull requests

- One change per pull request, with `Fixes #<issue>` in the description.
- Say what you changed and how you checked it (tests, a screenshot, before and after numbers from `Gramofon.olcum()` in
  the browser console for drawing changes).
- `npm test` passes.

## Security

Please don't open an issue for a security problem. Report it privately, as [SECURITY.md](SECURITY.md) describes.
