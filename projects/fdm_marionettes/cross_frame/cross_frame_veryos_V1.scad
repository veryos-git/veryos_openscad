// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. The cross frame, or x-frame, of a marionette: the part the puppeteer
// holds, from which the puppet hangs on its threads. Two crosses lie on each
// other with the threads between them, and one screw through their middle
// presses them together. Undo the screw a turn and a thread can be pulled to
// another length or moved along its bar: no knots, no holes to thread.
// Three printed parts, named as in readme_hgc.md:
// - bot_frame: the lower cross, with the thread for the screw in its middle.
// - top_frame: the upper cross, the one in the hand, with the hole for the
//   screw. The screw's head lies on it.
// - frame_screw: 8 mm, as fdm_optimized_screws, with a hex head to turn by
//   hand. It prints lying, with its underside cut off.
//
// The faces that meet carry teeth: ridges along each bar with 45 degree
// flanks, the ridges of one frame in the valleys of the other. A thread laid
// across a bar is bent over every ridge and pinched on every flank. The
// ridges run along the bars, not across them: a thread lying in a valley,
// beside the ridges, would be held by friction alone, as between flat faces.
// Because the long bar's ridges run across the cross bar's, the frames lie
// on each other in one position only and cannot turn. Around the screw both
// frames are flat, a layer below the valleys, and never touch. Along a bar's
// sides the top frame has no ridge: there a groove stays open between the
// frames, out of which the thread hangs.
// A hole through the end of the short arm, through both frames, hangs the
// marionette on a hook.
//
// Print both frames with the outer face on the bed and the teeth up, the
// screw lying. Nothing needs support. The VeryOS logo is engraved in the
// bottom frame's underside and in the end face of the top frame's long arm,
// where it stands upright in the hand; the screw has no room for it but the
// top of its head, the cross's show face.
// Origin: the screw's axis, on the bed. +x is the long arm.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "print_layout"; // [print_layout:All parts on the bed,assembly:Assembly with four threads,top_frame:Top frame as it prints: teeth up,bot_frame:Bottom frame as it prints: teeth up,frame_screw:Frame screw lying as it prints]

/* [Cross] */
// Of both bars.
bar_width = 18;
// Of each frame, from its outer face to the crests of its teeth.
frame_thickness = 9;
// The arms, from the screw's axis to their ends: of the long bar, and of the
// cross bar to each side.
long_arm = 72;
short_arm = 36;
side_arm = 40;
// The hole to hang the marionette on a hook, in the short arm. 0: none.
hang_hole_d = 5;

/* [Teeth] */
// Ridges across a bar on the bottom frame; the top frame has one less, in
// the valleys between. Fewer are deeper: for a thicker thread.
teeth = 6;
// Width of the ridges' crests and of the valleys' floors.
tooth_flat = 0.5;
// The thickest thread to trap. It lifts the frames 1.41 x its thickness
// apart; the script checks that the teeth still reach into each other.
thread_d = 0.3;

/* [Screw] */
// 8 turns well by hand. 5 is the smallest that has worked in
// fdm_optimized_screws.
screw_d = 8;
// Across the flats of its hex head.
screw_head_width = 16;
screw_head_height = 6;
// The screw's tip stands this far out of the bottom frame when tight: the
// frames open this far with the whole thread still engaged.
screw_reach = 3;

/* [Fits] */
// Radial gap between the screw and the thread in the bottom frame, all of
// it in the thread, as the nuts of fdm_optimized_screws.
thread_clearance = 0.25;
// Diameter clearance of the screw in the top frame's hole.
hole_clearance = 0.6;

/* [Logo] */
// In the bottom frame's underside, along the long arm.
bot_logo_width = 16;
// In the end face of the top frame's long arm.
top_logo_width = 7;
logo_depth = 0.6;

/* [Quality] */
$fn = 72;

/* [Hidden] */
eps = 0.01;
layout_gap = 5;
layer = 0.2;
// What one cross frame needs, each part as it prints: read by the 3MF webapp
// (projects/scad_to_3mf_webapp).
pieces = [["top_frame", 1], ["bot_frame", 1], ["frame_screw", 1]];

