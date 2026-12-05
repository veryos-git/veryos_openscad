// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. A St. Lucia crown made to measure: a band round the head with candles
// standing in sockets on its outside. The band is an ellipse of the head's
// proportions, head_length : head_width, scaled so that it goes round
// head_circumference, plus ease.
// Parts:
// - band: the crown's ring, PLA. Candle sockets on its outside, each with a
//   floor and a hole for an LED's wire; in front a star with rays between two
//   candles; inside a channel under a lip that holds the liner.
// - liner: TPU in the band's channel, a strip with fins towards the head. The
//   fins bend, so the crown holds on a head that is not quite the ellipse, and
//   grips. liner = fused prints it in place with the band, TPU on PLA, on a
//   printer that prints both in one print (a toolchanger); separate prints it
//   alone, to be pressed into the channel behind the lips; none leaves liner
//   and channel out, the band's PLA is on the head.
// - candle: a tube standing in a socket, a bore through it for an LED's wire.
// - flame: hollow, on a spigot that is pushed into the candle's bore. In clear
//   or natural PLA it glows when an LED of led_d sits in it.
// Print everything standing as it is here: band and liner on their lower edge,
// the candle on its foot, the flame on its spigot. Overhangs are at most 45
// degrees, nothing needs support. The VeryOS logo is engraved in the band's
// back between two candles; liner, candle and flame have no room for it.
// Origin: the middle of the band's underside. +x is the front (the forehead),
// the head's length lies along x, its width along y.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "assembly"; // [assembly:Crown as worn on a dummy head,band:Band as it prints,liner:Liner as it prints (liner = separate),candle:Candle standing as it prints,flame:Flame on its spigot as it prints]
// The bodies of one filament, to export them one by one: pla is the band
// (filament 1), tpu the liner (2), pla_white the candles (3), pla_clear the
// flames (4). all gives each part whole.
material = "all"; // [all,pla,tpu,pla_white,pla_clear]

/* [Head] */
// Round the head where the crown sits, above the eyebrows and the ears,
// measured with a tape.
head_circumference = 560; // [400:1:680]
// From the forehead to the back of the head at that height. With head_width
// it gives the band's shape, not its size.
head_length = 195; // [140:1:240]
// From ear to ear, just above the ears.
head_width = 155; // [110:1:200]
// Added to head_circumference at the tips of the liner's fins, with
// liner = none at the band's inside. Below 0 the fins bend on the head and
// hold the crown; above 0 it sits loose and rests on the ears.
ease = -4; // [-20:1:20]

/* [Candles] */
candle_count = 7; // [3:1:16]
candle_d = 16; // [12:0.5:30]
// From the socket's floor to the candle's top.
candle_height = 100; // [30:1:220]
// Across the widest part of the LED that lights a flame, its rim: 5.8 for a
// 5 mm LED. It has to pass the flame's spigot; its wire runs down the
// candle's bore and out through the socket's floor.
led_d = 5.8; // [3:0.1:8]
// Of the flame above the candle's top.
flame_height = 18; // [10:1:40]
// star: a star between the two front candles. candle: a candle in front.
front = "star"; // [star:Star between two candles,candle:Candle in front]

/* [Band] */
band_height = 30; // [16:1:60]
// Of the band behind the channel; with liner = none the whole band.
band_wall = 2.4; // [1.2:0.4:4]
// The sockets' tops above the band's top.
socket_rise = 2; // [0.4:0.2:20]
// Tip to tip. Made smaller where the candles leave no room.
star_size = 32; // [10:1:60]
// Rays from the star down the band.
rays = true;
// How far star, rays and logo stand off or lie in the band's face.
relief = 1.0; // [0.4:0.2:2]

/* [Liner] */
// fused: printed with the band, TPU on PLA, one print on a printer that has
// both. separate: printed alone in TPU, pressed into the band's channel.
// none: no liner, the band's PLA is on the head.
liner = "fused"; // [fused:Fused to the band (toolchanger),separate:Separate print pressed in,none:None (PLA only)]
// Of the strip behind the fins.
liner_base = 1.2; // [0.8:0.4:2.4]
// How far the fins stand off the strip towards the head.
fin_depth = 3; // [1:0.2:6]
// Along the band, from fin to fin.
fin_pitch = 8; // [4:0.5:20]
// Of a fin at the strip; it tapers to half of it at its tip.
fin_width = 1.6; // [0.8:0.2:3]

