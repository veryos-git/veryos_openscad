# Motor train rails

Track for the motor train (`../motor_train_veryos_V1.scad`): a straight and a curve, two parts, eight curves and two straights are an oval. Two grooved rails on sleepers, open in between, 3.6 high. **V1 is not printed, and the train's V1 was still printing when it was drawn: every fit below is from the model.**

![all parts](rendered_parts/overview.png)

| File | What |
|---|---|
| `motor_train_rails_veryos_V1.scad` | the generator, standalone, no libraries. `part`: `print_layout` (default: half an oval), `assembly`, `straight`, `curve` |
| `motor_train_rails_veryos_V1.3mf` | an oval, 8 curves and 2 straights, on two plates of 256 × 256 (6 curves; 2 curves and 2 straights), made with `projects/scad_to_3mf_webapp` |
| `rendered_parts/` | every part under its name |
| `image.png`, `inspiration_brio/`, `inspiration_hex_tracks/` | the user's references: printed track in the manner of wooden railways, HexTracks Lite (MakerWorld 1135184) |

## Parts

| Part | Pieces for an oval | What |
|---|---|---|
| straight | 2 | 120 long |
| curve | 8 | an eighth of a circle, radius 130 at the middle line. Turned end for end it bends the other way: there is no left and no right curve |

- A rail is a groove with a floor. The train's wheels have no flanges: they run on the floor between the walls. The train stands on the track, so its weight holds the track down.
- Both ends of every piece are alike: a tie between the rails with a peg at the left and a socket at the right, seen from outside. Any end fits any end; pieces go together from above.
- Not for wooden railway track: the train's wheels are 38.6 apart, middle to middle, the grooves of HexTracks Lite 24.8 (its STL).

## Size

| | |
|---|---|
| track | 51.5 wide, 3.6 high; grooves 9.7 wide and 2.4 deep, their floor 1.2 above the table |
| oval of 8 curves and 2 straights | 431.5 × 311.5 outside, 1057 round the middle line: 19 s a lap at the train's nominal 56 mm/s |
| on the bed | curve 119.2 × 59.4, straight 137 × 51.5 with its pegs |
| print | curve 7.9 g, 16 min; straight 9.0 g, 17 min; half an oval (`print_layout`) 38 g, 1 h 12 min; the oval 81 g (ElegooSlicer 1.5.3.5, settings of the turntable's `v6_elegoo.3mf`: Centauri Carbon 2, PLA, 0.2 mm, 2 walls, 15 %) |

## Why the grooves are 9.7 wide for wheels of 5

The train's axles do not steer. In a curve it stands as a chord: the wheels lie askew in their grooves, 9° the outer and 12° the inner ones, and 16.3 of a wheel is below the walls' tops. That takes 3.6 more than the wheel's width; `wheel_play` 0.5 comes on top at each side. The straight has the same grooves, the train has 2.35 to each side there.

| To make the grooves narrower | |
|---|---|
| `curve_radius` 180 | 8.5, but the oval is 100 larger and a curve 157 long on the bed |
| `wall_height` 2 | 9.4 |

## Settings

| Setting | Default | Does |
|---|---|---|
| `curve_radius` | 130 | of the middle line, at least 100. At 130 two curves lie side by side on a 256 bed |
| `curve_angle` | 45 | of one curve |
| `straight_length` | 120 | 30 for a short piece |
| `wheel_d`, `wheel_width`, `wheel_gauge`, `wheelbase`, `ground_clearance` | 30, 5, 38.6, 47, 4.8 | the train's values; change them here when the train's change |
| `wheel_play` | 0.5 | between a wheel and each wall where the curve leaves least |
| `joint_clearance` | 0.2 | around a peg in its socket |
| `wall_height` | 2.4 | of the grooves' walls |

## Print

- As the pieces lie, no support (sliced with the settings above, support on: none).
- First two straights with `straight_length` 30, 7 g together: they show whether the joint fits before ten pieces are printed.
- The logo is in the underside of one tie of each piece, 0.4 deep.

## Fits

All untested.

| Fit | Value |
|---|---|
| wheel in its groove, per side | 0.55 in the curve, 2.35 in the straight |
| peg in its socket, per side | 0.2 (`joint_clearance`); head Ø7, neck 3.6, 2.4 high |
| rails of two pieces | 0.3 apart (`end_gap` 0.15 each); the walls' ends cut back 0.6 at 45° |
| walls' tops under the train's frame | 2.5 |

## Checked in the model

Parts intersected with the nightly OpenSCAD (Manifold, lazy union).

| Check | Result |
|---|---|
| both parts' volumes, OpenSCAD 2021.01 against the nightly, also at `straight_length` 30, `curve_radius` 180, `curve_angle` 30, `wall_height` 3 | equal to 1 ppm, one body each, no open edges |
| straight and curve, each at each, and at a curve turned end for end | no overlap |
| a joined piece moved 0.15 / 0.25 along and across the track | free / on the pegs |
| a joined piece lifted 1 and pulled 2 / lifted 2.5 | held / out |
| the train's stand-in in a curve, moved 0.5 / 0.6 to either side | free / on a wall |
| the train's place along straight into curve, curve into curve the other way, curve, straight, curve (a search over its shift and turn every 2 mm) | least room 0.5, in the curve; more at every joint and in the S-bend |
| the real train (frame, body, wheels of `motor_train_veryos_V1.scad`) on a straight | no overlap; wheels on the floor; free 2.3 to the side, on a wall at 2.4; frame 2.4 lower free, 2.5 on the walls |

## Open points

| | |
|---|---|
| the curve | fixed axles scrub sideways in it. Rough estimate (the same friction everywhere, half the weight on each axle): a straight takes a sixth of the front wheels' grip, the curve two thirds, at radius 200 still 0.56. Whether the train gets round is open until it runs |
| joint | 0.2 per side is a guess for a fit that drops in and holds; the two short straights test it |
| a wheel climbing a wall | the walls are upright and sharp-edged, the wheels' rims have a 0.4 chamfer: by the geometry the wheel's face meets the wall, not the chamfer; untested |
| ramp and bridge (`image.png`), switches, crossings | not drawn: a ramp needs to know how much the train can pull |
| my choices | two rails on sleepers instead of a solid board, radius 130, straight 120, walls 2.4, joint in a tie between the rails, both ends alike, logo underneath |

## If

| | |
|---|---|
| the pegs do not go in / the track falls apart when moved | `joint_clearance` 0.3 / 0.1 |
| the train sticks in the curve between the walls | `wheel_play` 1 |
| the wheels spin in the curve | weight over the front axle, tyres on the front wheels; a larger `curve_radius` helps little |
| the train wanders too much in the straight | `curve_radius` 180 or `wall_height` 2: narrower grooves |
