# Make-Believe Machines website

The website for Make-Believe Machines, the neo-classical and soundtrack project of composer Justin Norman. It's a static site: plain HTML, CSS and JavaScript with no build step. The one library it uses, Three.js r128, loads from cdnjs.

A close-up river of particles fills the screen and moves gently with the music. Each link in the lower-right menu fades the whole page into its own scene: a new background colour, new particle colours, and part of the river drawn up into an organic form. Records is blue-purple with a cloudscape, Scores is steel blue with a tree, and About is dusk mauve with reeds.

Scene background gradients are in `css/site.css` (`.bg[data-scene=…]`). Particle colours and forms per scene are `SCENE_COLORS` and `SHAPE_FOR` in `js/site.js`. Album covers live in `images/`.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page structure and all of the copy |
| `css/site.css` | Layout, fonts (Comfortaa and Fanwood Text from Google Fonts) and colours |
| `images/` | Album covers (800 × 800 JPEG) |
| `js/site.js` | Score and record lists, the particle shapes, the shaders, audio analysis and the per-track presets |

## Run it locally

Open `index.html` in a browser, or serve the folder so audio files load the same way they will online:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Per-track animation presets

Each track has its own preset in the `PRESETS` object in `js/site.js`. When a track starts, the river eases into that track's settings over a few seconds.

| Setting | What it does |
| --- | --- |
| `wave` | Resting wave height |
| `swell` | How much the waves grow as the music gets louder |
| `white` | How far the grains brighten toward white with the music |
| `flow` | How fast the river moves |
| `shadow` | How dark the drifting shadows get (0 means none) |
| `turbulence` | Fine motion of the grains |
| `gather` | 0 keeps a form intact, 1 scatters it back into the river |

To make a preset, open About, then Visual settings. Play the track, move the sliders until it feels right, and press **Copy this preset**. Paste the copied line into `PRESETS`. Once every track has a preset, the Visual settings block in `index.html` can be removed.

The music drives the visual through slow envelopes: about 2 seconds to rise and 4 to 5 seconds to fall. The waves follow the dynamics of a passage, not individual notes. These timings are set in the `frame()` loop (`ease(swell, …, 2.2, 4.5)`).

## Audio

Tracks are listed in `TRACKS` at the top of the audio section in `js/site.js`. The first one, Luminous Dark (`audio/luminous-dark.mp3`, 160 kbps MP3), plays when a visitor first turns the sound on, or clicks its name in the description. To add a track, put its MP3 in `audio/`, add it to `TRACKS`, and give it a preset with the same name in `PRESETS`. Keep full-quality WAV masters out of the repository.

Bandcamp embeds can't drive the visual, because browsers don't let a page analyse audio playing inside another site's iframe.

## Deploying a test version to Hostinger

Hostinger can pull the site straight from this repository. In hPanel, open the website, then Advanced, then GIT. Enter this repository's URL and the `main` branch, and leave the install directory empty to deploy into `public_html` (or name a subfolder such as `test` for a trial run). Because the repository is public, it needs no deploy key. Turn on auto-deployment to get a webhook URL, then add it under this repository's Settings → Webhooks so each push to `main` updates the site. Hostinger's guide has the current steps: https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/

## Contact form

The form on the About page posts to `contact.php`, which emails `justin@makebelievemachines.com` with the sender as Reply-To. It needs PHP (Hostinger has it). The From address, `website@makebelievemachines.com`, should be on the same domain as the site, or mail servers may reject it; you can change both at the top of `contact.php`. On a local `python3 -m http.server` there is no PHP, so the form shows a "please email instead" message.

## Visual tuning tools

The track loader, preset sliders and model loader are hidden from visitors. Add `?tune` to the address (for example `http://localhost:8000/?tune#about`) to show them at the bottom of About.