/* [Fits] */
// Between a separate liner and the band's channel, per side.
liner_gap = 0.2; // [0:0.05:0.6]
// Diameter clearance of the candle in its socket. Three ribs in the socket
// reach to candle_d + socket_grip and hold it by friction.
socket_clearance = 0.6; // [0:0.1:1.5]
socket_grip = 0.1; // [-0.4:0.05:0.4]
// Diameter clearance of the flame's spigot in the candle's bore; it holds by
// friction, as the turntable's cap with 0.1.
flame_clearance = 0.1; // [0:0.05:0.5]

/* [Hidden] */
eps = 0.01;
$fn = 48;
H = band_height;
b_liner = liner != "none";
gap = liner == "separate" ? liner_gap : 0;
// The lip over the channel's top: its reach over the liner's strip and its
// height above the 45 degree slope under it. A separate liner gets a lip of
// lip_h at the bottom too.
lip = 1.0;
lip_h = 1.2;
socket_wall = 1.6;
socket_floor = 1.2;
spigot_wall = 0.8;
spigot_length = 6;
flame_wall = 0.8;
logo_size = 12;
logo_depth = 0.6;
// Longest step between two stations along the band.
station_step = 3;
n_table = 720;
band_colour = "#1F5A32";
liner_colour = "#3A3A3A";
candle_colour = "#F4F0E6";
flame_colour = "#FFC94A";
// What one crown needs, each part in its print orientation: read by the 3MF
// webapps (webapp/ here and projects/scad_to_3mf_webapp).
pieces = concat([["band", 1]], liner == "separate" ? [["liner", 1]] : [],
                [["candle", candle_count], ["flame", candle_count]]);

// The head line: the fins' tips (with liner = none the band's inside), an
// ellipse of the head's proportions whose perimeter is head_circumference +
// ease (Ramanujan's approximation).
function perimeter(a, b) = PI * (3 * (a + b) - sqrt((3 * a + b) * (a + 3 * b)));
k_line = (head_circumference + ease) / perimeter(head_length / 2, head_width / 2);
a0 = k_line * head_length / 2;
b0 = k_line * head_width / 2;
p0 = perimeter(a0, b0);

// Offsets from the head line outwards: the channel's floor (the band's
// inside), the lip's edge, the band's outside.
d_channel = b_liner ? fin_depth + liner_base + gap : 0;
d_lip = d_channel - lip;
d_out = d_channel + band_wall;

// The ellipse's outward normal at parameter t, and the point at distance d
// from the head line along it: the curves of all offsets share the normals.
function e_nrm(t) = let(v = [b0 * cos(t), a0 * sin(t)]) v / norm(v);
function e_pt(t, d = 0) = [a0 * cos(t), b0 * sin(t)] + d * e_nrm(t);
// [arc length, t] along the curve at offset d, for lookup().
function arc_table(d) = [for (i = 0, s = 0; i <= n_table;
                              s = s + norm(e_pt((i + 1) * 360 / n_table, d) - e_pt(i * 360 / n_table, d)), i = i + 1)
                             [s, i * 360 / n_table]];
table0 = arc_table(0);

// Stations along the band, [arc length on the head line, the liner's inside
// there]: per fin its foot, its tip, its tip's end, then the strip up to the
// next fin's foot. Band and liner share them, so that a fused liner's outside
// lies on the band's inside point for point.
n_fin = b_liner ? max(8, round(p0 / fin_pitch)) : 0;
pitch = b_liner ? p0 / n_fin : p0;
function span(s0, s1, d) = let(n = max(1, ceil((s1 - s0) / station_step))) [for (i = [0:n - 1]) [s0 + (s1 - s0) * i / n, d]];
stations = [for (st = b_liner
                    ? [for (i = [0:n_fin - 1]) let(s = i * pitch) each concat(
                           [[s, fin_depth], [s + fin_width / 4, 0], [s + fin_width * 3 / 4, 0]],
                           span(s + fin_width, s + pitch, fin_depth))]
                    : span(0, p0, 0))
            [lookup(st[0], table0), st[1]]];

