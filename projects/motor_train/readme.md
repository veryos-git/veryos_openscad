# Motor train

A small locomotive, a shunter, that drives itself: enclosure for Bambu Lab's Rechargeable Power Kit (ZC003), the kit of `rechargable_motor_power_kit_turntable` (N20 gear motor, 500 mAh LiPo battery, board with USB-C socket and push switch). A printed worm on the motor turns a gear on the front axle. Eight printed parts, 12 pieces, and the kit, nothing else. **V1 is not printed: every fit below is from the model.**

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `motor_train_veryos_V1.scad` | the generator, standalone, no libraries. `part`: `print_layout` (default), `assembly`, `open`, `section`, one per part |
| `motor_train_veryos_V1.3mf` | all 12 pieces on one plate of 256 × 256, each its own object, made with `projects/scad_to_3mf_webapp` |
| `rendered_parts/` | every part under its name |
| `rails/` | track for it: a straight and a curve, see `rails/readme.md` |

## Parts

| Part | Pieces | What |
|---|---|---|
| frame | 1 | carries everything, loaded from above: tower with the screw's thread, block with the front axle's bore and the gear's well, motor's pocket (the turntable's) at the right, battery's slot at the left, board's seat (the turntable's) above the rear axle, low panel with two posts. Floor as large as the body |
| body | 1 | hood and cab, walls down to the frame's floor. Goes on from above, 2.5 behind its place, and is pushed forward: a bead in its back wall goes into a groove in the frame's panel. Openings for USB-C plug, switch and charging light in its back wall, stops under its roof over motor and battery, slots for the axles |
| screw | 1 | 5 mm, as `fdm_optimized_screws`, 10.8 long, through the chimney's foot into the tower: its head is the chimney's top |
| axle | 2 | Ø5 rod with a flat all along; turns in the frame's bores |
| wheel | 4 | Ø30 × 5, pushed onto the axle's ends, five holes and a blind spot with the logo on the inner face |
| gear | 1 | 14 teeth, on the front axle in the well, under the worm |
| worm | 1 | on the motor's D-shaft. The turntable's V6 worm, the same part (volumes equal): a printed one can be used |
| cap | 1 | on the switch's plunger, through the body's back wall; stands 5.4 proud |

![section](rendered_parts/section.png)

## Size and speed

