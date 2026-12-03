# Simple marionette

The simple marionette of the sketch (`20261202_214637.jpg`): body, head on a neck, two feet on long legs, a tail. Neck, legs and tail are chains of one link, the Onshape part `sturdy_ang3 - widebase.step`, rebuilt in the script. The whole puppet is one print in place: 36 loose pieces that hang in each other, nothing to put together. Four threads carry it: head, both feet, butt. **V1 is not printed: every fit below is from the model.**

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `simple_marionette_veryos_V1.scad` | the generator, standalone, no libraries. `part`: `puppet` (default), `hanging`, `joint_test`, `link`, `body`, `head`, `foot` |
| `simple_marionette_veryos_V1.3mf` | the puppet on a plate of 256 × 256, one object of 36 pieces, made with `projects/scad_to_3mf_webapp`. Do not split it into parts in the slicer |
| `rendered_parts/` | every part under its name |
| `sturdy_ang3 - widebase.step` | the link from Onshape, the script's reference |

## Words

| Word | Means |
|---|---|
| link | one piece of a chain: a loop and an eye |
| loop | the wedge-shaped ring of a link, lying at 35° to the bed; the next link hangs in it |
| bar | the loop's far end, around which the next eye stands |
| slot | the hole through the loop |
| eye | the upright ring of a link, on its wide base |
| wide base | the flat foot under the eye that holds the link on the bed |
| neck, leg, tail | the chains: 6, 10 and 6 links |
| body | carries four loops, one per chain |
| head, foot | each has an eye that stands around its chain's last bar |
| nape | the back of the head, where its thread goes through |

## Why belly up

The face on the bed is the puppet's back and the top of its head.

| | |
|---|---|
| a joint folds | 95° away from the bed, 22° towards it, 32° to each side, twists 15° (by the model, the STEP and the script alike) |
| what stops it towards the bed | the eye's wide base under the next loop's cheeks |
| legs | leave the body sideways and must fold 90° down at the hip: belly up that is the free direction, and they hang straight. Back up, each joint would give 22°: bow legs, 16 further out on each side |
| neck | sags between head and body in the stiff direction; the hanging view bends it 16° a joint |
| cost | the flat faces are on the back and on top of the head; the hips sit 3.7 below the back |

## The link against the STEP

| | STEP | Script |
|---|---|---|
| size | 12.374 × 8.146 × 7.246 | 12.372 × 8.140 × 7.246 |
| volume | 224.41 | 221.33 (−1.4 %); 220.6 in both, 3.7 only in the STEP, 0.7 only in the script |
| play of the next link at pitch 7.8, along / across / up | 0.50 to 0.60 / 0.96 / 0.58 | 0.54 to 0.58 / 0.96 to 0.98 / 0.58 |
| joint's range | 95° / 22° / 32° / 15° | the same |

| Left out or simplified | Effect |
|---|---|
| the hollow fillets (r 1) between the wide base and what stands on it, and the blends where the base's end meets the ring | 2.7 of the missing 3.7 mm³; sharp inner edges there, up to 0.15 less beside the ring's foot |
| the slot's round wall and its two corners behind it stand as planes | 0.7 mm³; the wall up to 0.04 further back |
| the outline's two arcs are joined by a straight piece at the tip | 0.07 at the tip |

Pitch is not in the STEP. Smallest gap between two links, measured on the STEP:

| pitch | 7.4 | 7.5 | 7.6 | 7.7 | **7.8** | 7.9 | 8.0 | 8.1 | 8.2 | 8.3 |
|---|---|---|---|---|---|---|---|---|---|---|
| gap | 0.13 | 0.23 | 0.33 | 0.43 | **0.51** | 0.44 | 0.36 | 0.28 | 0.20 | 0.12 |

## Size and print

