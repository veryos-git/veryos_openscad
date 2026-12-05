# St. Lucia candle crown

A crown of candles for St. Lucia's day, made to measure from three head measurements: a band round the head, candles in sockets on its outside, a TPU liner with fins inside. V1, unprinted. The webapp shows it on a dummy head and downloads a 3MF (plates, filaments set) or the STLs.

![the webapp, crown on the dummy head](preview.png)

![parts](rendered_parts/overview.png)

## Start

| Step | What |
|---|---|
| 1 | `deno task start` in this folder (another port: `deno task start 8785`) |
| 2 | http://127.0.0.1:8784/ |
| 3 | Head: circumference, length, width; Candles; Crown; Print: printer and liner |
| 4 | Download 3MF, open it in the slicer with a printer of the bed chosen in the app; or STL (zip) |
| 5 | `Project` in the bar: save the crown under a name, open or delete a saved one |

`deno task test` runs the tests (7). OpenSCAD: `$OPENSCAD`, else `.gitignored/tools/OpenSCAD-nightly.AppImage` (Manifold), else `openscad`.

## Projects

A project is one crown: every setting on the page, the printer, the TPU switch and where candles and flames go.

| In the `Project` panel | Does |
|---|---|
| name, `Save`, Enter, Ctrl + S anywhere | saves what is on screen: the open project again, or a new one under a new name; a name that is taken is refused |
| dot on `Project` | unsaved changes |
| `New project` | the script's defaults; printer and TPU switch stay |
| a saved project | opens it; under its name circumference, candles, printer, and the script version if it was saved with another one |
| `×`, `Delete` | deletes it; the open one stays on screen, not saved |
| with unsaved changes | `New project` and opening another ask first: `Save first`, `Discard`, `Cancel` |

| Kept | Where |
|---|---|
| a project | `webapp/project/<name>.json`, written the same way each time (git sees no change when nothing changed); not in git unless added |
| names | letters, digits, spaces, `_` and `-`, 64 at most; no Windows device names (`CON`, `NUL`, …) |
| settings a newer script no longer has | left out when opening, the panel says which |
| what is on screen | in the browser too, with the open project's name and its unsaved changes: a reload shows the same |

## Parts

| Part | Filament | Qty | Print |
|---|---|---|---|
| band | 1 PLA (green) | 1 | standing on its lower edge; sockets, star and lip need no support |
| liner | 2 TPU | 1 | fused: in the band's object, printed onto it; separate: alone, standing |
| candle | 3 PLA (white) | `candle_count` | standing on its foot |
| flame | 4 PLA (clear or natural, glows over an LED) | `candle_count` | standing on its spigot |

## Printers

| Printer | Liner | Plates in the 3MF |
|---|---|---|
| 256 × 256 × 256, toolchanger | `fused`: TPU printed onto the band | 1: band with liner, candles and flames inside the ring (switch: candles and flames on a plate of their own) |
| 330 × 320 × 325, one material per print | `separate`: pressed into the band's channel, fins inwards | 4: band, liner, candles, flames; one filament each |
| either, without TPU | `none`: PLA on the head, choose `ease` ≥ 0 | as above, without the liner |

A band too wide for the bed is turned 45° (a head of 640 needs it on the 256 bed). The app counts tool or filament changes per plate and the grams per filament (solid, an upper limit).

## Assemble

1. separate liner: squeeze it, put it into the band, let it spring into the channel behind the lips, fins inwards.
2. LED (optional): from below through the socket's floor hole and the candle's bore, into the flame's spigot.
3. Push each flame's spigot into a candle, each candle into a socket.

## Main settings

| Setting | Default | What |
|---|---|---|
| `head_circumference` | 560 | tape round the head above eyebrows and ears; the band's size |
| `head_length`, `head_width` | 195, 155 | forehead to back, ear to ear; the band's shape only |
| `ease` | −4 | added to the circumference at the fin tips; < 0 the fins bend and hold |
| `candle_count`, `candle_d`, `candle_height` | 7, 16, 100 | the candles; a bought LED candle: set its diameter, print no candles |
| `led_d` | 5.8 | an LED's rim: the flame's spigot and the candle's bore follow it |
| `front` | star | a star between the two front candles, or a candle in front |
| `band_height`, `band_wall` | 30, 2.4 | the band |
| `liner` | fused | set by the app from the printer: fused, separate, none |
| `fin_depth`, `fin_pitch`, `fin_width` | 3, 8, 1.6 | the liner's fins, tapering to half at the tip |
| `socket_clearance`, `socket_grip`, `flame_clearance`, `liner_gap` | 0.6, 0.1, 0.1, 0.2 | fits, see `lessons_learned.md` |

