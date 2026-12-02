// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. Rails for the motor train (../motor_train_veryos_V1.scad). Two printed
// parts:
// - straight
// - curve: an eighth of a circle. Eight are a circle, with a straight between
//   each four an oval.
// A piece is two rails on sleepers. A rail is a groove with a floor: the
// train's wheels have no flanges, they run on the floor between the groove's
// walls, and the train's weight holds the track down.
// The train's axles do not steer. In a curve it stands as a chord, its wheels
// askew in their grooves, the inner ones most. The grooves are as wide as
// that takes at the height of the walls' tops, with wheel_play at each side,
// in the straight too: a smaller curve_radius or higher walls make them
// wider. The script echoes the width.
// Both ends of every piece are alike: a tie between the rails with a peg at
// the left and a socket at the right, seen from outside. Any end fits any
// end, pieces go together from above. A curve turned end for end bends the
// other way, so there is no left and no right curve.
//
// Print the pieces as they lie, nothing needs support. The VeryOS logo is
// engraved in the underside of one tie of each piece.
// Origin of a piece: the middle of its end 0, on the bed; it runs along +x,
// the curve bends to +y.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "print_layout"; // [print_layout:Half an oval on the bed: four curves and a straight,assembly:An oval with a stand-in for the train in a curve,straight:Straight,curve:Curve]

/* [Track] */
// Of the curve's middle line. 130: two curves fit side by side on a 256 bed.
curve_radius = 130;
// Of one curve. 45: eight are a circle.
curve_angle = 45;
straight_length = 120;

/* [Train] */
// The five values of motor_train_veryos_V1.scad the rails are made for.
wheel_d = 30;
wheel_width = 5;
// Between the middles of the left and the right wheels: the axle's length less a wheel's width.
wheel_gauge = 38.6;
// Between the axles.
wheelbase = 47;
// Between the ground and the frame's underside.
ground_clearance = 4.8;

/* [Fits] */
// Between a wheel and each wall of its groove where the curve leaves least.
wheel_play = 0.5;
// Around a peg in its socket.
joint_clearance = 0.2;
// Each end of a rail stops this far before the joint: two pieces' rails stand twice this apart.
end_gap = 0.15;

/* [Rail] */
// Under the wheels.
floor_thickness = 1.2;
// Of a groove's walls.
wall = 1.6;
// Of the walls above the groove's floor.
wall_height = 2.4;
sleeper_width = 5;
// Between two sleepers, about.
sleeper_pitch = 30;

/* [Joint] */
// Of the ties and their pegs, from the bed.
joint_height = 2.4;
// Of the tie at each end, along the track.
tie_length = 11;
// Of a peg's head.
peg_d = 7;
neck_width = 3.6;
// From the piece's end to the middle of the peg's head.
peg_x = 5;
// From the middle line to the peg, and to the socket at the other side.
peg_y = 6.5;

/* [Logo] */
logo_width = 9;
logo_depth = 0.6;

/* [Hidden] */
$fn = 64;
layout_gap = 3;
// One print: an oval.
pieces = [["curve", 8], ["straight", 2]];

rail_height = floor_thickness + wall_height;
// What of a wheel lies below the walls' tops: a chord of its circle.
chord = 2 * sqrt(wall_height * (wheel_d - wall_height));
// The train in the curve, its axles' middles on the middle line: the radius
// its own middle lies on.
train_r = sqrt(curve_radius * curve_radius - wheelbase * wheelbase / 4);
// How far the wheel at one side (-1 inner, 1 outer) then reaches from the
// middle of its groove towards the curve's centre and away from it: the
// corners of chord × wheel_width.
function reach_in(side) = curve_radius + side * wheel_gauge / 2
    - norm([(wheelbase - chord) / 2, train_r + side * wheel_gauge / 2 - wheel_width / 2]);
function reach_out(side) = norm([(wheelbase + chord) / 2, train_r + side * wheel_gauge / 2 + wheel_width / 2])
    - curve_radius - side * wheel_gauge / 2;
