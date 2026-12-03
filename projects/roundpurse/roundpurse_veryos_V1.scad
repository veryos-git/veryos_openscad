// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. Round purse with a sliding lid, rebuilt from the Onshape document
// "purse" (exports/purse_project_v2). Two printed parts:
// - box: a round box on a flat foot. A slot runs through the middle of its
//   rim. At the top the rim is cut open; there only a lip at each face is
//   left of the rim's inner half, and the lid's edges lie on these lips. A
//   lug at each side takes the carabiner of a shoulder chain.
// - lid: a strip as round as the slot, with a knob at its front end. It is
//   pushed into the slot through the opening, its tail first, and slides
//   around the box. Closed, the bead along its front edge sits in a notch
//   under the rim's edge; open, its tail stands at the slot's end.
//
// The box is printed standing on its foot, the lid on one edge. The VeryOS
// logo is engraved under the foot and in the lid's inside.
// Angles: seen from the front, from the right, counterclockwise.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "print"; // [print:Box and lid as they are printed,assembly:Purse with the lid closed,open:Purse with the lid open as far as it goes,box:Box as it is printed: standing on its foot,lid:Lid as it is printed: on one edge]

/* [Box] */
// Of the round body.
diameter = 120;
// From face to face.
depth = 40;
// Of the two faces and of the rim.
wall = 5;
// Of the flat the box stands on.
foot_width = 84.2;

/* [Opening and slot] */
// Where the opening begins: the lid snaps shut here.
opening_start = 41.9;
// Where the slot in the rim begins.
slot_start = 0;
// Where the slot ends: the open lid's tail stops here.
slot_end = 224.7;
// Of the lips at both faces that carry the lid's edges across the opening.
lip_width = 3;

/* [Lid] */
// Of the lid's strip, Onshape's #ang. The opening follows it.
lid_angle = 120;
// How far the closed lid's tail stays under the rim behind the opening.
lid_cover = 22.4;
lid_thickness = 1.2;
// Around the lid in its slot and beside its two edges, Onshape's #stol.
clearance = 0.2;
knob_d = 10;
// From the box's outline to the knob's middle.
knob_height = 5;
// Of the bead along the lid's front edge.
bead_r = 1;

/* [Snap] */
// Of the notch for the bead. Smaller than the bead: it is squeezed in.
notch_r = 0.9;
// From the rim's edge at opening_start to the notch's middle.
notch_inset = 0.55;
// Of the rounded edge the bead rides over, and of the edge the lid's tail slides under.
snap_round = 0.3;

/* [Chain lugs] */
// Where the right lug sits on the rim, the left one mirrors it. 15 to 30.
lug_angle = 26;
// For a carabiner 5 thick.
lug_hole = 6.5;
// Around the hole.
lug_wall = 3.5;
// Between the rim and the hole.
lug_gap = 2;
// From front to back.
lug_thickness = 8;
// Of the rounding between a lug and the rim.
lug_neck_r = 1.5;
// Of the hole's rounded edges.
lug_hole_round = 0.8;

/* [Logo] */
// Under the foot.
logo_width = 20;
// In the lid's inside.
lid_logo_width = 14;
// 0: no logos.
logo_depth = 0.4;

/* [Hidden] */
$fa = 2;
$fs = 0.2;
layout_gap = 5;
// One print.
pieces = [["box", 1], ["lid", 1]];
// Arcs around the box's middle have their corners on multiples of this, so
// that two arcs of one radius lie on each other.
arc_step = 1;

r = diameter / 2;
cavity_r = r - wall;
// Between the faces.
room = depth - 2 * wall;
// The middle of the slot and of the lid's strip.
track_r = r - wall / 2;
slot_half = lid_thickness / 2 + clearance;
lid_in = track_r - lid_thickness / 2;
lid_out = track_r + lid_thickness / 2;
// Outside of the lips and of the rim's inner half.
lip_r = track_r - slot_half;
lid_width = room - 2 * clearance;

// The lid's own angles count from the knob's flat back. The bead's middle
// lies this much before it, knob_d + bead_r along the knob's foot.
bead_cr = lid_in + bead_r;
bead_a = asin((knob_d + bead_r) / bead_cr);
// The notch touches the lid's inside as the bead does.
notch_cr = lid_in + notch_r;
notch_a = opening_start - asin(notch_inset / notch_cr);
// The knob's back with the lid closed, the bead in the notch, and open.
lid_closed = notch_a + bead_a;
lid_open = slot_end - lid_angle;
opening_end = lid_closed + lid_angle - lid_cover;
// What of the opening the open lid leaves free, in front of its bead.
window = (lid_open - bead_a - opening_start) * PI / 180 * lid_out - bead_r;

