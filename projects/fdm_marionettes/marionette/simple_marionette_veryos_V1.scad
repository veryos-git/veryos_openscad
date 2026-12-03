// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. The simple marionette of the sketch of 2026-12-02: a body, a head on a
// neck, two feet on long legs and a tail. Neck, legs and tail are chains of
// one link, printed in place: nothing is put together, the whole puppet comes
// off the bed in one piece and hangs on four threads, to the head, to both
// feet and to the butt.
//
// The link is the Onshape part "sturdy_ang3 - widebase", rebuilt here from its
// STEP file: a loop with a bar across its end, and an eye on a wide base that
// stands around the next link's bar. Its numbers are in [Hidden], as measured.
// - link: one link of the chains.
// - body: carries four loops, one for each chain's first eye.
// - head, foot: each has an eye that stands around its chain's last bar.
//
// The puppet is printed belly up: the face on the bed is its back and the top
// of its head. A joint of these links folds 95 degrees away from the bed and
// 22 towards it, where the eye's wide base meets the next loop. Belly up, the
// legs fold down beside the body and hang straight; the neck sags between head
// and body in the stiff direction, where a little at each joint is enough.
//
// Print as it lies, without support. The threads go through the tunnels in
// the nape and in the body's back end, and through the hole in each foot.
// The VeryOS logo is engraved in the body's back.
// Origin: the body's middle, on the bed. The head lies towards +y.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "puppet"; // [puppet:The whole puppet as it prints: belly up,hanging:The puppet hanging on its four threads,joint_test:Four links to try the joint before the whole puppet,link:One link of the chains,body:Body with its four loops,head:Head with its eye,foot:Foot with its eye]

/* [Chains] */
neck_links = 6;
// Of each leg.
leg_links = 10;
// 0: no tail.
tail_links = 6;
// From one link to the next. 7.8 leaves 0.5 around each bar. The smallest
// gap: 0.2 at 7.5, 0.3 at 7.6, 0.4 at 7.7; 0.4 at 8.0, 0.3 at 8.1, 0.2 at 8.2.
pitch = 7.8;

/* [Body and head] */
// Across, along, and from the back to the belly.
body_size = [26, 32, 14];
// Across, from the back of the head to the nose, and from the top to the chin.
head_size = [17, 19, 13];

/* [Feet] */
// From heel to toe.
foot_length = 24;
// From the sole to the ankle.
foot_height = 9;
// As it lies on the bed: the foot's width.
foot_thickness = 8;

/* [Threads] */
// Of the tunnels and holes for the threads.
thread_hole_d = 2;

/* [Logo] */
// In the body's back.
logo_width = 12;
logo_depth = 0.4;

/* [Quality] */
$fn = 64;

/* [Hidden] */
eps = 0.01;
// What one puppet needs, as it prints: read by the 3MF webapp
// (projects/scad_to_3mf_webapp).
pieces = [["puppet", 1]];

// The link, as measured in "sturdy_ang3 - widebase.step". Its frame: x along
// the chain, the eye towards +x, the loop's bar towards -x; the origin where
// the loop's two slants start, on the lower one. The bed is base_drop below.
// Height of the loop and of the eye.
link_h = 7;
// The eye: its axis lies across the chain at x = ring_x, half way up. A ring
// from hole_r to ring_r, ring_w wide, its outer edges rounded ring_round, the
// hole's edges hole_round.
ring_x = 4;
ring_r = 3.5;
hole_r = 2;
ring_w = 3;
ring_round = 1;
hole_round = 0.5;
// The loop from the side is a wedge: both slants rise this many degrees from
// the bed and meet in the tip beyond the bar.
slant = 35;
// The loop from above: two arcs of outline_r about centres outline_y to each
// side of the middle line, at x = outline_x.
outline_r = 3.354;
outline_x = -1.5605;
outline_y = 0.6615;
// The hollow that joins the loop's sides to the eye's stem.
neck_r = 2;
// The slot the next eye stands in: from x = slot_x0, the bar's face, slot_w
// along the chain and slot_len across, its corners rounded slot_corner. It
// runs through the loop as an arc of slot_bend about an axis across the chain.
slot_x0 = -2.5711;
slot_w = 2.8;
slot_len = 5;
slot_corner = 1;
slot_bend = 8.1396;
// The loop's edges, and the rim around its top.
edge_r = 0.5;
rim_r = 1;
// The wide base under the eye: its underside lies base_drop below the loop's
// lower edge, it reaches base_half to each side, and its upper faces fall
// from wing_z at wing_y beside the middle with wing_slope. Its end is a plane
// that touches the ring base_angle below the eye's axis.
base_drop = 0.2455;
base_half = 4.07;
wing_y = 2;
wing_z = 1;
wing_slope = 0.5;
base_angle = 36.164;
// Cut off the base's two corners at a link's loop.
base_cut = 1.1;

