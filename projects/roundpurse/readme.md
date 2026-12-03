# Round purse

Round purse for a shoulder chain: a box 120 across and 40 deep, and a lid strip that slides around it in a slot in the rim. Two printed parts. Rebuilt as an OpenSCAD script from the Onshape document "purse" (`exports/purse_project_v2`). **Not printed: neither this V1 nor the Onshape model. Every fit is from the model.**

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `roundpurse_veryos_V1.scad` | the generator, standalone, no libraries. `part`: `print` (default), `assembly`, `open`, `box`, `lid` |
| `roundpurse_veryos_V1.3mf` | box and lid on one plate of 256 × 256, made with `projects/scad_to_3mf_webapp` |
| `rendered_parts/` | every part under its name |
| `readme_hgc.md` | the brief |
| `purse_project_v2.zip`, `exports/` | the Onshape export the script is rebuilt from: summary, feature list, sketch geometry, screenshots |

## Parts

Angles: seen from the front, from the right, counterclockwise.

| Part | Size | Printed | What |
|---|---|---|---|
| box | 130.8 × 40 × 120 with lugs | standing on its foot | faces and rim 5 thick; a slot 1.6 wide through the rim's middle from 0° to 224.7°; the rim open from 41.9° to 149.9°, 109.5 × 30; there a lip 3 wide at each face carries the lid's edges; a lug with a Ø6.5 hole at 26° and at 154° |
| lid | strip 1.2 × 29.6, 120° at radius 57.5; knob Ø10 | on one edge | a bead Ø2 along its front edge, a round hollow between knob and bead |

## How it works

- In: the lid's tail goes into the slot at the opening's left end, its front is bent up a little until the bead drops in behind the right edge. After that it does not come out without bending.
- Closed: the knob at the opening's right end, the bead in a notch under the rim's edge, the tail 22° under the rim at the left.
- Open: the tail at the slot's end, the knob's back at 104.7°. 52 of the opening's 110 are free (see Open points).
- Chain: a carabiner 5 thick in each lug. The lugs sit above the middle, the purse hangs upright.

## Checked against Onshape

Logos off, lid as wide as Onshape's.

| | Onshape | Script |
|---|---|---|
| box, volume | 174,208 mm³ | 174,230 |
| box, surface | 73,857 mm² | 73,853 |
| box, size | 130.8 × 40 × 120 | 130.79 × 40 × 120 |
| lid, volume | 7,808 mm³ | 7,808 |
| lid, surface | 9,181 mm² | 9,249 with the chamfer as a step, 9,181 with it as a chamfer (calculated) |
| lid, size where Onshape has it | 55.3 × 30 × 110.1 | 55.31 × 30 × 110.18 |
| hollow between knob and bead, radius | 2.0672 | 2.0672, from the three circles it touches |
| pictures | `exports/…/screenshots` 01, 03, 04, 05 | `part = "open"` from the same directions: the same |

## What the export did not say, or said wrongly

Worked out from the top view and confirmed by the volumes above.

| Export | Model |
|---|---|
| shell thickness not given | 5: faces and rim. The lip's sketch plane lies 5 behind the front face |
| `sketch_geometry.txt`: lid slot at radius 43.46 to 45.06 | the slot lies around the lid, 56.7 to 58.3, in the rim's middle |
| `sketch_geometry.txt`: lid from 125.7°, opening to 128.9° (the state at `#ang` 99) | lid from 104.7°, opening to 149.9° (`#ang` 120): the lid's size, the top view |
| `feature_tree.csv`: slot "blind 10", opening "through all", notch "blind 25" | all three span the 30 between the faces, the faces are whole |
| chamfer on the lid: which edges not said | all edges of both ends, 0.2: the lid's volume and surface |
| lid 30 wide | so it is, in a room of 30: no play at its edges |

## Differences to Onshape

My choices.

| | Onshape | Script | Why |
|---|---|---|---|
| lid's width | 30 | 29.6 | 0.2 play at each edge (`clearance`), as in the slot |
| lid's chamfer 0.2 | chamfer | the first and last 0.2 smaller by 0.1 all around | what a layer of 0.2 makes of the chamfer; the first layer's squeeze must not fill the slot |
| snap edge fillet 0.3 | the snap edge | that edge and the one the lid's tail slides under | one step in the script; a lead-in for the tail |
| lug's neck fillet 1.5 | blended around the lug | rounds at its two sides and on its two faces, corners not blended | |
| numbers | 41.88°, 224.696°, foot 84.17 | 41.9°, 224.7°, 84.2 | dragged values in sketches that are not fully defined |
| logo | none | under the foot, 20 wide; in the lid's inside, 14 wide; 0.4 deep | |