// The hollow between knob and bead is a round that lies against the knob, the
// strip's outside and the bead. In the lid's own frame, the knob's back on
// the x axis and the bead below it: its middle is valley_p + valley_r *
// valley_q for the first two, and valley_r what makes it true for the third.
knob_c = [r + knob_height, -knob_d / 2];
bead_c = bead_cr * [cos(bead_a), -sin(bead_a)];
k_knob = (knob_c * knob_c + lid_out * lid_out - knob_d * knob_d / 4) / 2;
k_bead = (bead_c * bead_c + lid_out * lid_out - bead_r * bead_r) / 2;
m_knob = lid_out - knob_d / 2;
m_bead = lid_out - bead_r;
valley_det = knob_c[0] * bead_c[1] - knob_c[1] * bead_c[0];
valley_p = [k_knob * bead_c[1] - k_bead * knob_c[1], knob_c[0] * k_bead - bead_c[0] * k_knob] / valley_det;
valley_q = [m_knob * bead_c[1] - m_bead * knob_c[1], knob_c[0] * m_bead - bead_c[0] * m_knob] / valley_det;
valley_a = valley_q * valley_q - 1;
valley_b = valley_p * valley_q - lid_out;
valley_r = (-valley_b - sqrt(valley_b * valley_b - valley_a * (valley_p * valley_p - lid_out * lid_out))) / valley_a;
valley_c = valley_p + valley_r * valley_q;

lug_r = lug_hole / 2 + lug_wall;
// The lug's hole from the box's middle.
lug_cr = r + lug_gap + lug_hole / 2;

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

assert(wall >= 2 * slot_half + 2, "wall is too thin for the slot: less than 1 would be left at each side of it.");
assert(slot_start <= opening_start && lid_closed + lid_angle <= slot_end,
       "The slot is too short for the closed lid: lower lid_angle or raise slot_end.");
assert(lid_open >= lid_closed && lid_open <= opening_end,
       "The lid's knob does not stay in the opening: check lid_angle, lid_cover and slot_end.");
assert(lug_angle >= 0 && lug_angle <= 30 && lug_gap >= lug_neck_r,
       "The lugs reach the opening or their necks reach the holes.");

echo(str("purse ", 2 * (lug_cr * cos(lug_angle) + lug_r), " x ", depth, " x ", diameter, " with lugs; opening ",
         opening_start, " to ", opening_end, " degrees, ", (opening_end - opening_start) * PI / 180 * lid_out,
         " long and ", room, " wide; open lid: knob's back at ", lid_open, " degrees, ", window,
         " of the opening free; lid ", lid_width, " wide, ", clearance,
         " play at each edge and at each side in the slot"));
echo(pieces = pieces);

if (part == "print") print_layout();
else if (part == "assembly") purse(lid_closed);
else if (part == "open") purse(lid_open);
else if (part == "box") box();
else if (part == "lid") lid_lying();

// Both parts on the bed: the lid behind the box.
module print_layout() {
    box();
    translate([0, depth / 2 + layout_gap + bead_r + lid_thickness - lid_in * cos((lid_angle + bead_a) / 2), 0])
        lid_lying();
}

// The purse standing on its foot, the knob's back at the angle lid_at.
module purse(lid_at) {
    color("steelblue") box();
    color("silver") stand() rotate(lid_at) translate([0, 0, wall + clearance]) lid();
}

// From the front view, lying with its back face on z = 0, to standing on the
// foot with the front face towards -y.
module stand() translate([0, depth / 2, r]) rotate([90, 0, 0]) children();

// ---------- box ----------

// The box as it is printed, with the logo under its foot.
module box()
    difference() {
        stand() box_front();
        if (logo_depth > 0) rotate([0, 180, 0]) logo_cut(logo_width);
    }