// The rounding ball's faces around, and where the planes lie that stand for
// the slot's round wall and corners: along the slot's arc, and around a corner.
round_fn = 16;
wall_angles = [-20, -10, 0, 10, 20];
corner_angles = [22.5, 45, 67.5];

slot_axis_x = slot_x0 + slot_w / 2 - slot_bend;
slot_x1 = slot_x0 + slot_w;
// The slot, wider by edge_r all round: its two walls' radii about the axis,
// half its length, its corners.
grown_r0 = slot_bend - slot_w / 2 - edge_r;
grown_r1 = slot_bend + slot_w / 2 + edge_r;
grown_half = slot_len / 2 + edge_r;
grown_corner = slot_corner + edge_r;
// The eye's stem starts here in a link, inside the wall behind the slot.
stem_x0 = slot_x1 + edge_r + 0.05;
// The axis of the hollow between the loop and the stem.
neck_cx = outline_x + sqrt(pow(outline_r + neck_r, 2) - pow(ring_w / 2 + neck_r - outline_y, 2));
// Where the base's end plane touches the ring, and where it meets the bed.
base_t = [ring_x + ring_r * cos(base_angle), link_h / 2 - ring_r * sin(base_angle)];
base_x1 = base_t[0] - (base_t[1] + base_drop) * tan(base_angle);
// The base's upper faces.
function wing(y) = wing_z - (abs(y) - wing_y) * wing_slope;

// The chains: direction from the body seen from above, links, what hangs on
// the end.
chains = [[90, neck_links, "head"], [0, leg_links, "foot"], [180, leg_links, "foot"], [270, tail_links, "none"]];
// The body's outline is this far inside the frame of the loops on it: the
// first link's eye then has as much room behind it as in a link.
socket_gap = 0.3;
// Head and feet begin at this x in the frame of their eye.
blob_x = 1;
// Body and head are ellipsoids cut off this share of their half height below
// their widest level, which leaves dome_flat of their outline on the bed.
// From there their wall rises at 45 degrees until the ellipsoid is steeper.
dome_cut = 0.75;
dome_flat = sqrt(1 - dome_cut * dome_cut);
// The thread tunnels' middle above the bed: 1.4 of wall to the back.
thread_z = 1.4 + thread_hole_d / 2;
// The body's tunnel, from its middle towards the tail, and the head's, from
// its middle towards the neck: the neck pulls at the back of the head, and a
// thread near there keeps the nose from rising.
butt_y = -0.55 * body_size[1] / 2;
nape_y = -0.75 * head_size[1] / 2;
// The face, in shares of the head's size. The eyes: dimples in both sides.
eye_d = 0.2 * head_size[0];
eye_depth = 0.9;
eye_at = [0.37 * head_size[1] / 2, 0.32 * head_size[2]];
// The smile: a groove along a circle about an axis across the head, as far
// as smile_z above the bed.
smile_at = [0.58 * head_size[1] / 2, 0.17 * head_size[2]];
smile_r = 0.43 * head_size[2];
smile_z = 0.42 * head_size[2];
smile_width = 0.8;
smile_depth = 0.8;
// The foot: the heel's end behind the ankle, the two circles of its outline,
// the chamfer around both faces, and the thread's hole in the eye's frame.
foot_heel = foot_length / 4;
heel_r = foot_height / 2;
toe_r = foot_height / 3;
foot_chamfer = 1.2;
foot_hole = [blob_x - 0.45 * foot_height, 0.3 * foot_length];
// How far the eye's stem reaches into the head and into a foot.
head_stem = (1 - dome_flat) * head_size[1] / 2 - blob_x + 1.5;
foot_stem = 1.5;
// In the hanging view: the threads' length, and the neck's bend towards the
// back at each joint between two links. The joint gives 22.
thread_show = 70;
neck_bend = neck_links > 1 ? min(16, 80 / (neck_links - 1)) : 0;
$hang = false;
$turned = 0;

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