## Settings

| Setting | Default | Onshape | Does |
|---|---|---|---|
| `diameter`, `depth`, `wall` | 120, 40, 5 | Ø120, 2 × `#depth`, shell | the box; the slot lies in the middle of `wall` |
| `lid_angle` | 120 | `#ang` | the lid's strip; the opening is `lid_angle` − 12° |
| `lid_cover` | 22.4 | | how far the closed lid's tail stays under the rim |
| `slot_end` | 224.7 | | where the open lid's tail stops |
| `lid_thickness`, `clearance` | 1.2, 0.2 | `#thick_lid`, `#stol` | the slot is `lid_thickness` + 2 × `clearance` wide |
| `knob_d`, `knob_height`, `bead_r` | 10, 5, 1 | | the knob and the bead |
| `notch_r`, `notch_inset`, `snap_round` | 0.9, 0.55, 0.3 | | the notch the bead sits in when the lid is closed |
| `lug_angle`, `lug_hole`, `lug_wall`, `lug_gap`, `lug_thickness` | 26, 6.5, 3.5, 2, 8 | `#lug_ang`, `#lug_hole`, `#lug_wall`, `#lug_gap`, `#lug_t` | the lugs; `lug_angle` 15 to 30 |
| `logo_depth` | 0.4 | | 0: no logos |

## Print

| | |
|---|---|
| box | standing on its foot; the lugs' undersides rise at 45° |
| lid | on one edge |
| sliced | both parts 109 g, 3 h, no support (ElegooSlicer 1.5.3.5, settings of the turntable's `v6_elegoo.3mf`: Centauri Carbon 2, PLA, 0.2 mm, 2 walls, 15 %, support on, build plate only) |
| first | Onshape's note: 0.2 is tight on many printers, print a short piece of slot and lid first. The script has no such part yet |
| lugs | each carries the purse: 3 to 4 walls or PETG (Onshape's note) |

## Fits

All untested.

| Fit | Value |
|---|---|
| lid in its slot, per side | 0.2 (`clearance`): slot 1.6 for 1.2 |
| lid's edges beside the faces, each | 0.2 |
| open lid's tail to the slot's end | 0.2 |
| bead Ø2.0 under the rim's edge on its way in | 0.39 too high; the lid can give way 0.2, down to the lips |
| bead in its notch Ø1.8 | 0.2 too high, 0.1 too wide at each side |
| lug's hole | 6.5 for a carabiner of 5 |

## Checked in the model

Lid and box intersected with the nightly OpenSCAD (Manifold, lazy union).

| Check | Result |
|---|---|
| both parts, OpenSCAD 2021.01 against the nightly | volumes equal (box 174,172, lid 7,675 with logos), one body each, no open edges, no triangles without area |
| lid turned through its travel | free from 53.5° to 104.7°; closed, 52.3°: 7.7 mm³ in the notch's rim, the squeeze; 0.2° past open the tail is on the slot's end |
| lid moved 0.15 / 0.25 towards the middle, and along its width | free / on the lips, on a face |
| closing with the lid pressed 0.19 onto the lips | 0.2 mm³ at the rim's edge, 1.2 closed, more beyond: no peak before the closed place |
| `slot_end` 266.7 | lid free up to 146.7° |

## Open points

| | |
|---|---|
| the open lid | covers 45° of the opening: the slot ends at 224.7° as it did when `#ang` was 99 and the lid 21° shorter. `slot_end` 266.7 lets the knob's back come to 3° before the opening's left edge, as it did then. Left as Onshape has it |
| the snap | by the model the bead is squeezed into its notch more than it clicks |
| lips at the top | 3 wide ledges out of the faces with nothing under them from 65° up; the slicer prints overhang walls and short bridges there, no support |
| slot near the opening's ends | its roof overhangs up to 42°; sag there takes from the 0.2 |
| left lug | its root reaches 2.5° into the opening since `#ang` is 120; the lid's knob stops well before it |
| my choices | lid 29.6 wide, chamfer as a step, both edges of the rim rounded, logo places, rounded numbers |

## If

| | |
|---|---|
| the lid sticks in the slot | `clearance` 0.3 |
| the lid should uncover the whole opening | `slot_end` 266.7 |
| the carabiner's gate is too small for a lug | `lug_thickness` 6 (Onshape's note) |