// The band's cross-section, [offset, z], counter-clockwise. It starts 1 below
// the bed and is cut there, with the sockets, in one cut.
band_profile =
    !b_liner ? [[0, -1], [d_out, -1], [d_out, H], [0, H]] :
    concat(liner == "separate" ? [[d_lip, -1]] : [[d_channel, -1]],
           [[d_out, -1], [d_out, H], [d_lip, H], [d_lip, H - lip_h], [d_channel, H - lip_h - lip]],
           liner == "separate" ? [[d_channel, lip_h], [d_lip, lip_h]] : []);

// The liner's cross-section with its inside at d_in: under the top lip its
// outer edge follows the lip's slope, gap off it.
z_liner0 = liner == "separate" ? lip_h + gap : 0;
z_liner1 = H - lip_h - gap;
d_liner_out = d_channel - gap;
k_slope = H - lip_h + d_lip - gap * sqrt(2);
function liner_profile(d_in) = [[d_in, z_liner0], [d_liner_out, z_liner0], [d_liner_out, k_slope - d_liner_out],
                                [k_slope - z_liner1, z_liner1], [d_in, z_liner1]];

// Sockets on a curve outside the band, evenly along it: with a star in front
// the first one half a step from the front.
r_bore = (candle_d + socket_clearance) / 2;
r_grip = (candle_d + socket_grip) / 2;
r_socket = r_bore + socket_wall;
d_socket = d_out + r_bore + 0.4;
table_socket = arc_table(d_socket);
p_socket = table_socket[n_table][0];
off = front == "star" ? 0.5 : 0;
socket_t = [for (k = [0:candle_count - 1]) lookup((k + off) / candle_count * p_socket, table_socket)];
// Free along the band's face between two sockets.
free = (p0 + 2 * PI * d_out) / candle_count - 2 * r_socket;
socket_top = H + socket_rise;

// The star's outer radius, smaller where the sockets leave no room; its centre
// lies so low that only its top arm stands above the band: the others' lower
// edges, under 45 degrees, lie on the band's face.
star_r = front != "star" ? 0 : let(r = min(star_size / 2, (free / 2 - 3) / cos(18))) r >= 4 ? r : 0;
star_z = H - star_r * sin(18);
fan = free / 2 - 2;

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
// The S in the ring: two half circles of the ring's hole, each beside a
// half disc, logo_stroke wide.
ring_in = logo_r - logo_stroke;
s_small = (2 * ring_in - logo_stroke) / 4;
s_big = s_small + logo_stroke;
// Height of a logo of the given width.
function logo_h(width) = width * 2 * logo_r / logo_w;

// The logo in the gap nearest to the back, as large as the gap and the band
// let it be.
logo_k = max(0, min(candle_count - 1, round(candle_count / 2 - 0.5 - off)));
logo_t = lookup((logo_k + 0.5 + off) / candle_count * p_socket, table_socket);
logo_width = let(w = min(logo_size, free - 4, (H - 6) * logo_w / (2 * logo_r))) w >= 6 ? w : 0;

// Candle and flame. The spigot passes the LED; the candle's bore takes the
// spigot.
spigot_id = led_d + 0.4;
spigot_od = spigot_id + 2 * spigot_wall;
r_candle = candle_d / 2;
r_cbore = (spigot_od + flame_clearance) / 2;
r_spigot = spigot_od / 2;
// As wide as a third of the candle, at most as wide as lets its hollow's roof
// stay at 45 degrees or steeper: flame_height >= z_wide + r_flame * PI / 2.
r_flame = min(max(r_spigot + 1.5, 0.3 * candle_d), (flame_height + r_spigot) / (1 + PI / 2));
// Top of the flame's 45 degree foot; above it the flame narrows as a cosine.
z_wide = r_flame - r_spigot;
function flame_r(z) = z <= z_wide ? r_spigot + max(z, 0)
                                  : r_flame * cos(90 * min(1, (z - z_wide) / (flame_height - z_wide)));
// The flame's hollow ends where the wall would be thinner than flame_wall.
z_hollow = z_wide + (flame_height - z_wide) * acos(flame_wall / r_flame) / 90;

// The head behind the crown in the assembly: an ellipsoid whose widest
// section is head_circumference. The crown sits where the head is as wide as
// its fins: a crown smaller than the head sits above that section.
q_fit = (head_circumference + ease) / head_circumference;
head_c = 0.55 * head_length;
head_rise = q_fit < 1 ? head_c * sqrt(1 - q_fit * q_fit) : 0;