swing_in = max(reach_in(-1), reach_in(1));
swing_out = max(reach_out(-1), reach_out(1));
// The train moves towards the curve's centre or away from it until both
// reaches fit: the grooves are as wide as the two together.
groove = ceil((swing_in + swing_out + 2 * wheel_play) * 10 - 0.001) / 10;
// From the middle line.
rail_in = wheel_gauge / 2 - groove / 2 - wall;
rail_out = wheel_gauge / 2 + groove / 2 + wall;
track_width = 2 * rail_out;
// The ties end in the middle of the inner walls.
tie_half = rail_in + wall / 2;
// The walls' ends are cut back 45 degrees: no edge for a wheel at a joint.
lead = 0.6;
// The logo's middle, between the socket and the rail at the peg's side.
logo_y = (tie_half - peg_y + peg_d / 2 + joint_clearance) / 2;
// A curve lying with its ends level: its size on the bed.
curve_size = [2 * (curve_radius + rail_out) * sin(curve_angle / 2),
              curve_radius + rail_out - (curve_radius - rail_out) * cos(curve_angle / 2)];

// The logo at the size of veryos_logo.svg, as in veryos_logo_cube: a ring and
// the two arms of a V, all logo_stroke wide. The arms stand logo_angle off
// vertical, their outer edges tangent to the ring, their inner edges tangent
// to its hole.
logo_r = 15.6264133379; // outer radius of the ring
logo_stroke = 5;
logo_angle = 22.5;
// Half the flat bottom edge, which is tangent to the ring's bottom.
logo_b = logo_r * (1 - sin(logo_angle)) / cos(logo_angle);
// Outer edge of an arm. The middle of its square end is level with the
// middle of the ring's stroke at the top.
logo_arm = (2 * logo_r - logo_stroke / 2 * (1 + sin(logo_angle))) / cos(logo_angle);
logo_w = 2 * (logo_b + logo_arm * sin(logo_angle));
// The S in the ring: two half rings around half discs, all strokes
// logo_stroke wide.
ring_in = logo_r - logo_stroke;
s_small = (2 * ring_in - logo_stroke) / 4;
s_big = s_small + logo_stroke;
// Height of a logo of the given width.
function logo_h(width) = width * 2 * logo_r / logo_w;

assert(curve_radius > wheelbase && curve_radius > rail_out + 10, "curve_radius is too small.");
assert(wall_height + 1 <= ground_clearance && joint_height <= rail_height,
       "wall_height or joint_height is too large: the train's frame touches the track.");
assert(peg_y + peg_d / 2 + joint_clearance + 2 <= rail_in && peg_y - peg_d / 2 - joint_clearance >= 1.5
       && tie_length >= peg_x + peg_d / 2 + joint_clearance + 2,
       "Peg and socket do not fit in the tie between the rails.");
assert(logo_width + 2 <= tie_half + peg_y - peg_d / 2 - joint_clearance && logo_h(logo_width) + 2 <= tie_length,
       "The logo does not fit beside the socket; lower logo_width.");

echo(str("grooves ", groove, " wide for wheels of ", wheel_width, ": ", (groove - swing_in - swing_out) / 2,
         " play at each side in the curve, ", (groove - wheel_width) / 2, " in the straight; track ", track_width,
         " wide, ", rail_height, " high; a curve lies on ", curve_size[0], " x ", curve_size[1], "; an oval of ",
         360 / curve_angle, " curves and 2 straights: ", 2 * curve_radius + track_width + straight_length, " x ",
         2 * curve_radius + track_width));
echo(pieces = pieces);

if (part == "print_layout") print_layout();
else if (part == "assembly") assembly();
else if (part == "straight") piece("straight");
else if (part == "curve") curve_lying();

// An oval, every other piece in another colour, and the train's stand-in in
// the first curve where it has the most room at both sides.
module assembly() {
    half = concat(["straight"], [for (i = [1 : round(180 / curve_angle)]) "curve"]);
    chain(concat(half, half));
    translate([straight_length, 0, floor_thickness]) at("curve", 0.5)
        translate([0, curve_radius - train_r + (swing_out - swing_in) / 2, 0]) train();
}