// The teeth: the profile of the screws' thread, flanks of 45 degrees between
// a crest and a floor of tooth_flat.
tooth_pitch = bar_width / teeth;
tooth_depth = tooth_pitch / 2 - tooth_flat;
// Heights above a frame's outer face: the valleys' floors, and the flat
// around the screw, a layer lower.
valley_z = frame_thickness - tooth_depth;
land_z = valley_z - layer;
// The teeth start this far from the screw's axis, 2 outside the other bar.
hub_r = bar_width / 2 + 2;
// The two frames on each other without a thread, over their outer faces.
closed_h = 2 * frame_thickness - tooth_depth;
// How far a thread holds the frames apart: its thickness lies between two
// flanks of 45 degrees.
thread_lift = thread_d * sqrt(2);

// Each arm: its direction and its length from the screw's axis.
arms = [[0, long_arm], [180, short_arm], [90, side_arm], [270, side_arm]];
// 45 degrees, around the outer faces.
edge_chamfer = 0.8;
// Of the arms' corners, seen from above.
corner_r = 3;
// The hanging hole's axis: 4.5 of the arm left beyond the hole.
hang_x = -(short_arm - hang_hole_d / 2 - 4.5);

// The screw, as fdm_optimized_screws: pitch, the share of its diameter cut
// off its underside as it prints lying, the chamfer at its tip, and its
// length under the head.
screw_pitch = 2;
screw_cut = 0.15;
tip_chamfer = 1;
screw_length = closed_h + screw_reach;

// In the assembly: the threads' places, as arm and distance from the screw's
// axis, and how far they hang.
threads = [[0, long_arm - 6], [1, hub_r + 9], [2, side_arm - 6], [3, side_arm - 6]];
thread_hang = 40;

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
// The middle of the top frame's logo, between the chamfer and the valleys.
top_logo_z = (edge_chamfer + valley_z) / 2;

assert(tooth_depth >= 0.6, "teeth is too high or tooth_flat too wide: the teeth are less than 0.6 deep.");
assert(tooth_depth >= thread_lift + 0.4,
       str("The thread lifts the teeth out of each other; lower teeth. thread_d at most ", (tooth_depth - 0.4) / sqrt(2), "."));
assert(bar_width >= screw_d + 2 * thread_clearance + 6, "bar_width is too small: less than 3 left beside the screw's thread.");
assert(land_z >= 2 * screw_pitch + 1, "frame_thickness is too small: less than two turns of thread in the bottom frame.");
assert(min(long_arm, short_arm, side_arm) >= hub_r + 10, "An arm is too short: less than 10 of teeth on it.");
assert(hang_hole_d == 0 || -hang_x - hang_hole_d / 2 >= screw_head_width / (2 * cos(30)) + 2,
       "short_arm is too short for the hanging hole beside the screw's head.");
assert(hang_hole_d <= bar_width - 6, "hang_hole_d is too large: less than 3 left beside it.");
assert(bot_logo_width <= long_arm - hub_r - 4 && logo_h(bot_logo_width) <= bar_width - 2 * edge_chamfer - 2,
       "The bottom frame's logo does not fit under the long arm; lower bot_logo_width.");
assert(top_logo_width <= bar_width - 2 * corner_r - 2 && logo_h(top_logo_width) <= valley_z - edge_chamfer - 1,
       "The top frame's logo does not fit in the long arm's end face; lower top_logo_width.");

echo(str(long_arm + short_arm, " x ", 2 * side_arm, " x ", closed_h, " without the screw's head; teeth ", tooth_pitch,
         " apart, ", tooth_depth, " deep; a thread of ", thread_d, " lifts the frames ", thread_lift,
         "; screw ", screw_d, " x ", screw_length));
echo(pieces = pieces);

if (part == "print_layout") print_layout();
else if (part == "assembly") assembly();
else if (part == "top_frame") frame(true);
else if (part == "bot_frame") frame(false);
else if (part == "frame_screw") screw_lying();

// The bottom frame as it prints, the top frame turned over on it, the screw
// through both, and four threads: one near each arm's end.
module assembly() {
    color("white") frame(false);
    color("deepskyblue") translate([0, 0, closed_h]) rotate([180, 0, 0]) frame(true);
    color("gold") screw_in_place();
    color("dimgray") for (t = threads) rotate(arms[t[0]][0]) translate([t[1], 0, 0]) thread_shown();
}