| | |
|---|---|
| on the bed | 214 × 157 × 14, belly up, no support, no brim |
| pieces | 36: body, head, 2 feet, 32 links |
| print | 15.5 g, 1 h 21 min (ElegooSlicer 1.5.3.5, settings of the turntable's `v6_elegoo.3mf`: Centauri Carbon 2, PLA, 0.2 mm, 2 walls, 15 %) |
| support | on in those settings (tree(auto), 30°, critical regions only): none generated |
| first layer | 38 islands: the 36 pieces and two inside the logo |
| overhangs | the loops rise at 35° from the bed, as in the STEP; body and head at 45° |
| bridges | each bar, 5 long between the loop's cheeks; the eyes' crowns; the tunnels |
| `joint_test` | 4 links, 1.6 g, 9 min: print it first |

## Settings

| Setting | Default | Does |
|---|---|---|
| `neck_links`, `leg_links`, `tail_links` | 6, 10, 6 | links per chain; `tail_links` 0: no tail |
| `pitch` | 7.8 | from link to link, 7.5 to 8.2: see the table above |
| `body_size` | 26, 32, 14 | across, along, back to belly |
| `head_size` | 17, 19, 13 | across, nape to nose, top to chin |
| `foot_length`, `foot_height`, `foot_thickness` | 24, 9, 8 | heel to toe, sole to ankle, width |
| `thread_hole_d` | 2 | tunnels and holes for the threads |
| `logo_width`, `logo_depth` | 12, 0.4 | in the body's back |

The link's numbers are in `[Hidden]`, as measured.

## Threads

| Thread | Where | On the cross frame |
|---|---|---|
| head | tunnel across the nape, 1.4 under the top of the head | long bar |
| butt | tunnel across the body's back end, 1.4 under the back | long bar |
| feet | hole through each foot, 7 before the ankle | cross bar, one each side |

- Push the thread through, lead both ends up and knot them above the part.
- The frame: [cross_frame](../cross_frame/readme.md).

## Checked in the model

Nightly OpenSCAD (Manifold, lazy union) and OpenSCAD 2021.01.

| Check | Result |
|---|---|
| volume of `link`, `joint_test`, `body`, `head`, `foot` in both builds | equal to 7 ppm; 1, 4, 1, 1, 1 bodies |
| `puppet`, nightly | 36 bodies, 19325 mm³. 2021.01's full render stopped after 13 min, unfinished: it joins the 36 pieces one by one |
| meshes | no open edge, no turned triangle; up to 8 edges on four triangles per part, 20 to 40 in the puppet from run to run (looked at in the link: a pair of triangles without area) |
| each pair of neighbours as printed: link and link, body and first link (4), last link and head, last link and foot (2) | free; still free moved 0.4 along each axis and 0.3 along all three; touching at 0.55 to 0.65 |
| the hanging view's joints: hip 90°, neck 40° and −16°, tail 30°, head 40° | free without using the play |
| other settings: no tail, 1 neck link, pitch 7.5 and 8.2, body 30 × 40 × 18 with head 20 × 22 × 16 | right number of bodies |
| the 3MF in ElegooSlicer's command line, the settings above put into a copy | slices as above |

## Open points

| | |
|---|---|
| the joint | gap 0.5, unprinted here. `joint_test` tells |
| pitch | 7.8 is the widest gap, not a number from Onshape |
| head | the neck pulls at its back; by a rough balance the nose rises about 7° with the tunnel at the nape, 30° with it in the middle |
| feet | hang toe down when lifted: the ankle is behind their middle |
| body | hangs between the butt thread and the neck, as in the sketch |
| threads' length, their thickness | not set; holes of 2 take any thread |
| OpenSCAD 2021.01 | 50 s for a link, about a minute for a preview; the nightly takes 5 s for the puppet |
| my choices | pitch 7.8, belly up, all sizes and link counts, loops on the body and eyes on head and feet, the threads' places, eyes and smile, logo in the back, 45° walls of body and head |

## If

| | |
|---|---|
| links are fused | 7.8 is already the widest gap: less squish on the first layer, less flow, or print larger |
| a chain is stiff | work each joint by hand once |
| the nose rises | `nape_y` in `[Hidden]` is −0.75 of half the head's length; towards −1 is further back |