| | |
|---|---|
| train | 90.8 long, 43.6 wide over the wheels (body 31.6), 47.1 high, frame 4.9 above the ground |
| wheelbase | 47 |
| speed | 500 rpm / 14 teeth = 35.7 rpm at the wheels, 56 mm/s by Bambu Lab's motor speed; the script echoes it |
| print | 47 g, 1 h 51 min for all pieces (ElegooSlicer 1.5.3.5, settings of the turntable's `v6_elegoo.3mf`: Centauri Carbon 2, PLA, 0.2 mm, 2 walls, 15 %); frame 17 g, body 19 g |

## Settings

| Setting | Default | Does |
|---|---|---|
| `wheel_d` | 30 | larger is faster; 27 to 46 |
| `teeth` | 14 | of the gear; fewer is faster, at least 13 |
| `ground_clearance` | 5 | frame above the ground, up to a layer less |
| `reverse` | off | a left-handed worm and its gear: for a train that runs backwards |
| `wheel_clearance` | 0.1 | the wheels' hold on the axle |
| `bearing_clearance` | 0.4 | the axles in the frame |
| `cap_travel` | 3 | the cap's head off the body |

## Print

| Part | Lies | Note |
|---|---|---|
| frame | standing | no bridge but the bores' tops |
| body | standing, rim on the bed | ceilings of hood and cab: bridges 9 wide; all else 45° |
| wheel | outer face on the bed | |
| axle | lying on its flat | |
| gear | lying | |
| worm | standing on its closed end | as the turntable's |
| screw | lying on its cut | as the turntable's |
| cap | face on the bed | as the turntable's |

- Sliced with the settings above, support on (tree(auto), 30°, critical regions only): no support at any part but the axles, where the slicer lays a rim beside them in layers 1 to 3 (1.8 m of line for both). Switch support off for them or pull the rim off.
- Graphite on the axles where they turn, as on the turntable's rail.

## Assembly

1. Push the worm onto the motor's shaft, flat on flat, until the shaft's tip stops in it.
2. Hold the gear in the well from below and push an axle through bore, gear and bore. Push the other axle through the rear bores.
3. Push the wheels on, logo inside, until the axle's end is flush with the wheel's face.
4. Press the motor into its pocket: flats upright, the side where the wires leave towards the train's right wall, the shaft down the slot, until the hook snaps over the gearbox. Turn a wheel a little until the worm sits in the gear.
5. Plug the motor into the board's socket beside the switch (CN-MOTO) and the battery into the one beside it (CN-BAT).
6. Put the board in tilted, back edge first: USB-C socket and switch to the back, the back edge under the wedge, then lower the front behind the two stops until the tab at the left snaps over its edge.
7. Stand the battery in its slot on a long edge, the wire at the back, on top.
8. Hold the body 2.5 behind its place and lower it straight down, slots over the axles, wires inside. Push it forward until its back wall lies on the panel.
9. Turn the screw in through the chimney's foot with a flat screwdriver until the body lies on the floor all round. Gently: the thread is printed.
10. Push the cap onto the plunger's tip through the back wall, logo upright.
11. Press the cap: the train runs. Charge through the USB-C socket at the back.

To open: pull the cap off, undo the screw, push the body 2.5 back, lift it.

## Fits

All untested. Diameter clearance unless said.

| Fit | Value |
|---|---|
| axle Ø5 in the frame's bores | 5.4 (`bearing_clearance` 0.4) |
| wheel on the axle, by friction | 5.1 (`wheel_clearance` 0.1), as the turntable's cap on its plunger |
| gear on the axle | 5.2 (`gear_clearance` 0.2) |
| worm on gear | centre distance 11.87, play 0.35 along the rim, 0.2 between gear tip and worm root; the motor's pad on a layer |
| motor in its pocket, hook, shaft in the worm, board in its seat, cap on the plunger, screw in its thread | the turntable's, printed there and working |
| battery standing in its slot, per side | 0.3; 9.4 wide for 8.8 |
| body around the frame, per side | 0.3 (`body_clearance`) |
| body's back wall off the panel | 0.3; bead 1.2 proud, the groove 0.3 higher |
| stop over the motor's can / over the battery's edge | 0.2 / 0.3 |
| hood's ceiling over the tower | 0.2: the screw pulls the body down on the floor |
| wheel off the body | 0.5, on a boss 0.5 high |

## Checked in the model

Parts intersected in the assembly with the nightly OpenSCAD (Manifold, lazy union).

| Check | Result |
|---|---|
| every part's volume, OpenSCAD 2021.01 against the nightly | equal to 2 ppm; one body each, 12 in the print layout |
| frame, body, kit, axles, wheels, gear, worm, cap, screw in their places | no overlap |
| worm against gear, every 45° of a worm's turn, also with `reverse` | free |
| gear 0.15 closer to the worm / 0.3 | free / bottoms |
| gear moved along the worm | free 0.17 each way |
| body coming down 2.5 behind its place, 0.5 to 40 above, over frame, kit and wheels | free |
| body pushed forward 1, 2, 2.5 | free |
| body lifted in its place 0.2 / 1 | free / held by the bead |
| motor lifted 0.2 / 0.4 | free / on its stop |
| battery lifted 0.3 / 0.7 | free / on its stop |
| board lifted 0.3 / 0.6, pulled back 0.2 / 0.5 | free / on wedge and tab, on the posts |
| cap pushed in 2.8 / 3.2 | free / head on the body |
| motor with worm lowered into the pocket | meets only the hook, which bends |
| gear into the well from below | free |
| places, body coming down, body lifted, motor lifted again at `wheel_d` 27 and 46, `teeth` 13 and 20, `ground_clearance` 3 and 8 | the same |

## Open points

| | |
|---|---|
| direction | set by the kit's plugs, unknown: `reverse` if the train runs backwards |
| speed | 500 rpm is Bambu Lab's number; unmeasured in the turntable too |
| grip | only the front axle drives, PLA wheels on the ground: untested. The battery and the motor stand between the axles |
| wheels' hold | friction on a printed axle: `wheel_clearance`; a drop of glue if nothing else helps |
| axles | printed PLA in printed PLA, 36 rpm |
| body's lock | bead and one screw: the screw's thread stands in a 10 × 9 tower |
| battery | 8.8 thick by the CAD model, the cell's name (902525) says 9.0: the slot takes both |
| my choices | a shunter's shape (every ceiling a slope or a short bridge, so nothing needs support), wheel Ø30, 14 teeth, clearance 5, body walls 1.6, the logo's places |

## If

| | |
|---|---|
| the train runs backwards | print worm and gear again with `reverse` on |
| a wheel is loose / does not go on | `wheel_clearance` 0 / 0.2 |
| the axles turn hard | graphite; `bearing_clearance` 0.5 |
| the gear skips | check that the hook is over the gearbox and the screw is in: the body's stop holds the motor down |
| the wheels spin on the spot | weight over the front axle; tyres are not part of V1 |
| the cap touches the body before the switch latches | `cap_travel` 4 |