assert(head_width <= head_length, "head_width is larger than head_length: measure across the ears and from the forehead to the back.");
assert(free >= 2, str("The sockets touch: lower candle_count or candle_d. Free between two: ", free));
assert(r_candle - r_cbore >= 1.6, "The candle's wall is too thin for the flame's spigot: raise candle_d or lower led_d.");
assert(flame_height >= z_wide + r_flame * PI / 2, str("flame_height too low for a hollow without support: at least ", ceil(z_wide + r_flame * PI / 2)));

echo(str("Head line (fin tips) ", round(2 * a0 * 10) / 10, " x ", round(2 * b0 * 10) / 10, ", perimeter ", round(p0)));
echo(str("Fins ", n_fin, ", star ", round(2 * star_r * 10) / 10, ", logo ", round(logo_width * 10) / 10, " wide"));
// For the webapp: the head line's length and width, where the fins start,
// how far the crown sits above the widest section of the head, the head's
// height above it.
echo(crown = [2 * a0, 2 * b0, z_liner0, head_rise, head_c]);

// Origin from rendered_parts and the apps: each part as it prints.
if (part == "assembly") assembly();
else if (part == "band") band();
else if (part == "liner") { if (liner == "separate" && shows("tpu")) translate([0, 0, -z_liner0]) liner_ring(); }
else if (part == "candle") { if (shows("pla_white")) candle(); }
else if (part == "flame") { if (shows("pla_clear")) translate([0, 0, spigot_length]) flame(); }

function shows(m) = material == "all" || material == m;

module assembly() {
    band();
    if (liner == "separate" && shows("tpu")) color(liner_colour) liner_ring();
    for (t = socket_t) translate(concat(e_pt(t, d_socket), [socket_floor])) {
        if (shows("pla_white")) color(candle_colour) candle();
        if (shows("pla_clear")) color(flame_colour) translate([0, 0, candle_height]) flame();
    }
    if ($preview) %translate([0, 0, z_liner0 - head_rise])
        scale([a0 / q_fit, b0 / q_fit, head_c]) sphere(r = 1, $fn = 96);
}

// The band in its filament; a fused liner is the band's TPU.
module band() {
    if (shows("pla")) color(band_colour) band_pla();
    if (liner == "fused" && shows("tpu")) color(liner_colour) liner_ring();
}

module band_pla() difference() {
    union() {
        sweep([for (st = stations) st[0]], [for (st = stations) band_profile]);
        for (t = socket_t) translate(concat(e_pt(t, d_socket), [-1])) cylinder(r = r_socket, h = socket_top + 1);
        front_relief();
    }
    // the bed, for all of them in one cut
    translate([-1000, -1000, -10]) cube([2000, 2000, 10]);
    for (t = socket_t) translate(concat(e_pt(t, d_socket), [0])) socket_cut();
    back_logo();
}

// A candle's socket: the bore with three ribs, a lead-in at the top, and the
// hole for the LED's wire in the floor.
module socket_cut() {
    translate([0, 0, socket_floor]) linear_extrude(socket_top) difference() {
        circle(r = r_bore);
        union() for (a = [90, 210, 330]) rotate(a)
            polygon([[r_bore + 0.1, -0.6], [r_bore + 0.1, 0.6], [r_grip, 0]]);
    }
    // from inside the bore and turned half a facet, so that its edges cross the
    // bore's instead of meeting them
    translate([0, 0, socket_top - 0.9]) rotate(180 / $fn) cylinder(r1 = r_bore - 0.1, r2 = r_bore + 0.8 + eps, h = 0.9 + eps);
    translate([0, 0, -1]) cylinder(d = led_d + 1, h = socket_floor + 2);
}

module liner_ring() sweep([for (st = stations) st[0]], [for (st = stations) liner_profile(st[1])]);

// Star and rays standing relief off the band's face, following its curve. The
// star's top arm rises above the band as a plate.
module front_relief() if (star_r > 0) intersection() {
    linear_extrude(H + 2 * star_r) ring_2d(d_channel + 0.5, d_out + relief);
    on_face(0, d_out) translate([0, 0, -band_wall - 1]) linear_extrude(band_wall + relief + 2) union() {
        translate([0, star_z]) star_2d(star_r);
        if (rays) intersection() {
            translate([-fan, 1]) square([2 * fan, H - 1.5]);
            union() for (i = [-3:3]) let(a = -90 + 18 * i, u = [cos(a), sin(a)], v = [-sin(a), cos(a)], c = [0, star_z])
                polygon([c + 0.5 * star_r * u - 0.8 * v, c + 3 * H * u - 0.4 * v,
                         c + 3 * H * u + 0.4 * v, c + 0.5 * star_r * u + 0.8 * v]);
        }
    }
}