// The box in the front view, its back face on z = 0. The lugs come after
// the opening is cut, as in Onshape: the left one reaches a little into it.
module box_front()
    difference() {
        union() {
            difference() {
                linear_extrude(depth) body_2d();
                translate([0, 0, wall]) linear_extrude(room) room_2d();
                translate([0, 0, wall + lip_width]) linear_extrude(room - 2 * lip_width) mouth_2d();
            }
            for (side = [0, 1]) mirror([side, 0, 0]) translate([0, 0, depth / 2]) lug(side);
        }
        union() {
            for (side = [0, 1]) mirror([side, 0, 0]) rotate(lug_angle) translate([lug_cr, 0, depth / 2]) lug_hole();
        }
    }

// The outline: a circle with a flat foot, the foot's flanks tangent to it.
module body_2d()
    hull() {
        disc(r);
        translate([-foot_width / 2, -r]) square([foot_width, 1]);
    }

// What is cut out from face to face: the round inside, the slot, the notch,
// and the opening as far as it lies outside the lips. Its inner corners are
// rounded by snap_round: the two edges of the rim's outer half.
module room_2d()
    offset(r = -snap_round) offset(r = snap_round) union() {
        disc(cavity_r);
        slot_2d();
        difference() {
            opening_2d();
            disc(lip_r);
        }
        rotate(notch_a) translate([notch_cr, 0]) circle(r = notch_r);
    }

// The opening between the lips: the rim's inner half there.
module mouth_2d()
    intersection() {
        opening_2d();
        disc(lip_r + 1);
    }

module opening_2d() polygon(concat([[0, 0]], arc(r + 10, opening_start, opening_end)));

module slot_2d()
    union() {
        band(track_r - slot_half, track_r + slot_half, slot_start, slot_end);
        for (a = [slot_start, slot_end]) rotate(a) translate([track_r, 0]) circle(r = slot_half);
    }

// A lug around z = 0, the right one; side 1: the one that is mirrored to the
// left. Its outline, lug_thickness thick, with a round of lug_neck_r down to
// the rim on both faces. Where the opening is there is no rim: no rounds.
// The rounds' facets are turned half a step against the rim's.
module lug(side)
    difference() {
        intersection() {
            linear_extrude(lug_thickness + 2 * lug_neck_r + 1, center = true) union() {
                lug_2d();
                difference() {
                    lug_rounds_2d();
                    mirror([side, 0]) room_2d();
                }
            }
            rotate(arc_step / 2) rotate_extrude() lug_section();
        }
        union() {
            for (face = [0, 1]) mirror([0, 0, face]) translate([0, 0, lug_thickness / 2])
                linear_extrude(lug_neck_r + 1) mirror([side, 0]) room_2d();
        }
    }

// The right lug in the front view, from 1 inside the box's outline: an eye
// around the hole, its upper side straight towards the box, its underside
// rising at 45 degrees whatever lug_angle is: it prints without support.
module lug_2d() {
    back = lug_gap + lug_hole / 2 + lug_r + 3;
    centre = lug_cr * [cos(lug_angle), sin(lug_angle)];
    upper = centre + lug_r * [-sin(lug_angle), cos(lug_angle)];
    lower = centre + lug_r * [cos(45), -sin(45)];
    difference() {
        union() {
            translate(centre) circle(r = lug_r);
            polygon([upper, upper - back * [cos(lug_angle), sin(lug_angle)],
                     lower - back * [cos(45), sin(45)], lower]);
        }
        disc(r - 1);
    }
}

// The rounds between the lug's two sides and the box's outline.
module lug_rounds_2d()
    union() {
        lug_round_2d(lug_angle + 90, lug_r, -1);
        lug_round_2d(-45, lug_cr * cos(lug_angle + 45) + lug_r, 1);
    }

// The round between the box's outline and a straight side: the line that
// lies d from the box's middle towards the angle `to`. turn: the round's
// middle is turned this way from `to`. The piece reaches 0.3 into the box
// and into the lug.
module lug_round_2d(to, d, turn) {
    middle_a = to + turn * acos((d + lug_neck_r) / (r + lug_neck_r));
    corner_a = to + turn * acos(d / r);
    middle = (r + lug_neck_r) * [cos(middle_a), sin(middle_a)];
    difference() {
        polygon([middle, (r - 0.3) * [cos(middle_a), sin(middle_a)], (r - 0.3) * [cos(corner_a), sin(corner_a)],
                 middle - (lug_neck_r + 0.3) * [cos(to), sin(to)]]);
        translate(middle) circle(r = lug_neck_r);
    }
}