// The body's outline in direction a, from its middle.
function body_r(a) = 1 / sqrt(pow(cos(a) / (body_size[0] / 2), 2) + pow(sin(a) / (body_size[1] / 2), 2));
// A dome's half height above its widest level, and that level above the bed.
function dome_c(size) = size[2] / (1 + dome_cut);
function dome_e(size) = dome_cut * dome_c(size);
// Half a dome's width at y from its middle, z above the bed, where the
// ellipsoid is its wall.
function dome_x(size, y, z) = size[0] / 2 * sqrt(1 - pow(2 * y / size[1], 2) - pow((z - dome_e(size)) / dome_c(size), 2));
// How a chain hangs: its bend at each joint from the body outwards, in
// degrees, positive towards the belly. The legs fold down at the hip, the
// tail droops, the neck sags and brings the head level again.
function bends(c) = c[2] == "foot" ? [90]
    : c[2] == "none" ? [30, 30, 30]
    : concat([neck_bend * (c[1] - 1) / 2], [for (i = [1 : 1 : c[1] - 1]) -neck_bend], [neck_bend * (c[1] - 1) / 2]);

half_x = body_r(0) + socket_gap + (leg_links + 1) * pitch + foot_height - blob_x;
head_y = body_r(90) + socket_gap + (neck_links + 1) * pitch + head_size[1] - blob_x;
tail_y = body_r(270) + (tail_links > 0 ? socket_gap + tail_links * pitch + outline_r - outline_x : 0);

assert(pitch >= 7.5 && pitch <= 8.2, "pitch outside 7.5 to 8.2: the links are less than 0.2 apart.");
assert(neck_links >= 1 && leg_links >= 1 && tail_links >= 0, "The neck and the legs need a link at least.");
assert(min(body_size[2], head_size[2]) >= link_h + base_drop + 3, "Body or head too low: the links' eyes and loops stand out of it.");
assert(min(body_size[0], body_size[1]) >= 20, "body_size too small for four loops.");
assert(head_size[0] >= 2 * base_half + 2, "head_size too narrow for the eye's base.");
assert(foot_height >= 6 && foot_thickness >= link_h + base_drop && foot_length >= 2 * foot_height,
       "The foot is too small for its eye, or shorter than twice its height.");
assert(thread_hole_d >= 1 && thread_hole_d <= 3, "thread_hole_d outside 1 to 3.");
assert(logo_width <= dome_flat * body_size[0] - 3, "The logo does not fit in the body's back; lower logo_width.");

echo(str("On the bed ", 2 * half_x, " x ", head_y + tail_y, " x ", max(body_size[2], head_size[2]), "; ",
         neck_links + 2 * leg_links + tail_links, " links, ", pitch, " apart"));
echo(pieces = pieces);

if (part == "puppet") puppet();
else if (part == "hanging") hanging();
else if (part == "joint_test") joint_test();
else if (part == "link") on_bed() link();
else if (part == "body") body();
else if (part == "head") on_bed() head();
else if (part == "foot") on_bed() foot(1);

// The puppet as it prints: the body with a chain in each direction, and the
// head or a foot at the chain's end. With pose, the chains bent as they hang.
module puppet(pose = false) {
    body();
    for (c = chains) if (c[1] > 0) on_body(c[0]) chain(c[1], pose ? bends(c) : []) {
        if (c[2] == "head") head();
        else if (c[2] == "foot") foot(-cos(c[0]));
    }
}

// The puppet turned belly down, as it hangs, with a thread from the head, the
// butt and each foot.
module hanging() {
    $hang = true;
    rotate([0, 180, 0]) puppet(true);
}

// A piece of chain.
module joint_test() {
    for (i = [0 : 3]) translate([-i * pitch, 0, 0]) on_bed() link();
}

// From a link's frame to the bed.
module on_bed() translate([0, 0, base_drop]) children();

// The frame of the loop that the body carries in direction a.
module on_body(a) rotate(a + 180) translate([-body_r(a) - socket_gap, 0, 0]) on_bed() children();

// n links outwards from a loop's frame, then children() in the frame of the
// eye that follows them. bends: at each joint from the first on, about the
// axis of the eye that stands in it; none is straight.
module chain(n, bends, i = 0, turned = 0) {
    bend = i < len(bends) ? bends[i] : 0;
    translate([ring_x - pitch, 0, link_h / 2]) rotate([0, bend, 0]) translate([-ring_x, 0, -link_h / 2]) {
        if (i < n) {
            link();
            chain(n, bends, i + 1, turned + bend) children();
        } else {
            $turned = turned + bend;
            children();
        }
    }
}