// The pieces of the list one after the other, each at the end of the last.
module chain(kinds, i = 0)
    if (i < len(kinds)) {
        color(i % 2 ? "gold" : "orange") piece(kinds[i]);
        at(kinds[i], 1) chain(kinds, i + 1);
    }

// A stand-in for the train, only for the assembly: wheels, axles and a block
// as large as its body. On the grooves' floor, its middle on the origin,
// heading +x.
module train() {
    for (x = [-1, 1] * wheelbase / 2) translate([x, 0, wheel_d / 2]) rotate([90, 0, 0]) {
        color("gray") cylinder(d = 5, h = wheel_gauge, center = true);
        for (side = [-1, 1]) color("tomato") translate([0, 0, side * wheel_gauge / 2])
            cylinder(d = wheel_d, h = wheel_width, center = true);
    }
    color("deepskyblue") translate([-45.6, -15.8, ground_clearance]) {
        cube([90.8, 31.6, 36]);
        cube([33, 31.6, 42]);
    }
}

// Half an oval as it prints: four curves in each other and a straight beside
// them. Twice is the oval.
module print_layout() {
    step = (track_width + layout_gap) / cos(curve_angle / 2);
    for (i = [0 : 3]) translate([0, i * step, 0]) curve_lying();
    translate([curve_size[0] / 2 + layout_gap + track_width / 2, peg_x + peg_d / 2 - track_width / 2, 0])
        rotate(90) piece("straight");
}

// The curve with its ends level, its middle on x = 0: the smallest box.
module curve_lying()
    translate([0, curve_radius, 0]) rotate(-curve_angle / 2) translate([0, -curve_radius, 0]) piece("curve");

// A piece: the rails, the sleepers under them and the ties, all cut to the
// piece's length in one cut, and the pegs; less the grooves, the sockets,
// and the logo in the underside of the tie at end 0.
module piece(kind) {
    difference() {
        union() {
            intersection() {
                union() {
                    linear_extrude(rail_height) rails_2d(kind, groove / 2 + wall, 1);
                    linear_extrude(floor_thickness) sleepers_2d(kind);
                    linear_extrude(joint_height) ties_2d(kind);
                }
                translate([0, 0, -1]) linear_extrude(rail_height + 2) band(kind, -rail_out - 1, rail_out + 1, -end_gap);
            }
            linear_extrude(joint_height) pegs_2d(kind);
        }
        translate([0, 0, floor_thickness]) linear_extrude(rail_height) grooves_2d(kind);
        for (end = [0, 1]) at_end(kind, end) translate([0, 0, -1]) linear_extrude(joint_height + 2) socket_2d();
        at_end(kind, 0) translate([-end_gap - tie_length / 2, logo_y, 0])
            rotate([0, 180, 0]) translate([0, 0, 0.2]) rotate(90) logo_cut(logo_width);
    }
}

// Moves children to the point s along a piece's middle line, 0 at end 0 and
// 1 at end 1; x stays along the track.
module at(kind, s) {
    if (kind == "straight") translate([s * straight_length, 0, 0]) children();
    else translate([0, curve_radius, 0]) rotate(s * curve_angle) translate([0, -curve_radius, 0]) children();
}

// Moves children to an end of a piece: x points out of the piece, the joint
// lies on x = 0.
module at_end(kind, end) at(kind, end) rotate(end == 0 ? 180 : 0) children();

function piece_length(kind) = kind == "straight" ? straight_length : curve_radius * curve_angle * PI / 180;

// n + 1 points of the circle r around the origin from the angle a0 to a1,
// 0 at the bottom, counterclockwise.
function arc(r, a0, a1, n) = [for (i = [0 : n]) let(a = a0 + i / n * (a1 - a0)) r * [sin(a), -cos(a)]];