// A lug's thickness against the distance from the box's middle. The rounds
// begin 0.02 inside the rim: a round that only touches the rim's facets
// leaves triangles without area there.
module lug_section()
    union() {
        translate([r - 2, -lug_thickness / 2]) square([lug_cr + lug_r - r + 3, lug_thickness]);
        for (face = [0, 1]) mirror([0, face]) difference() {
            translate([r - 2, 0]) square([lug_neck_r + 2, lug_thickness / 2 + lug_neck_r]);
            translate([r + lug_neck_r - 0.02, lug_thickness / 2 + lug_neck_r]) circle(r = lug_neck_r);
        }
    }

// A lug's hole with its two edges rounded, around the origin.
module lug_hole()
    union() {
        cylinder(d = lug_hole, h = 2 * lug_thickness, center = true);
        rotate_extrude() union() {
            for (face = [0, 1]) mirror([0, face])
                translate([lug_hole / 2 - 0.5, lug_thickness / 2 - lug_hole_round]) difference() {
                    square([lug_hole_round + 0.5, lug_hole_round + 1]);
                    translate([lug_hole_round + 0.5, 0]) circle(r = lug_hole_round);
                }
        }
    }

// ---------- lid ----------

// The lid as it is printed, both ends level: the smallest box on the bed.
module lid_lying() rotate(90 - (lid_angle - bead_a) / 2) lid();

// The lid standing on one edge, the knob's back on the x axis. Its first and
// last `clearance` are smaller by half of it all around: Onshape's chamfer
// as a layer of 0.2 prints it, so that the first layer's squeeze does not
// fill the slot.
module lid()
    difference() {
        union() {
            translate([0, 0, clearance]) linear_extrude(lid_width - 2 * clearance) lid_2d();
            for (z = [0, lid_width - clearance - 0.01])
                translate([0, 0, z]) linear_extrude(clearance + 0.01) offset(delta = -clearance / 2) lid_2d();
        }
        // The logo in the strip's middle, between two corners of its arc: on
        // a corner the logo's points leave triangles without area.
        if (logo_depth > 0) rotate((floor(lid_angle / 2 / arc_step) + 0.5) * arc_step) intersection() {
            // Read from inside the purse, its top towards the knob.
            translate([lid_in, 0, lid_width / 2]) rotate([0, 90, 180])
                linear_extrude(4, center = true) logo_sized(lid_logo_width);
            // The same depth all over the round face, corner over corner.
            rotate(arc_step / 2) linear_extrude(lid_width) band(lid_in - 2, lid_in + logo_depth, -20, 20);
        }
    }

// The lid's outline: the strip from the bead to its tail's round end, the
// knob as a round bar with its back flat down to the strip, and what the
// hollow's round leaves between knob, strip and bead.
module lid_2d()
    union() {
        band(lid_in, lid_out, -bead_a, lid_angle);
        rotate(lid_angle) translate([track_r, 0]) circle(d = lid_thickness);
        translate(bead_c) circle(r = bead_r);
        translate(knob_c) circle(d = knob_d);
        translate([track_r, -knob_d / 2]) square([r + knob_height - track_r, knob_d / 2]);
        difference() {
            polygon([knob_c, valley_c, bead_c, knob_c * track_r / norm(knob_c)]);
            translate(valley_c) circle(r = valley_r);
        }
    }

// ---------- arcs ----------

// Points of the circle around the origin from the angle a0 up to a1: both
// ends and every multiple of arc_step between them.
function arc(radius, a0, a1) = concat(
    [radius * [cos(a0), sin(a0)]],
    [for (a = [ceil(a0 / arc_step + 0.001) * arc_step : arc_step : a1 - 0.001]) radius * [cos(a), sin(a)]],
    [radius * [cos(a1), sin(a1)]]);

function reversed(list) = [for (i = [len(list) - 1 : -1 : 0]) list[i]];

// The band between two radii from the angle a0 up to a1.
module band(r0, r1, a0, a1) polygon(concat(arc(r1, a0, a1), reversed(arc(r0, a0, a1))));

module disc(radius) polygon([for (a = [0 : arc_step : 360 - arc_step / 2]) radius * [cos(a), sin(a)]]);

// ---------- logo ----------

// The logo, width wide and centred on the origin, to cut logo_depth deep
// into a face on z = 0 from above. It reads from +z with its top at +y.
module logo_cut(width) translate([0, 0, -logo_depth]) linear_extrude(logo_depth + 1) logo_sized(width);

module logo_sized(width) scale(width / logo_w) translate([0, -logo_r]) logo();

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