// In the hanging view: a thread from here straight up.
module thread_shown() {
    if ($hang) color("dimgray") rotate([0, -$turned, 0]) translate([0, 0, -thread_show]) cylinder(d = 0.6, h = thread_show, $fn = 8);
}

// The body as it prints, back on the bed: a dome with a loop for each chain,
// the thread's tunnel across its back end and the logo in its back.
module body() {
    difference() {
        union() {
            dome(body_size);
            for (c = chains) if (c[1] > 0) on_body(c[0])
                socket(socket_gap + (1 - dome_flat) * body_r(c[0]) + 1 - stem_x0);
        }
        translate([0, butt_y, thread_z]) tunnel(body_size[0]);
        // Reads from below, its top towards the head.
        mirror([1, 0, 0]) translate([0, 0, -1]) linear_extrude(1 + logo_depth)
            scale(logo_width / logo_w) translate([0, -logo_r]) logo();
    }
    translate([0, butt_y, thread_z]) thread_shown();
}

// The head in the frame of its eye: the nose towards -x.
module head() {
    middle = [blob_x - head_size[1] / 2, 0, -base_drop];
    union() {
        eye(head_stem);
        translate(middle) rotate(90) head_blob();
    }
    translate(middle + [-nape_y, 0, thread_z]) thread_shown();
}

// The head as it prints, its top on the bed and the nose towards +y: a dome
// with an eye in each side, the smile around the nose and the thread's tunnel
// across the nape.
module head_blob() difference() {
    dome(head_size);
    union() {
        for (s = [-1, 1]) translate([s * (dome_x(head_size, eye_at[0], eye_at[1]) + eye_d / 2 - eye_depth), eye_at[0], eye_at[1]])
            sphere(d = eye_d, $fn = 32);
    }
    intersection() {
        // the head's skin, smile_depth deep
        difference() {
            ellipsoid(head_size, -1);
            ellipsoid(head_size, smile_depth);
        }
        translate([0, smile_at[0], smile_at[1]]) rotate([0, 90, 0]) difference() {
            cylinder(r = smile_r + smile_width / 2, h = 2 * head_size[0], center = true);
            cylinder(r = smile_r - smile_width / 2, h = 3 * head_size[0], center = true);
        }
        translate([-head_size[0], -head_size[1], smile_z]) cube([2 * head_size[0], 2 * head_size[1], head_size[2]]);
    }
    translate([0, nape_y, thread_z]) tunnel(head_size[0]);
}

// A foot in the frame of its eye: the sole towards -x, the toe towards +y for
// toe >= 0 and towards -y below.
module foot(toe) {
    mirror([0, toe < 0 ? 1 : 0, 0]) {
        union() {
            eye(foot_stem);
            difference() {
                translate([0, 0, -base_drop]) foot_blob();
                translate([foot_hole[0], foot_hole[1], -1]) cylinder(d = thread_hole_d, h = foot_thickness + 2, $fn = 24);
            }
        }
        translate([foot_hole[0], foot_hole[1], foot_thickness / 2 - base_drop]) thread_shown();
    }
}

// The foot lying on the bed: a shoe, the sole straight from a round heel to a
// lower toe, both faces chamfered.
module foot_blob() hull() {
    linear_extrude(eps) offset(delta = -foot_chamfer) foot_2d();
    translate([0, 0, foot_chamfer]) linear_extrude(foot_thickness - 2 * foot_chamfer) foot_2d();
    translate([0, 0, foot_thickness - eps]) linear_extrude(eps) offset(delta = -foot_chamfer) foot_2d();
}

module foot_2d() hull() {
    translate([blob_x - heel_r, heel_r - foot_heel]) circle(r = heel_r);
    translate([blob_x - foot_height + toe_r, foot_length - foot_heel - toe_r]) circle(r = toe_r);
}

// A blob as it prints: an ellipsoid as wide and long as size and size[2] high
// from the bed, inside a cone that widens at 45 degrees from the ellipsoid's
// outline on the bed.
module dome(size) intersection() {
    ellipsoid(size, 0);
    linear_extrude(height = size[2] + 1, scale = [for (i = [0, 1]) 1 + (size[2] + 1) / (dome_flat * size[i] / 2)])
        scale(dome_flat * [size[0], size[1]] / 2) circle(r = 1, $fn = 96);
}

// The whole ellipsoid of a dome, smaller by inset.
module ellipsoid(size, inset) translate([0, 0, dome_e(size)])
    scale([size[0] / 2 - inset, size[1] / 2 - inset, dome_c(size) - inset]) sphere(r = 1, $fn = 96);

