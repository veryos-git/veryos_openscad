# St. Lucia candle crown

A crown of real candles for St. Lucia's day, made to measure from three head measurements: a band round the head, candle holders on its outside with a wax screen screwed onto each, a TPU liner with fins inside. V2, unprinted. The webapp shows it on a dummy head and downloads a 3MF (plates, filaments set) or the STLs.

**Real flames on a printed crown:** PLA softens at about 60 °C. Burn the candles only while someone watches, never down to the screens.

![the webapp, crown on the dummy head](preview.png)

![parts](rendered_parts/overview.png)

## Start

| Step | What |
|---|---|
| 1 | `deno task start` in this folder (another port: `deno task start 8785`) |
| 2 | http://127.0.0.1:8784/ |
| 3 | Head: circumference, length, width; Candles: candles, holders, wax screens; Crown; Print: printer and liner |
| 4 | Download 3MF, open it in the slicer with a printer of the bed chosen in the app; or STL (zip) |
| 5 | `Project` in the bar: save the crown under a name, open or delete a saved one |

`deno task test` runs the tests (7). OpenSCAD: `$OPENSCAD`, else `.gitignored/tools/OpenSCAD-nightly.AppImage` (Manifold), else `openscad`.

## Projects

A project is one crown: every setting on the page, the printer, the TPU switch and where the wax screens go.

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
| settings a newer script no longer has | left out when opening, the panel says which (a V1 project's LED and printed-candle settings) |
| what is on screen | in the browser too, with the open project's name and its unsaved changes: a reload shows the same |

## Parts

| Part | Filament | Qty | Print |
|---|---|---|---|
| band | 1 PLA | 1 | standing on its lower edge, the holders with it; nothing needs support |
| liner | 2 TPU | 1 | fused: in the band's object, printed onto it; separate: alone, standing |
| screen | 1 PLA | `candle_count` | standing on its hub; the funnel rises at 45° |
| candles, flames | not printed | | the real candles in the view |

## Printers

| Printer | Liner | Plates in the 3MF |
|---|---|---|
| 256 × 256 × 256, toolchanger | `fused`: TPU printed onto the band | 1: band with liner and the screens that fit inside the ring (3 of 7 at the defaults, the band turned 45°), the others on plate 2 (switch: all screens on plate 2) |
| 330 × 320 × 325, one material per print | `separate`: pressed into the band's channel, fins inwards | 3: band, liner, screens; one filament each |
| either, without TPU | `none`: PLA on the head, choose `ease` ≥ 0 | as above, without the liner |

A band too wide for the bed is turned 45° (at the defaults on the 256 bed: 249 × 217). The app counts tool or filament changes per plate and the grams per filament (solid, an upper limit).

## Assemble

1. separate liner: squeeze it, put it into the band, let it spring into the channel behind the lips, fins inwards.
2. Screw a wax screen onto each holder until it sits on the collar.
3. Push a candle into each holder, between the fins; its chamfered foot finds the lead-in.

## Main settings

| Setting | Default | What |
|---|---|---|
| `head_circumference` | 570 | tape round the head above eyebrows and ears; the band's size |
| `head_length`, `head_width` | 195, 155 | forehead to back, ear to ear; the band's shape only |
| `ease` | −4 | added to the circumference at the fin tips; < 0 the fins bend and hold |
| `candle_count`, `candle_d` | 7, 22 | the real candles; `candle_height` 150 is for the view only |
| `holder_wall`, `holder_fins` | 0.8, 8 | the holder's wall under its thread, the fins inside |
| `thread_pitch`, `thread_length` | 2, 8 | the holder's thread above the band (45° flanks) and the screen's hub |
| `screen_d`, `screen_wall` | 50, 0.8 | the screen's rim, its funnel and hub wall |
| `front` | star | a star between the two front candles, or a candle in front |
| `band_height`, `band_wall` | 30, 0.8 | the band; its PLA behind the liner |
| `liner` | fused | set by the app from the printer: fused, separate, none |
| `fin_depth`, `fin_pitch`, `fin_width` | 3, 8, 1.6 | the liner's fins, tapering to half at the tip |
| `holder_clearance`, `holder_grip`, `thread_clearance`, `liner_gap` | 1.0, 0.6, 0.25, 0.2 | fits, see `lessons_learned.md` |

## How it works

| Piece | How |
|---|---|
| band shape | the head line (fin tips) is an ellipse of `head_length : head_width` whose perimeter is `head_circumference + ease` (Ramanujan); band and liner are one swept polyhedron each, offsets of it along its normals |
| holder | evenly along the band by arc length; a cup of `holder_wall` (Ø24.6 at the defaults) widening at 45° into a collar Ø28.3 at the band's top, the thread Ø26.2 × 2 above it, 8 long; bore Ø23, 8 fins to Ø21.4 that press 0.3 into the wax, a lead-in at the top |
| wax screen | a hub with the internal thread (0.25 radial gap, as the nuts of fdm_optimized_screws) sits on the collar when screwed down; a funnel Ø50 rising at 45° from its top catches the wax, 19 high |
| head gap | the script echoes how far the screens' undersides stay off the dummy head, hair not counted: 6 mm at the defaults, little less with larger screens (9 at Ø36), as the head narrows only slowly above the band; a warning below 5 |
| star | relief on the band's face, its top arm above the band; the other arms' lower edges lie on the band (no overhang in the air); rays below it |
| logo | standing 0.6 off the band's face in the gap nearest the back, and off each screen's hub under its funnel: the 0.8 walls are too thin to engrave |
| dummy head | `webapp/head.module.js`: above the measuring line exactly the script's ellipsoid (widest section = circumference, height 0.55 × length), face, ears and neck below; surface nets of a distance field |
| where it sits | where the ellipsoid is as round as the fins: `head_rise` in the script, "Sits … above the measuring line" in the app |
| webapp | `serve.js` runs OpenSCAD per part and filament (the newest `candle_crown_st_luzia_veryos_V<n>.scad`); `plate.module.js` and `export.module.js` from `projects/scad_to_3mf_webapp`, with any turn and nesting inside the ring |

## V2 against V1

| | V1 | V2 |
|---|---|---|
| candles | printed, with a bore for an LED, printed flames | real candles, Ø22 by default; not printed |
| holder | socket Ø16 + 0.6, three ribs, a hole for the LED's wire | cup with 8 fins pressing into the wax, collar, external thread, no hole |
| wax screen | none | new part `screen`, screwed onto each holder |
| PLA walls | band 2.4, socket 1.6 | band, holder and screen 0.8 (the user's default) |
| head | 560 | 570 (the user's default) |
| logo | engraved in the band | standing out of the band and the screens |
| filaments | 4: band, TPU, candles, flames | 2: PLA (band, screens), TPU |

## My choices (not from the readme_hgc or the sketch)

| Choice | Why |
|---|---|
| ellipse from length and width, sized by the circumference | three numbers measurable at home; the fins take what the head differs from it |
| TPU as a finned liner, fused on the toolchanger, separate behind lips on the other printer | the sketch's "inside TPU with fins, outside PLA", for the readme's two printers |
| screen as a 45° funnel round the candle, Ø50 | catches the wax and prints without support; the sketch's wings, made printable |
| thread 2 mm pitch, 8 long, clearance 0.25; collar as the stop | the fits of fdm_optimized_screws; the screen sits at the same place each time |
| holder fins in PLA, 8, Ø21.4 at the tips | the sketch's 8 fins; PLA on both printers; the wax gives |
| 7 candles, band 30, star in front, `ease` −4 | from the inspiration photo and reasoning, unmeasured |
| logos standing out | the 0.8 walls leave no room to engrave |

## Checked

| Check | Result |
|---|---|
| meshes (band in all three liner modes, liner, screen) | closed, one body, no triangles without area, Manifold; band 39 898.3 / screen 2 315.73 mm³ as OpenSCAD 2021.01 (39 898.2 / 2 315.76; its STLs keep 56 and 1 triangles without area) |
| edge settings (head 480, 12 candles of 14, 16 candles, pitch 1 and 3, thread 4 and 20, 3 and 16 fins, wall 3, band 16, screen 80) | closed meshes, one body each; asserts for touching holders and screens; the head-gap warning |
| webapp in headless Chrome | head view, plates for both printers, 3MF (3 plates: band, liner, 7 screens) and STL zip downloaded and read back; save, change, reload, new, discard, open, delete |
| tests | 7: head = ellipsoid above the line, head mesh, band turning, nesting, STL, the script's settings, server with saving in a folder of its own |

## Open

| | |
|---|---|
| print | nothing printed: fins in the wax, thread fit on 0.8 walls, screen on the collar, liner untested |
| hair | the screens stay 6 mm off the dummy head without hair; on a real head they may rest on the hair |
| bed | the user's U1 project (`hc70_…_flat_quick_test.3mf`) has a 270 × 271 bed, the app's toolchanger 256: plates after the first land where SnapmakerOrca expects them only with the same bed |
| slicer | the 3MF was read back, not opened in a slicer; the writer is the one checked in `scad_to_3mf_webapp` |
| not in git | `inspo/` (third-party photo), the user's sketch, measurement photos and test slice |

## Files

| File | What |
|---|---|
| `candle_crown_st_luzia_veryos_V2.scad` | the generator, standalone; `part`: assembly, band, liner, screen, candles and flames (view only); `material`: all, pla, tpu |
| `archive/` | V1 (printed candles with LEDs) |
| `webapp/` | the app; `webapp/project/` the saved projects; `deno.json` its tasks |
| `rendered_parts/` | every part under its name |
| `readme_hgc.md` | the goal |
