# Cross frame

The cross frame (x-frame) of a marionette, after [readme_hgc.md](readme_hgc.md) and its sketch: two crosses lie on each other with the threads between them, one screw through their middle presses them together. Undo the screw a turn and a thread can be pulled to another length or moved along its bar. Three printed parts, nothing else. **V1 is not printed: every fit and every force below is from the model.**

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `cross_frame_veryos_V1.scad` | the generator, standalone, no libraries. `part`: `print_layout` (default), `assembly`, one per part |
| `cross_frame_veryos_V1.3mf` | the three pieces on one plate of 256 × 256, each its own object, made with `projects/scad_to_3mf_webapp` |
| `rendered_parts/` | every part under its name |

## Parts

| Part | Pieces | What |
|---|---|---|
| top_frame | 1 | the upper cross, in the hand: hole for the screw, 5 ridges on each arm |
| bot_frame | 1 | the lower cross: thread for the screw, 7.8 long, 6 ridges on each arm |
| frame_screw | 1 | 8 mm, as `fdm_optimized_screws`, 20 long, hex head 16 × 6 to turn by hand; its tip stands 3 out of the bottom frame |

## How the threads are trapped

The sketch asks: flat or optimized teeth? Teeth, and they run along the bars, not across them as drawn.

| | |
|---|---|
| teeth | ridges with 45° flanks, 3 apart, 1.0 deep, crest and valley floor 0.5: the profile of the screws' thread. One frame's ridges lie in the other's valleys |
| a thread across a bar | bent over all 11 ridges, pinched on 10 pairs of flanks |
| why not across the bar | a thread laid across the bar would then lie in one valley, beside the ridges: held by friction alone, as between flat faces |
| why not flat | friction alone, and nothing keeps the frames from turning on each other |
| position | the long bar's ridges run across the cross bar's: the frames fit in one position only |
| around the screw | both frames flat, 0.2 below the valleys; they never touch there |
| where the thread leaves | the top frame has no ridge along a bar's sides: a groove 1.0 high stays open there, the thread hangs out of it |
| a thread of 0.3 | lifts the frames 0.42 apart (1.41 × its thickness); 0.58 of the teeth stay in each other |
| the screw's force | shared among the threads like a table's weight among its legs: on one bar, a thread twice as far from the screw as the one on the other arm gets half its force |

## Size

| | |
|---|---|
| cross | 108 × 80, bars 18 wide; 17 high closed, 23 with the screw's head |
| arms from the screw | long 72, short 36, sides 40: about the sketch's proportions |
| hanging hole | Ø5 through both frames, in the short arm (the small circle in the sketch, read as a hole for a hook) |
| print | 28 g, 52 min for all three (ElegooSlicer 1.5.3.5, settings of the turntable's `v6_elegoo.3mf`: Centauri Carbon 2, PLA, 0.2 mm, 2 walls, 15 %) |

## Settings

| Setting | Default | Does |
|---|---|---|
| `bar_width` | 18 | of both bars |
| `frame_thickness` | 9 | of each frame |
| `long_arm`, `short_arm`, `side_arm` | 72, 36, 40 | from the screw's axis to the arm's end |
| `hang_hole_d` | 5 | 0: no hole |
| `teeth` | 6 | ridges across a bar on the bottom frame. Fewer are deeper: 6 for a thread up to 0.42, 5 up to 0.64, 4 up to 0.95 |
| `thread_d` | 0.3 | the thickest thread; the script stops if the teeth are too shallow for it |
| `screw_reach` | 3 | the screw's tip out of the bottom frame |
| `thread_clearance` | 0.25 | the screw in the bottom frame's thread, radial |

## Print

| Part | Lies | Note |
|---|---|---|
| top_frame | outer face on the bed, teeth up | |
| bot_frame | outer face on the bed, teeth up | the screw's thread stands upright |
| frame_screw | lying on its cut | as `fdm_optimized_screws`: the cut takes 5.2 off one side of the head |

- Sliced with the settings above, support on (tree(auto), 30°, critical regions only): no support at any part.
- Each ridge's last layer is 0.7 wide and prints as a loop of two lines with classic walls.

## Use

1. Lay the bottom frame down, teeth up. Lay each thread across a bar where it shall hang, its end standing out at the other side.
2. Lay the top frame on it, teeth down, long arm on long arm, and turn the screw in through it until it is firm.
3. To change a thread: undo the screw one turn, pull the thread through or push it along the bar, tighten again.

- All threads come loose at once: lay the puppet down first.
- One thread on an arm holds best. Two on one arm: the one nearer to the screw gets more of the force.

## Fits

All untested.

| Fit | Value |
|---|---|
| screw in the bottom frame's thread, radial | 0.25 (`thread_clearance`), as the nuts of `fdm_optimized_screws` |
| screw in the top frame's hole, diameter | 8.6 (+0.6, `hole_clearance`) |
| teeth in teeth | 0 between the flanks |
| frames around the screw | 1.4 apart when the teeth are closed |

## Checked in the model

Parts intersected in the assembly with the nightly OpenSCAD (Manifold) and with OpenSCAD 2021.01.

| Check | Result |
|---|---|
| every part's volume, OpenSCAD 2021.01 against the nightly with lazy union | equal to 0.3 ppm; one body each, 3 in the print layout |
| meshes of the nightly | every edge on two triangles, no triangle without area |
| meshes of 2021.01 | 8 edges on four triangles and one triangle without area in the bottom frame's thread, where it meets its lead-in at the bed; 4 such edges at the screw's tip |
| top frame on the bottom frame, closed | they touch, no overlap; 0.01 higher free |
| top frame 0.05 lower | overlaps |
| top frame 0.1 along the long bar / across it | overlaps at the cross bar's teeth / at the long bar's |
| top frame lifted by a thread of 0.3 | free |
| screw in the bottom frame, tight and 3 undone | free |
| screw's head on the top frame | touches, no overlap |
| `teeth` 5 and 4, a cross 136 × 110 with bars 22 × 10, a 10 mm screw, no hanging hole | one body each, clean meshes |

## Open points

| | |
|---|---|
| hold | not measured. It comes from the screw's force and the teeth, and both are untried |
| thread | 0.3 is assumed; the sketch says transparent nylon |
| thin thread | under about 0.2 it may lie in the layers' steps without being pinched |
| long arm | a thread near its end is 66 from the screw: the least force of the four |
| arms bend | the frames are stiff on purpose (18 × 9 each). Thinner ones press less far from the screw |
| screw's head | under the palm, 6 high, one side cut off by the lying print |
| my choices | teeth along the bars, their size, bars 18 × 9, the arms' lengths, the 8 mm screw and its head, the hanging hole's size and place, thread 0.3, the logo's places (underside of the bottom frame; end face of the top frame's long arm), edge chamfer 0.8 |

## If

| | |
|---|---|
| a thread slips | tighten; move it nearer to the screw; thicker thread |
| a thread is thicker than 0.42 | `teeth` 5 or 4 and `thread_d` to its thickness |
| the screw turns hard / wobbles | `thread_clearance` 0.3 / 0.2 |
| the frames do not close | look for a blob between the teeth; the frames fit one way round only |