// Every part as it prints: the frames with their outer faces on the bed, the
// screw lying beside the bottom frame's long arm.
module print_layout() {
    frame(false);
    translate([0, 2 * side_arm + layout_gap, 0]) frame(true);
    translate([bar_width / 2 + layout_gap + screw_head_width / (2 * cos(30)),
               -bar_width / 2 - layout_gap - (screw_head_height + screw_length) / 2, 0]) screw_lying();
}

// A frame as it prints, its outer face on the bed: the two bars, cut off
// above by the land around the screw and by the teeth on the four arms. The
// bars start below the bed and end above the teeth; the bed is the slab's
// underside. Cut out: the screw's hole, or its thread in the bottom frame,
// the hanging hole and the logo.
module frame(top) {
    reach = long_arm + short_arm + side_arm;
    difference() {
        intersection() {
            union() {
                bar(-short_arm, long_arm);
                rotate(90) bar(-side_arm, side_arm);
            }
            union() {
                translate([-reach, -reach, 0]) cube([2 * reach, 2 * reach, land_z]);
                for (a = arms) rotate(a[0]) translate([hub_r, 0, valley_z]) rotate([90, 0, 90])
                    linear_extrude(a[1] - hub_r + 1) teeth_2d(top);
            }
        }
        if (top) translate([0, 0, -1]) cylinder(d = screw_d + hole_clearance, h = frame_thickness + 2);
        else thread_hole(screw_d, thread_clearance, land_z);
        if (hang_hole_d > 0) translate([hang_x, 0, -1]) cylinder(d = hang_hole_d, h = frame_thickness + 2);
        // Stands upright in the hand, where this face is turned over.
        if (top) translate([long_arm, 0, top_logo_z]) rotate([180, 0, 0]) rotate([90, 0, 90]) logo_cut(top_logo_width);
        // Reads from below, two layers deep.
        else translate([(hub_r + long_arm) / 2, 0, 0]) rotate([0, 180, 0]) translate([0, 0, 0.2]) logo_cut(bot_logo_width);
    }
}

// A bar along x from x0 to x1, from 1 below the bed to 1 above the teeth,
// with the chamfer around its outer face.
module bar(x0, x1)
    hull() {
        translate([0, 0, -1]) linear_extrude(eps) offset(delta = -edge_chamfer - 1) bar_2d(x0, x1);
        translate([0, 0, edge_chamfer]) linear_extrude(frame_thickness + 1 - edge_chamfer) bar_2d(x0, x1);
    }

module bar_2d(x0, x1)
    offset(r = corner_r) offset(delta = -corner_r) translate([x0, -bar_width / 2]) square([x1 - x0, bar_width]);

// The teeth across a bar: the valleys' floors on y = 0, the ridges above,
// down to 3 below the floors and 1 beyond the bar's sides. Only whole
// ridges: the bottom frame's lie half a pitch beside the bar's middle line,
// the top frame's on it and in the valleys between.
module teeth_2d(top) {
    side = bar_width / 2 + 1;
    foot = tooth_flat / 2 + tooth_depth;
    centres = [for (k = [-teeth : teeth]) let(c = (top ? k : k + 0.5) * tooth_pitch)
               if (abs(c) + foot <= bar_width / 2 + eps) c];
    polygon(concat(
        [[-side, -3], [-side, 0]],
        [for (c = centres) each [[c - foot, 0], [c - tooth_flat / 2, tooth_depth],
                                 [c + tooth_flat / 2, tooth_depth], [c + foot, 0]]],
        [[side, 0], [side, -3]]));
}

// A thread as it lies between the frames, where it crosses a bar at x = 0,
// drawn thicker than it is: across the bar, its end standing out at one
// side, and down from the other.
module thread_shown() {
    d = max(thread_d, 0.8);
    z = valley_z + tooth_depth / 2;
    translate([0, -bar_width / 2 - 8, z]) rotate([-90, 0, 0]) cylinder(d = d, h = bar_width + 8 + d / 2, $fn = 12);
    translate([0, bar_width / 2 + d / 2, z - thread_hang]) cylinder(d = d, h = thread_hang, $fn = 12);
}