// A thread's tunnel across a blob of the given width.
module tunnel(width) rotate([0, 90, 0]) cylinder(d = thread_hole_d, h = width + 2, center = true, $fn = 24);

// One link in its frame: the loop, the eye on its base, and the stem and the
// two hollows that join them. render() keeps the preview working with this
// many pieces.
module link() render(convexity = 8) union() {
    difference() {
        union() {
            loop();
            web();
            stem(stem_x0);
        }
        hole();
    }
    ring();
    base(0, true);
}

// A loop for a body: the link's, its wall behind the slot drawn out depth
// further.
module socket(depth) render(convexity = 8) union() {
    loop();
    above_bed() hull() {
        for (x = [0, depth]) translate([x, 0, 0]) intersection() {
            outline_body();
            translate([stem_x0, -10, -5]) cube([eps, 20, 20]);
        }
    }
}

// An eye for a head or a foot: the link's, on a stem that starts stem_len
// before the frame's origin.
module eye(stem_len) render(convexity = 8) union() {
    difference() {
        stem(-stem_len);
        hole();
    }
    ring();
    base(-stem_len, false);
}

// What lies above the bed.
module above_bed() intersection() {
    union() { children(); }
    translate([-50, -50, -base_drop]) cube([100, 100, 50]);
}

// Rounds all edges by edge_r; children() must be convex and smaller by edge_r.
module rounded() minkowski() {
    children();
    ball(edge_r);
}

// A sphere of few faces whose flat sides, not its corners, lie at r: what it
// rounds keeps its size.
module ball(r) sphere(r = r / cos(180 / round_fn), $fn = round_fn);

// The loop: a wedge with a round outline, the slot through it, every edge
// rounded edge_r. Rounding a body with a hole in one go takes minutes; here
// it is cut into convex pieces smaller by edge_r, each rounded on its own:
// together they are the same body. The slot's round wall and its two corners
// behind it are not convex and stand as planes that touch them.
module loop() above_bed() {
    // the bar, with the cheeks' ends beside it
    loop_thin() slot_axis() cylinder(r = grown_r0, h = 20, center = true, $fn = 180);
    // the cheeks
    for (m = [0, 1]) mirror([0, m, 0]) loop_thin() translate([-10, grown_half, -5]) cube(20);
    // the slot's two corners at the bar
    for (m = [0, 1], t = corner_angles) mirror([0, m, 0]) rounded() intersection() {
        loop_core();
        slot_axis() rotate_extrude($fn = 180) intersection() {
            square([grown_r0 + grown_corner, 10]);
            translate([grown_r0 + grown_corner, grown_half - grown_corner]) rotate(180 - t) translate([grown_corner, -15]) square(30);
        }
    }
    // the wall behind the slot and the two corners there
    for (a = wall_angles, t = concat([0], corner_angles, -corner_angles)) rounded() intersection() {
        loop_core();
        translate([slot_axis_x, 0, link_h / 2]) rotate([0, -a, 0])
            translate([grown_r1 - grown_corner, sign(t) * (grown_half - grown_corner), 0])
                rotate(t) translate([grown_corner, -15, -15]) cube(30);
    }
}

// On the slot's axis, z along it.
module slot_axis() translate([slot_axis_x, 0, link_h / 2]) rotate([90, 0, 0]) children();

// The loop without its slot, smaller by edge_r.
module loop_core() intersection() {
    outline_body(edge_r);
    loop_side(0);
    loop_side(1);
}

// What of the loop lies in the convex children(), rounded. Each slant is
// rounded on its own and the two cut each other, as Onshape's fillets do
// where the loop is thinner than both of them: at its tip.
module loop_thin() intersection() {
    rounded() intersection() {
        outline_body(edge_r);
        loop_side(0);
        children();
    }
    rounded() intersection() {
        outline_body(edge_r);
        loop_side(1);
        children();
    }
}

// The space over the lower slant, or with top under the upper one, edge_r
// inside it.
module loop_side(top) translate([0, 0, link_h / 2]) mirror([0, 0, 1 - top]) translate([0, 0, link_h / 2])
    rotate([0, -slant, 0]) translate([-30, -15, -30 - edge_r]) cube([60, 30, 30]);

