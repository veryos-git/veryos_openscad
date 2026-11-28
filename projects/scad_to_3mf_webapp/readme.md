# SCAD to 3MF

Webapp for every OpenSCAD script under `projects/`: shows its parts on the printer's plates in 3D and downloads them as one 3MF, each part on its filament (PLA and TPU in one print), each piece on its plate. OpenSCAD alone exports STL, one mesh in one material.

![the app with the video light softbox V10](preview.png)

## Start

| Step | What |
|---|---|
| 1 | `deno task start` in this folder (another port: `deno task start 8783`) |
| 2 | http://127.0.0.1:8782/ , or straight to a script: http://127.0.0.1:8782/#video_light_softbox/video_light_softbox_veryos_V12.scad |
| 3 | pick the printer's bed, check the counts, change settings if needed |
| 4 | Download 3MF, open it in the slicer with that printer, filament 1 PLA (or PETG), filament 2 TPU |

`deno task test` runs the tests (11).

## What a script needs

| Line | Example | What the app does |
|---|---|---|
| `part` choice | `part = "print_layout"; // [frame_top:Frame top,screw:Light clamp screw,…]` | lists the script; one OpenSCAD run per part |
| `material` choice whose first entry, `all` or `both`, gives everything | `material = "all"; // [all,pla,tpu]` | one run per part and material; `pla` goes on filament 1, `tpu` on filament 2, in the choice's order. Another `material` choice (ringclick V8's engraved `[none, PLA, PETG]`) is an ordinary setting |
| `pieces` in `[Hidden]` | `pieces = [["frame_top", 1], ["screw", 2]];` | the counts of one print; without it, the default part once |
| parts in print orientation | as for `render_parts.py` | each piece is moved onto the bed and centred, never turned upright |

Everything else in the Customizer groups is a setting in the app, read from the script's comments as OpenSCAD's Customizer does.

## The page

| Part | What |
|---|---|
| top bar | script, ↻ to read it again after saving, status, Download 3MF |
| Pieces & plates | bed (Bambu Lab A2L, A1, Snapmaker U1, Elegoo Centauri Carbon 2, own size), count per part (click a name to see it), plates with their filament changes |
| Settings | the script's groups as cards; a change renders every counted part anew |
| view | plates as the slicer lays them out, filament colours in the legend; drag turns, wheel zooms, right or shift drag moves |

## The 3MF

| What | How |
|---|---|
| piece | one object, a part per material, `extruder` set per part in `Metadata/model_settings.config`; copies share one mesh |
| plates | rows from the deepest piece, 5 apart and from the edge, a new plate when one is full, each plate's pieces centred; a piece wider than the bed is turned 90° |
| plate positions | as Bambu Studio and the Orca slicers place their plates (grid, 1.2 beds apart), so pieces land on their plates. **The slicer must use a printer with the bed chosen here** |
| filament changes | counted per plate from the meshes, layers of 0.2, as the slicer orders a layer's filaments; Bambu Studio counts the same for the softbox V10 (4, 0, 1), V11 (4, 0, 50) and V12's frames (8) |
| no printer or filament settings | the slicer keeps its own; a 3MF's `project_settings.config` is read only when the file claims to be the slicer's own (`lessons_learned.md`) |

## How it works

| File | What |
|---|---|
| `webapp/serve.js` | lists the scripts (not in `archive/`, `01_published_or_archived/`, apps), reads settings and `pieces`, runs OpenSCAD: `$OPENSCAD`, else `.gitignored/tools/OpenSCAD-nightly.AppImage` with Manifold and lazy union as the user renders, else `openscad` |
| `webapp/setting.module.js` | the Customizer parser and the checked `-D` arguments, from the ball joints app |
| `webapp/plate.module.js` | plates, plate grid, layers and filament changes |
| `webapp/export.module.js` | 3MF writer, from the ball joints app, with plates and turned pieces |
| `webapp/client.module.js`, `viewer.module.js` | the page and its WebGL view |

## Checked

| Check | Result |
|---|---|
| tests | 11: Customizer parser, filaments only from an `all`/`both` choice, plates inside the bed and apart, filament changes, 3MF content, server with a test script, refused paths and settings |
| a script without `material` and `pieces` (disc_launcher V2) | 1 piece, 1 filament, its default part |
| softbox V10 in headless Chrome, A2L bed | 42 pieces on 3 plates, rendered in about 2 s with the nightly |
| that 3MF in Bambu Studio 2.9 CLI with the user's A2L PETG + TPU settings | plates as written; plate 1 (frames) 4 changes, 195 min; plate 2 (covers) 0, 182 min; plate 3 (clamps, screws) 1, 249 min |
| softbox V11, screws lying, the same way | plates as written; plate 3 50 changes, 367 min |
| the user's saved prime tower position (137, 183) | lies under frame_top: the CLI stops with a conflict. Without a saved position the slicer finds room |

## Open

| | |
|---|---|
| slicer GUI | tested with the command line only; the user opening the 3MF is the real test |
| prime tower | the layout keeps no room for it; if the slicer reports a conflict, drag the tower or press Arrange |
| other slicers | SnapmakerOrca and ElegooSlicer read the same plate format as Bambu Studio, not tried with plates |
