# File Roulette

Drop a file, picture, video or whole folder into the machine and something random happens. A monster might eat it, it might launch into space, explode, get shredded, grow legs and become a pet, get sucked into a black hole, and more — 17 outcomes in all, with animation and sound.

It's a toy. **Your files never leave your computer.** The game only reads the name, size and type, and shows picture/video thumbnails locally. Nothing is uploaded anywhere.

## Play it

Download **File Roulette.exe** from the [Releases](../../releases) page and double-click it. It's a single portable file — no install needed. (Windows may warn that the app is from an unknown publisher: click **More info → Run anyway**.)

## How to play

1. Open the app.
2. Click **Open File Explorer** (or just drag straight from a File Explorer window).
3. Drag any file, picture, video or folder onto the machine.
4. Watch what happens. Spin the same thing again, or drop something new.
5. Try to unlock all 17 outcomes in the collection at the bottom. Pictures and videos can unlock a rare one.

## Run from source

You'll need [Node.js](https://nodejs.org/).

```
npm install
npm start
```

## Build your own .exe

```
npm install
npm run build
```

The single portable `.exe` is written to the `dist` folder.

## What's inside

- `file-roulette.html` — the whole game (layout, animations, sound, outcomes)
- `main.js` — creates the desktop window
- `preload.js` — lets the "Open File Explorer" button open a File Explorer window
- `package.json` — dependencies and build settings

## License

MIT — see [LICENSE](LICENSE).
