# Video light softbox

Fully printed softbox for a flat cuboid video light. The sizes are parameters; their defaults are those for the SmallRig RM 40C (40 W). The light is held by two separate clamps that hook under rails of the frame top. The diffusion fabric is held on the front frame's lips by eight printed fabric clamps. Since V10 PLA (or PETG) and TPU in one print: TPU where the softbox touches the light and the fabric.

| Version | Script | Where | State |
|---|---|---|---|
| V1 to V6 | `cuboid_video_light_softboxV1.scad` … `V6.scad` | `01_published_or_archived/cuboid_video_light_softbox/` | archived. V6 printed for the SmallRig: a clamp tower broke (`problems/readme_hgc.md`) |
| V7 | `video_light_softbox_veryos_V7.scad` | `archive/` | printed 2026-11-28, the print "v6p2": the concept works; the light did not fit because its magnetic honeycomb grid was on (`problems/v6p2`) |
| V8 | `video_light_softbox_veryos_V8.scad` | `archive/` | printed 2026-11-28: the light fits, the screws are a bit short; no way to hold the fabric at the corners (`problems/v8`) |
| V9 | `video_light_softbox_veryos_V9.scad` | `archive/` | screws 36 instead of 30, new part fabric_clamp. Printed 2026-11-28 in PETG on the A2L (`v9.3mf`): "everything works" |
| V10 | `video_light_softbox_veryos_V10.scad` | `archive/` | TPU tip on the screws, TPU light seat in frame_top, TPU lip faces in frame_front; screws print standing. Not printed |
| V11 | `video_light_softbox_veryos_V11.scad` | `archive/` | V10 with the screws lying again, TPU tip kept (the user's choice). Not printed |
| V12 | `video_light_softbox_veryos_V12.scad` | here | V11 with TPU on the rails' faces the light clamps slide on. **Not printed yet** |

Until 2026-11-28 this folder was `softbox_smallrig_40W`, and V7 and V8 were `softbox_smallrig_40WV1.scad` and `softbox_smallrig_40WV2.scad`.

3MF with every part on its filament and plate: the webapp in `projects/scad_to_3mf_webapp` (`deno task start` there, then http://127.0.0.1:8782/#video_light_softbox/video_light_softbox_veryos_V12.scad).

![section through a light clamp](section.png)

![section through a fabric clamp on its lip](section_fabric_clamp.png)

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `video_light_softbox_veryos_V12.scad` | the generator, standalone, no libraries. `part`: all parts on the bed, assembly, and each part in its print orientation. `material`: `all`, `pla` or `tpu`. `pieces`: what one softbox needs, for the webapp |
| `video_light_softbox_veryos_V12.3mf` | all 42 pieces from the webapp on 3 plates of the A2L (330 × 320), PLA on filament 1, TPU on filament 2 |
| `rendered_parts/` | every part under its name, TPU in red |
| `section.png`, `section_fabric_clamp.png`, `section.py` | names inside the light clamp (foot, rail, hook, thread, TPU pad, seat and rail) and the fabric clamp (back jaw, roof, bar, tongue, slit, bead, TPU skin); the script draws both from the newest version |
| `pla_tpu_mm_example.3mf` | the user's example: V9's screw lying, its tip cut off and set to TPU |
| `archive/` | V7, V8 and V9 with their STLs, V10 and V11 with their 3MFs |
| `problems/` | the V6 print's problems; `v6p2/`: the V7 print's, with the user's note on the grid; `v8/`: the V8 print's, with the sketch of a fabric clamp |
| `cuboid_video_light_softboxV5.3mf`, `V6.3mf`, `V62.3mf`, `V5.stl`, `v6p2.3mf`, `v9.3mf` | print files of the V5, V6, V7 and V9 builds |
| `readme_hgc.md` | original goal |

## V12 against V11

The user: "also use tpu on the parts where the light_clamp slides on". Only frame_top changes, `material = all` has V11's volume; fits unchanged, the TPU is flush.

| Rail face | Light clamp there | TPU | In the print |
|---|---|---|---|
| top, from the light's seat to beyond the rails' ends, on both long sides | the feet stand and slide on it while the screw is loose | `tpu_skin` 0.6, joined to the light's seat | on the bed, the seat's 3 layers: no extra changes |
| underside, from 0.1 beyond the frame's wall to the rail's end | the hooks pull at it once the screw is tight: holds the clamp along the rail | 0.6 | the rails' top 3 layers, at 4.4 to 5.0 |

| Sliced, A2L, PETG + TPU 95A | Filament changes | Time | Filament |
|---|---|---|---|
| plate 1, V12: frame_top, frame_front | 8 | 3 h 34 min | 86.7 g PETG (84.1 in the parts), 9.0 g TPU (6.3 in the parts) |
| plate 1, V11 | 4 | 3 h 15 min | 86.1 g PETG, 6.2 g TPU |

## V11 against V10

The user: "i suggest to still place the screws flat on the printbed even though they have tpu at the tip (in the fdm slicer i can also use support for floating tpu parts)". The screws print lying on a flat of the head again, `screw_cut` 0.1, as up to V9: the layers run along the shank. The TPU pad is V10's; lying, it is cut flat like the thread and rests on the bed, no support needed.

| Sliced, A2L, PETG + TPU 95A | Filament changes | Time | Filament |
|---|---|---|---|
| plate 3, V11: 2 light_clamp, 2 screw lying, 8 fabric_clamp, 24 thumb_screw | 50 | 6 h 7 min | 94.7 g PETG (87.0 in the parts), 15.2 g TPU (0.4 in the pads) |
| plate 3, V10: the screws standing | 1 | 4 h 9 min | 93.7 g PETG, 0.8 g TPU |
| the 2 screws alone, V11 | 50 | 2 h 53 min | 12.9 g PETG, 15.2 g TPU |
| the 2 screws alone, V10 | 1 | 62 min | 11.9 g PETG, 0.8 g TPU |

The pads lie in the lowest 10 mm of the plate, so every layer up to 10 holds both filaments, whichever parts share the plate. Plates 1 and 2 are V10's. All other parts are V10's, same volume.

## V10 against V9

PLA on PLA, or on the light's metal, is slippery (the user, after V9 worked). TPU grips. On a printer with one nozzle every print layer that holds both filaments costs a filament change, so V10 puts TPU only where it lies in few layers: on the faces that print on the bed, or at the top of a print.

| Part | V9 | V10 | Grips | Print layers with TPU |
|---|---|---|---|---|
| screw | lying, tip chamfered 2 | standing on its head; thread 34 with a 45° chamfer into the root, then a TPU pad Ø10.4 × `screw_pad` 2 | the light: it is held along its length by friction only | the top 10, above everything else on its plate |
| frame_top | | the light's seat, the plate's face under the light (129 × 83 less the opening), TPU `tpu_skin` 0.6 deep | the light from below | the first 3 |
| frame_front | | the 8 lips' front faces, TPU 0.6 deep, flush | the fabric where the fabric clamps' beads press it on | the first 3 |
| light_clamp, fabric_clamp, thumb_screw, covers | | unchanged, same volume as V9's | | none: their contact faces stand upright in the print, TPU there would be in every layer |

| Why not | Cost |
|---|---|
| the screw lying with a TPU tip, as in `pla_tpu_mm_example.3mf` | sliced with its A2L settings: 54 filament changes, 2 h 53 min, 27 g for one screw; all PETG 24 min, 3 g |
| a TPU bead on the fabric clamp's tongue | the clamp prints on its side, 16 high: TPU in all 80 layers |
| TPU on the light clamps' hooks or feet | the clamp prints on its side, 22 high: 110 layers |

Sliced with the user's A2L settings, PETG + TPU 95A, from the webapp's 3MF (Bambu Studio 2.9 CLI):

| Plate | Pieces | Filament changes | Time | Filament |
|---|---|---|---|---|
| 1 | frame_top, frame_front | 4 | 3 h 15 min | 86.1 g PETG, 6.2 g TPU (5.0 in the parts) |
| 2 | 2 wallcover_big, 2 wallcover_small | 0 | 3 h 2 min | 115.7 g PETG |
| 3 | 2 light_clamp, 2 screw, 8 fabric_clamp, 24 thumb_screw | 1 | 4 h 9 min | 93.7 g PETG (87.3 in the parts), 0.8 g TPU |
| the 2 screws alone | | 1 | 62 min | 11.9 g PETG (5.5 in the screws: the prime tower grows up to the change at the top), 0.8 g TPU |

V11 lays the screws down again: plate 3 then needs 50 changes (V11 against V10 above).

| With a V9 build | Print |
|---|---|
| fewest prints | 2 screws: the light no longer slides |
| fabric slips on the lips | frame_front |
| the light slips on its seat, or the clamps along the rails | frame_top |

## V9 against V8

| | V8, as printed | V9 |
|---|---|---|
| SmallRig's thickness | 38, read from a photo of the V7 print | 32, the data sheet's. The 38 was the light with its magnetic honeycomb grid on (user's note in `problems/v6p2`); without it the light fits and V8's screws are "a bit short" |
| `light_height`, `light_headroom` | 38, 6 | 32, 12: the same clamps, roof at 44 |
| screw | 30 long: tip down to 32 above the plate, just at the light | `clamp_roof + light_headroom + screw_reach` = 18 + 12 + 6 = 36: tip down to 26, follows the clamp's height. Holds a light 26.5 to 43.5 thick |
| fabric on the front frame | clothespins on the eight lips; none at hand for the corners | new part fabric_clamp, 8 ×, one on each lip, with a thumb_screw each |
| thumb_screw | 16 | 24: 16 for the covers, 8 for the fabric clamps; the part is unchanged |
| frame_top, frame_front, light_clamp, covers | | unchanged, same volume to 0.001 cm³ |

## Fabric clamp

After the user's sketch (`problems/v8/image.png`): a U over a lip, one jaw with a thumb screw, the other a spring with a round tip. Names as in `section_fabric_clamp.png`.

| Piece | What it does |
|---|---|
| back jaw | lies on the lip's back face (towards the light); holds the thread for a thumb_screw, the same part as on the covers |
| roof | beyond the lip's tip, 1 away from it: room for fabric folded around the tip. The logo is in its end |
| tongue | spring in the front jaw, 1.2 thick, 13.3 from where it leaves the bar to the bead. It reaches over two thirds of the frame's rim, which makes it that long |
| bead | Ø4 round bump on the tongue, opposite the screw; reaches 0.3 into a bare lip, so the clamp holds the fabric without the screw |
| slit | 1.2 between tongue and bar. The bead gives about 1.0 before the tongue's tip rests on the bar: room for the 0.3 press and about 0.7 of fabric on both faces of the lip |
| bar | stiff, 3 thick: once the tongue rests on it, a tightened screw clamps the lip hard and cannot overbend the tongue |

| Number | Value | From |
|---|---|---|
| tongue's strain where it rests on the bar | 1.0 % | 1.5 × 1.2 × 1.0 / 13.3² (lessons_learned) |
| tongue's spring | about 10 N/mm: 3 N on a bare lip, 7 N with 0.4 of fabric | 3 E I / L³, E 3300 MPa as reckoned for the matchbox tab; not measured |
| thumb screw beyond the back jaw | 1.7, of which about 0.7 of travel is needed until the tongue rests | thumb_screw_length 6.2 less the jaw's 4.5 |
| sliced with V6's settings, support on | 2.8 g, 9 min 35 s each, no support | Bambu Studio CLI, `cuboid_video_light_softboxV6.3mf`'s settings; the slit stays open in every layer |

## What to print

| Part | Qty | Prints | TPU |
|---|---|---|---|
| screw | 2 | lying on its flat | pad at the tip |
| fabric_clamp | 8 | on its side | |
| thumb_screw | 24: 16 for the covers, 8 for the fabric clamps | lying on its flat | |
| light_clamp | 2 | on its side | |
| frame_top | 1 | on its back face | light seat, rails' top and underside |
| wallcover_big | 2 | flat, lip up | |
| frame_front | 1 | on its front face | lip faces |
| wallcover_small | 2 | flat, lip up | |

Filament 1 PLA or PETG, filament 2 TPU (95A on the A2L). Without TPU every part prints in one filament as before.

## Assembly

1. Screw the four covers to frame_top and frame_front, as before.
2. Lay the light on the plate, its 1/4" thread towards the notch.
3. Lower a clamp over the middle of the light, where the rails have their gap, and slide it outwards until its hooks are under the rails. The second clamp to the other side.
4. Tighten both screws. Mount the tripod head last: it stands in the gap.
5. Turn a thumb_screw into each fabric clamp's back jaw until its tip is flush with the jaw's inside.
6. Lay the fabric over the front opening and the lips. At each lip pull it taut and push a fabric clamp onto the lip from outside, bar to the front, screw to the back, until its roof stops at the lip's tip. The clamp holds on its own; tighten the screw to lock it. Corners first, then the middles.
7. To take the light out: loosen the screws, slide the clamps back to the middle, lift them off. A loose clamp stands on its feet and stays hooked.

## Sizes

The defaults are those for the SmallRig RM 40C.

| Parameter | Default | From |
|---|---|---|
| `light_length`, `light_width` | 129, 83 | the V6 print, measured in its 3mf; SmallRig's data sheet says 128 × 80 |
| `light_height` | 32 | SmallRig's data sheet; the light fits under V8's clamps and their 30 screws end at 32. Not measured |
| `light_headroom` | 12 | keeps V8's clamps; with it they also go over the light with its grid on (about 38 together, by a photo) |
| `screw_reach` | 6 | how far below `light_height` the screw's tip reaches; 0 was V8's 30 screw on a 32 light |
| `screw_pad` | 2 | my choice: TPU tip, 10 layers; the thread keeps 34, more than the roof's 18 |
| `tpu_skin` | 0.6 | my choice: 3 layers of 0.2 |
| `softbox_depth` | 80 | the V6 print |
| `tripod_cutout_depth` | 15 | the V6 print |
| `clamp_width`, `clamp_roof`, `clamp_leg` | 22, 18, 6 | V7 |
| `clamp_rail_width`, `clamp_rail_thickness`, `clamp_clearance` | 7, 5, 0.5 | V7 |
| `fabric_clamp_width` | 16 | the lip's straight tip (20 wide less its 2 bevels) |
| `fabric_clamp_wall`, `fabric_clamp_bar` | 4.5, 3 | my choice: 2.25 turns of thread; bar and roof take 150 N from the screw at about 30 MPa, by the beam formula |
| `fabric_clamp_tongue`, `fabric_clamp_slit`, `fabric_clamp_press` | 1.2, 1.2, 0.3 | my choice, see Fabric clamp |
| everything else | | V6's defaults |

## Checked in the model

| Check | Result |
|---|---|
| V12's frame_top | `pla` 44.999 + `tpu` 3.276 = `all` 48.275 cm³, V11's volume; nightly and 2021.01 the same; TPU in 7 bodies: seat with the rails' tops, 4 rail undersides, 2 islands in the logo; open edges as before (33 nightly, 16 CGAL, the thread) |
| V11's screw, lying | `pla` 4.226 + `tpu` 0.164 = `all` 4.390 cm³, nightly and 2021.01 the same, no open edges; TPU from z 0 to 10, on the bed; print_layout 42 bodies, its TPU 13 |
| V10 against V9, `material = all` | light_clamp, fabric_clamp, thumb_screw, covers, frame_top, frame_front: same volume; screw 4.663 cm³ (V9 4.389) |
| V10 `pla` + `tpu` | add up to `all` for every part: frame_top 46.087 + 2.188, frame_front 87.301 + 1.954 (8 skins), screw 4.498 + 0.166; nightly and 2021.01 the same; no open edges but CGAL's 16 in frame_top's thread, 6-digit ASCII as before |
| V9's frame_top, frame_front, light_clamp, thumb_screw, wallcover_big, wallcover_small against V8's | same volume to 0.001 cm³ |
| every part exported with OpenSCAD 2021.01 (CGAL) and with the nightly (lazy union, Manifold) | same volumes; the nightly's meshes have every edge on two triangles, CGAL's fabric clamp has 14 edges not on two triangles in its thread (6-digit ASCII), as V8's light clamp had in its own |
| print_layout | 42 separate bodies (V8: 26, now 8 fabric clamps and 8 thumb screws more), on the same 359 × 441 as before |
| a fabric clamp on each of the 8 lips, with its thumb screw, against frame_front, frame_top, all four covers and their 16 thumb screws | no overlap; the back jaw lies on the lip, the bead reaches 0.3 into it as drawn, the back jaw's end is 1.5 from the cover's lower edge |
| fabric clamp sliced, support on | no support; the slit, the gap to the lip and the tongue stay as drawn |
| V8 and earlier: light clamp sweeps, hooks, clamps against the covers | as in V8; the clamps are unchanged |

## Open

| | |
|---|---|
| print | V10 is not printed: TPU on PETG or PLA, the pad's hold on the screw's end, the 0.6 skins' grip, whether the TPU seat lets the light sit level |
| slicer GUI | the 3MF was sliced with the command line only; on a conflict with the prime tower, move the tower |
| SmallRig's thickness | 32 by the data sheet and the short screws, not measured |
| fabric's thickness | not known; V9's fabric clamps work with the user's fabric in PETG, room up to about 0.7 on the lip's two faces together |
| thread in the light clamp, under load | prints lying, works in V9's PETG print tightened by hand; a lying 16 mm thread split along a layer in `mikrofonarm_tischklemme` V3 (PLA, tightened with a T bar): no lever on these screws |
| tripod head | the rails stick out 7 beyond the frame's top edge, from 29 off the middle outwards; a head wider than 57 at the plate's level touches them |