// The screw standing on its head: a hex head, the thread and a 45 degree
// chamfer at the tip.
module screw() {
    hex(screw_head_width, screw_head_height);
    translate([0, 0, screw_head_height - eps]) intersection() {
        threaded_rod(screw_d, screw_length + eps, screw_pitch);
        cylinder(h = screw_length + eps, r1 = screw_d / 2 - tip_chamfer + screw_length, r2 = screw_d / 2 - tip_chamfer);
    }
}

// As it prints: lying along y on a flat of its head, centred on the origin,
// everything below screw_cut x screw_d above the thread's lowest point cut
// off. The cut is the bed.
module screw_lying() {
    axis = screw_d * (0.5 - screw_cut);
    length = screw_head_height + screw_length;
    translate([0, -length / 2, axis]) difference() {
        rotate([-90, 0, 0]) union() { screw(); }
        translate([-screw_head_width, -1, -axis - screw_head_width]) cube([2 * screw_head_width, length + 2, screw_head_width]);
    }
}

// The screw through both frames, its head on the top frame, turned so that
// its thread lies in the bottom frame's.
module screw_in_place()
    translate([0, 0, closed_h + screw_head_height]) rotate(360 * closed_h / screw_pitch) rotate([180, 0, 0]) screw();

// Threaded hole for a screw of diameter d from z = 0 to h, with a 45 degree
// lead-in at both ends, as in fdm_optimized_screws. The thread starts a
// whole pitch below z = 0, in phase with the screw's.
module thread_hole(d, clearance, h) {
    hole_r = d / 2 + clearance;
    thread_h = 0.4 * screw_pitch;
    translate([0, 0, -screw_pitch]) threaded_rod(2 * hole_r, h + 2 * screw_pitch, screw_pitch);
    for (m = [0, 1]) translate([0, 0, m * h]) mirror([0, 0, m])
        translate([0, 0, -1]) cylinder(r1 = hole_r + 1, r2 = hole_r - thread_h, h = 1 + thread_h);
}

// Hex prism with bevelled corners, from z = 0 to h.
module hex(width, h) {
    w = width / 2;
    intersection() {
        cylinder(r = w / cos(30), h = h, $fn = 6);
        rotate_extrude() polygon([[0, 0], [w, 0], [w + 1, 1], [w + 1, h - 1], [w, h], [0, h]]);
    }
}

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

// Threaded rod of major diameter d from z = 0 to h, as in
// fdm_optimized_screws. render() keeps the preview working with this many
// threads.
module threaded_rod(d, h, pitch) {
    r_root = d / 2 - 0.4 * pitch;
    render(convexity = 4) intersection() {
        union() {
            cylinder(r = r_root + eps, h = h);
            thread_ridge(r_root, -pitch, h + pitch, pitch);
        }
        cylinder(r = d / 2 + 1, h = h);
    }
}

// Sweeps a trapezoid around a right-handed helix. Equal radial depth and
// axial flank run give 45 degree flanks (90 degree included angle).
module thread_ridge(r_root, z0, z1, pitch) {
    depth = 0.4 * pitch;
    half_tip = 0.05 * pitch;
    steps = ceil((z1 - z0) / pitch * $fn);
    profile = [[r_root - eps, -half_tip - depth - eps],
               [r_root + depth, -half_tip],
               [r_root + depth, half_tip],
               [r_root - eps, half_tip + depth + eps]];
    points = [for (i = [0:steps])
        let(z = z0 + (z1 - z0) * i / steps, a = 360 * z / pitch)
        for (p = profile) [p[0] * cos(a), p[0] * sin(a), z + p[1]]];
    // Clockwise winding as viewed from outside, as required by OpenSCAD.
    faces = concat(
        [[3, 2, 1, 0]],
        [for (i = [0:steps-1], j = [0:3])
            [4*i+j, 4*i+(j+1)%4, 4*(i+1)+(j+1)%4]],
        [for (i = [0:steps-1], j = [0:3])
            [4*i+j, 4*(i+1)+(j+1)%4, 4*(i+1)+j]],
        [[4*steps, 4*steps+1, 4*steps+2, 4*steps+3]]);
    polyhedron(points = points, faces = faces, convexity = 16);
}