// The loop's outline as a body, from below the bed to link_h, the rim around
// its top rounded rim_r; smaller by inset.
module outline_body(inset = 0) minkowski() {
    translate([0, 0, -3]) linear_extrude(link_h - rim_r + 3) hull() {
        for (s = [-1, 1]) translate([outline_x, s * outline_y]) circle(r = outline_r - rim_r);
    }
    ball(rim_r - inset);
}

// The two hollows between the loop's sides and the eye's stem, each around
// its own upright axis, the rim rounded like the loop's.
module web() union() {
    for (m = [0, 1]) mirror([0, m, 0]) difference() {
        translate([0, 0, -base_drop]) linear_extrude(link_h + base_drop) intersection() {
            polygon([[outline_x, outline_y], [neck_cx, ring_w / 2 + neck_r], [neck_cx, 0]]);
            translate([slot_x1 + 0.07, 0]) square(10);
        }
        translate([neck_cx, ring_w / 2 + neck_r, 0]) rotate_extrude() union() {
            translate([0, -1]) square([neck_r, link_h - rim_r + 1]);
            difference() {
                translate([0, link_h - rim_r]) square([neck_r + rim_r, rim_r + 1]);
                translate([neck_r + rim_r, link_h - rim_r]) circle(r = rim_r);
            }
        }
    }
}

// The eye's stem from x0 to the eye's axis: as wide as the ring, its upper
// edges rounded like the ring's.
module stem(x0) translate([x0, 0, 0]) rotate([90, 0, 90]) linear_extrude(ring_x - x0) hull() {
    translate([-ring_w / 2, -base_drop]) square([ring_w, link_h - ring_round + base_drop]);
    for (s = [-1, 1]) translate([s * (ring_w / 2 - ring_round), link_h - ring_round]) circle(r = ring_round);
}

// The eye's ring.
module ring() translate([ring_x, 0, link_h / 2]) rotate([90, 0, 0]) rotate_extrude() hull() {
    for (s = [-1, 1]) {
        translate([hole_r + hole_round, s * (ring_w / 2 - hole_round)]) circle(r = hole_round);
        intersection() {
            translate([ring_r - ring_round, s * (ring_w / 2 - ring_round)]) circle(r = ring_round);
            translate([ring_r - ring_round, -ring_w]) square(2 * ring_w);
        }
    }
}

// The eye's hole through what stands beside the ring, its mouths rounded like
// the ring's and widened as far again into the hollows.
module hole() translate([ring_x, 0, link_h / 2]) rotate([90, 0, 0]) rotate_extrude() union() {
    translate([0, -10]) square([hole_r, 20]);
    for (m = [0, 1]) mirror([0, m]) translate([0, ring_w / 2 - hole_round]) difference() {
        polygon([[0, 0], [hole_r + hole_round, 0], [hole_r + hole_round, hole_round], [hole_r, 2 * hole_round], [0, 2 * hole_round]]);
        translate([hole_r + hole_round, 0]) circle(r = hole_round);
    }
}

// The wide base under the eye, from x0 to its end plane. link: x0 is where
// the loop's lower slant meets it, and the two corners there are cut off.
module base(x0, link) intersection() {
    // from above
    translate([0, 0, -base_drop]) linear_extrude(5) polygon(link
        ? [[x0, base_half - base_cut], [x0 + base_cut, base_half], [20, base_half],
           [20, -base_half], [x0 + base_cut, -base_half], [x0, -base_half + base_cut]]
        : [[x0, base_half], [20, base_half], [20, -base_half], [x0, -base_half]]);
    // from the side: on the bed, up to where the end plane touches the ring,
    // the edge at the bed rounded
    rotate([90, 0, 0]) linear_extrude(2 * base_half + 2, center = true) offset(r = edge_r) offset(delta = -edge_r)
        polygon([[x0 + (link ? base_drop / tan(slant) : 0), -base_drop], [x0, 0], [x0, base_t[1]], base_t, [base_x1, -base_drop]]);
    // the two faces that fall to the sides and the end plane, the edges
    // between them rounded
    rounded() intersection() {
        rotate([90, 0, 90]) translate([0, 0, x0 - 5]) linear_extrude(30) {
            fall = edge_r / cos(atan(wing_slope));
            polygon([[-20, -10], [20, -10], [20, wing(20) - fall], [0, wing(0) - fall], [-20, wing(20) - fall]]);
        }
        translate([base_t[0], 0, base_t[1]]) rotate([0, base_angle, 0]) translate([-30 - edge_r, -20, -20]) cube([30, 40, 40]);
    }
}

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
        translate([0, logo_r]) union() { for (a = [0, 180]) rotate(a) s_hole(); }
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