module star_2d(r) polygon([for (i = [0:9]) (i % 2 ? 0.4 * r : r) * [cos(90 + 36 * i), sin(90 + 36 * i)]]);

// The logo, logo_depth deep in the band's face at every point of it.
module back_logo() if (logo_width > 0) intersection() {
    linear_extrude(H) ring_2d(d_out - logo_depth, d_out + 1);
    on_face(logo_t, d_out) translate([0, (H - logo_h(logo_width)) / 2, -logo_depth - 1])
        linear_extrude(logo_depth + 2) scale(logo_width / logo_w) translate([0, -logo_r]) logo();
}

// The children, drawn in x (along the band) and y (up), on the band's face at
// t, d off the head line, z out of it.
module on_face(t, d) {
    n = e_nrm(t);
    p = e_pt(t, d);
    multmatrix([[-n[1], 0, n[0], p[0]], [n[0], 0, n[1], p[1]], [0, 1, 0, 0], [0, 0, 0, 1]]) children();
}

module ring_2d(d1, d2) difference() {
    offset(delta = d2) line_2d();
    offset(delta = d1) line_2d();
}

module line_2d() polygon([for (i = [0:n_table - 1]) e_pt(i * 360 / n_table)]);

// A closed ring through the stations ts: at station i the cross-section
// profiles[i], [offset, z] counter-clockwise, stands across the curve.
module sweep(ts, profiles) {
    n = len(ts);
    m = len(profiles[0]);
    polyhedron(
        points = [for (i = [0:n - 1], p = profiles[i]) let(q = e_pt(ts[i], p[0])) [q[0], q[1], p[1]]],
        faces = [for (i = [0:n - 1], j = [0:m - 1]) let(i1 = (i + 1) % n, j1 = (j + 1) % m)
                     each [[i * m + j, i * m + j1, i1 * m + j1], [i * m + j, i1 * m + j1, i1 * m + j]]],
        convexity = 10);
}

module candle() revolve([[r_cbore, 0], [r_candle - 0.4, 0], [r_candle, 0.4], [r_candle, candle_height - 0.6],
                         [r_candle - 0.6, candle_height], [r_cbore, candle_height]]);

// The flame, z = 0 on the candle's top: the spigot below, the foot widening at
// 45 degrees, then narrowing to its tip; hollow inside.
module flame() {
    n = 24;
    outside = [for (i = [0:n]) let(z = z_wide + (flame_height - z_wide) * i / n) [flame_r(z), z]];
    hollow = [for (i = [n:-1:0]) let(z = 0.35 + (z_hollow - 0.35) * i / n)
                  [max(0, min(spigot_id / 2 + z - 0.35, flame_r(z) - flame_wall)), z]];
    revolve(concat([[spigot_id / 2, -spigot_length], [r_spigot, -spigot_length], [r_spigot, 0]],
                   outside, hollow));
}

// A solid of revolution of the profile [r, z], counter-clockwise; points on
// the axis are one vertex each, so the mesh has no triangles without area.
module revolve(profile) {
    n = $fn;
    m = len(profile);
    on_axis = [for (p = profile) p[0] < 1e-6];
    idx = [for (j = 0, k = 0; j < m; k = k + (on_axis[j] ? 1 : n), j = j + 1) k];
    function at(j, i) = idx[j] + (on_axis[j] ? 0 : i % n);
    polyhedron(
        points = [for (j = [0:m - 1]) each (on_axis[j] ? [[0, 0, profile[j][1]]]
                     : [for (i = [0:n - 1]) [profile[j][0] * cos(360 * i / n), profile[j][0] * sin(360 * i / n), profile[j][1]]])],
        faces = [for (j = [0:m - 1], i = [0:n - 1]) let(j1 = (j + 1) % m) if (!(on_axis[j] && on_axis[j1]))
                     on_axis[j] ? [at(j, i), at(j1, i), at(j1, i + 1)]
                     : on_axis[j1] ? [at(j, i), at(j1, i), at(j, i + 1)]
                     : [at(j, i), at(j1, i), at(j1, i + 1), at(j, i + 1)]],
        convexity = 10);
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