// The strip between y0 and y1 beside a piece's middle line, grow longer at
// each end, shorter if negative.
module band(kind, y0, y1, grow = 0) {
    if (kind == "straight") translate([-grow, y0]) square([straight_length + 2 * grow, y1 - y0]);
    else {
        a = grow / curve_radius * 180 / PI;
        n = ceil(curve_angle);
        translate([0, curve_radius]) polygon(concat(arc(curve_radius - y0, -a, curve_angle + a, n),
                                                    arc(curve_radius - y1, curve_angle + a, -a, n)));
    }
}

// A strip around the middle of each rail, half wide to each side.
module rails_2d(kind, half, grow)
    union() {
        for (side = [-1, 1]) band(kind, side * wheel_gauge / 2 - half, side * wheel_gauge / 2 + half, grow);
    }

// The grooves, longer than the piece, widening by lead towards each end.
module grooves_2d(kind)
    union() {
        rails_2d(kind, groove / 2, 1);
        for (end = [0, 1], side = [-1, 1]) at_end(kind, end) translate([-end_gap, side * wheel_gauge / 2])
            polygon([[1, groove / 2 + lead + 1], [-lead - 0.3, groove / 2 - 0.3],
                     [-lead - 0.3, 0.3 - groove / 2], [1, -groove / 2 - lead - 1]]);
    }

// Sleepers between the ends, sleeper_pitch apart or a little less or more.
module sleepers_2d(kind) {
    n = round(piece_length(kind) / sleeper_pitch);
    union() {
        for (i = [1 : 1 : n - 1]) at(kind, i / n) square([sleeper_width, 2 * tie_half], center = true);
    }
}

// The tie between the rails at each end, longer than the piece.
module ties_2d(kind)
    intersection() {
        band(kind, -tie_half, tie_half, 1);
        union() {
            for (end = [0, 1]) at_end(kind, end)
                translate([-end_gap - tie_length, -tie_half - 1]) square([tie_length + 1, 2 * tie_half + 2]);
        }
    }

module pegs_2d(kind)
    union() {
        for (end = [0, 1]) at_end(kind, end) peg_2d();
    }

// A peg in an end's frame: a neck out of the tie and a round head.
module peg_2d()
    translate([0, peg_y]) union() {
        translate([-end_gap - 1, -neck_width / 2]) square([peg_x + end_gap + 1, neck_width]);
        translate([peg_x, 0]) circle(d = peg_d);
    }

// The socket in an end's frame: the peg of the piece that comes to lie
// there, and joint_clearance around it.
module socket_2d() offset(delta = joint_clearance) rotate(180) peg_2d();

// The logo, width wide and centred on the origin, to cut logo_depth deep
// into a face on z = 0 from above. It reads from +z with its top at +y.
module logo_cut(width)
    translate([0, 0, -logo_depth]) linear_extrude(logo_depth + 1)
        scale(width / logo_w) translate([0, -logo_r]) logo();

// The VeryOS logo at the size of veryos_logo.svg, bottom edge on y = 0,
// centred on x = 0, as in veryos_logo_cube.
module logo() {
    difference() {
        union() {
            translate([0, logo_r]) circle(r = logo_r);
            for (m = [0, 1]) mirror([m, 0])
                translate([logo_b, 0]) rotate(-logo_angle)
                    translate([-logo_stroke, 0]) square([logo_stroke, logo_arm]);
            // between the arms, below the ring's middle
            polygon([[-logo_b, 0], [logo_b, 0],
                     [logo_b + logo_r * tan(logo_angle), logo_r],
                     [-logo_b - logo_r * tan(logo_angle), logo_r]]);
        }
        translate([0, logo_r]) for (a = [0, 180]) rotate(a) s_hole();
    }
}

// One of the two holes the S leaves in the ring: the right half of the ring's
// hole above the lower half ring, and the upper half disc.
module s_hole() {
    difference() {
        intersection() {
            circle(r = ring_in);
            translate([0, -ring_in]) square(2 * ring_in);
        }
        translate([0, -(ring_in - s_small)]) circle(r = s_big);
    }
    translate([0, ring_in - s_small]) circle(r = s_small);
}