## How it works

| Piece | How |
|---|---|
| band shape | the head line (fin tips) is an ellipse of `head_length : head_width` whose perimeter is `head_circumference + ease` (Ramanujan); band and liner are one swept polyhedron each, offsets of it along its normals |
| sockets | evenly along the band by arc length; three ribs hold the candle; a lead-in at the top, a hole for the LED's wire in the floor |
| star | relief on the band's face, its top arm above the band; the other arms' lower edges lie on the band (no overhang in the air); rays below it |
| logo | engraved 0.6 in the band's face in the gap nearest the back |
| flame | hollow; its foot widens at 45°, its roof stays 45° or steeper, so its width is capped by `flame_height` |
| dummy head | `webapp/head.module.js`: above the measuring line exactly the script's ellipsoid (widest section = circumference, height 0.55 × length), face, ears and neck below; surface nets of a distance field |
| where it sits | where the ellipsoid is as round as the fins: `head_rise` in the script, "Sits … above the measuring line" in the app |
| webapp | `serve.js` runs OpenSCAD per part and filament (the newest `candle_crown_st_luzia_veryos_V<n>.scad`); `plate.module.js` and `export.module.js` from `projects/scad_to_3mf_webapp`, with any turn and nesting inside the ring |

## My choices (not from the readme_hgc)

| Choice | Why |
|---|---|
| ellipse from length and width, sized by the circumference | three numbers measurable at home; the fins take what the head differs from it |
| TPU as a finned liner | grip and comfort, and a liner that bends instead of being squeezed (TPU hardly compresses) |
| fused on the toolchanger, separate behind lips on the other printer | the same band for both, the readme's two printers |
| printed candles with a bore and a hollow flame for an LED | the photo's candles are lit; wiring and battery are not designed |
| 7 candles of 16 × 100, flame 18, band 30, star in front | from the inspiration photo, unmeasured |
| `ease` −4, fins 3 deep every 8 | a snug fit by reasoning, untested |
| logo on the band's outer face at the back | the only face with room; liner, candle and flame have none |
| 4 filaments (band, liner, candles, flames) | colours as in the photo; with fewer tools, merge them in the slicer |

## Checked

| Check | Result |
|---|---|
| meshes (band in all three liner modes, liner, candle, flame) | closed, one body, no triangles without area, Manifold; band volume as OpenSCAD 2021.01 (64377.5) |
| edge settings (head 480 / 640, 16 candles, band 16 / 60, fins 4 / 20, front candle) | closed meshes; asserts for a too thin candle wall and touching sockets |
| webapp in headless Chrome | head view lit and unlit, plates for both printers, 3MF and STL zip downloaded and read back |
| tests | 7: head = ellipsoid above the line, head mesh, band turning, nesting, STL, the script's settings, server with saving in a folder of its own |
| projects in headless Chrome | save, dot after a change, reload keeps name and changes, `New project` asks, `Discard`, open restores, delete |

## Open

| | |
|---|---|
| print | nothing printed: fits, fins and the star's top arm untested |
| slicer | the 3MF was read back, not opened in a slicer; the writer is the one checked in `scad_to_3mf_webapp` |
| LED | wiring between the candles and a battery holder are not designed |
| inspo/ | the inspiration photo, not committed (third-party) |

## Files

| File | What |
|---|---|
| `candle_crown_st_luzia_veryos_V1.scad` | the generator, standalone; `part`: assembly, band, liner, candle, flame; `material`: all, pla, tpu, pla_white, pla_clear |
| `webapp/` | the app; `webapp/project/` the saved projects; `deno.json` its tasks |
| `rendered_parts/` | every part under its name |
| `readme_hgc.md` | the goal |
