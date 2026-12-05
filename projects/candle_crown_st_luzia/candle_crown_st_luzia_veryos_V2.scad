// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V2. A St. Lucia crown made to measure, for real candles: a band round the
// head with candle holders on its outside, and a wax screen screwed onto each
// holder. The band is an ellipse of the head's proportions, head_length :
// head_width, scaled so that it goes round head_circumference, plus ease.
// Parts:
// - band: the crown's ring, PLA, with the candle holders. Each holder is a cup
//   with a floor and fins inside, which press into the candle's wax and hold
//   it; above the band it carries an external thread, 45 degree flanks as
//   fdm_optimized_screws, with a collar below it as the screen's stop. In
//   front a star with rays between two candles; inside a channel under a lip
//   that holds the liner.
// - liner: TPU in the band's channel, a strip with fins towards the head. The
//   fins bend, so the crown holds on a head that is not quite the ellipse, and
//   grips. liner = fused prints it in place with the band, TPU on PLA, on a
//   printer that prints both in one print (a toolchanger); separate prints it
//   alone, to be pressed into the channel behind the lips; none leaves liner
//   and channel out, the band's PLA is on the head.
// - screen: one per candle, a funnel round the candle that catches the
//   dripping wax, on a hub with the internal thread: screwed down onto the
//   holder until it sits on the collar.
// - candles, flames: the real candles in their holders, for the view only;
//   not printed.
// Print everything standing as it is here: the band on its lower edge, the
// liner on its lower edge, the screen on its hub. The funnel rises at 45
// degrees, nothing needs support. The VeryOS logo stands out of the band's
// back between two candles and out of each screen's hub under its funnel;
// the liner has no room for it.
// Origin: the middle of the band's underside. +x is the front (the forehead),
// the head's length lies along x, its width along y.
//
// Real flames on a printed crown: PLA softens at about 60 degrees. Burn the
// candles only while someone watches, never down to the screens.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "assembly"; // [assembly:Crown as worn on a dummy head,band:Band with the candle holders as it prints,liner:Liner as it prints (liner = separate),screen:Wax screen standing on its hub as it prints,candles:Real candles in the holders (not printed),flames:Their flames (not printed)]
// The bodies of one filament, to export them one by one: pla is band and
// screens (filament 1), tpu the liner (filament 2). all gives each part whole.
material = "all"; // [all,pla,tpu]

/* [Head] */
// Round the head where the crown sits, above the eyebrows and the ears,
// measured with a tape.
head_circumference = 570; // [400:1:680]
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
// Of the real candles: 22 for a common dinner candle.
candle_d = 22; // [12:0.5:35]
// Above the holder's floor; for the view only.
candle_height = 150; // [50:1:300]
// star: a star between the two front candles. candle: a candle in front.
front = "star"; // [star:Star between two candles,candle:Candle in front]

/* [Holders] */
// Of the holder's wall round the candle, under its thread.
holder_wall = 0.8; // [0.6:0.2:3]
// Fins inside each holder, which the candle is pushed between.
holder_fins = 8; // [3:1:16]
// From thread crest to thread crest. Its flanks stand at 45 degrees.
thread_pitch = 2; // [1:0.5:3]
// Of the thread above the band, and of the screen's hub.
thread_length = 8; // [4:1:20]

/* [Wax screen] */
// Across the funnel's rim.
screen_d = 50; // [30:1:100]
// Of the funnel, across its slope, and of the hub round the thread.
screen_wall = 0.8; // [0.4:0.2:2]

/* [Band] */
band_height = 30; // [16:1:60]
// Of the band behind the channel; with liner = none the whole band.
band_wall = 0.8; // [0.4:0.2:4]
// Tip to tip. Made smaller where the holders leave no room.
star_size = 32; // [10:1:60]
// Rays from the star down the band.
rays = true;
// How far star, rays and logos stand off their faces.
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
// Diameter clearance of the candle in the holder's bore, between the fins.
holder_clearance = 1.0; // [0:0.1:3]
// How far the fins reach into the candle, on its diameter: they press into
// the wax. Raise it if a candle wobbles, lower it if it does not go in.
holder_grip = 0.6; // [0:0.1:2]
// Radial gap between the holder's thread and the screen's, as the nuts of
// fdm_optimized_screws.
thread_clearance = 0.25; // [0.1:0.05:0.6]

/* [Hidden] */
eps = 0.01;
$fn = 64;
H = band_height;
b_liner = liner != "none";
gap = liner == "separate" ? liner_gap : 0;
// The lip over the channel's top: its reach over the liner's strip and its
// height above the 45 degree slope under it. A separate liner gets a lip of
// lip_h at the bottom too.
lip = 1.0;
lip_h = 1.2;
holder_floor = 1.2;
// Of the fins in the holder at the wall; they taper to half at the tip.
holder_fin_width = 1.2;
// The flames in the view.
flame_length = 1.4 * candle_d;
// Longest step between two stations along the band.
station_step = 3;
n_table = 720;
band_colour = "#1F5A32";
liner_colour = "#3A3A3A";
candle_colour = "#8E1F2F";
flame_colour = "#FFC94A";
// What one crown needs, each part in its print orientation: read by the 3MF
// webapps (webapp/ here and projects/scad_to_3mf_webapp).
pieces = concat([["band", 1]], liner == "separate" ? [["liner", 1]] : [], [["screen", candle_count]]);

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
// the bed and is cut there, with the holders, in one cut.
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

// A holder, from the candle outwards: its bore, the fins' tips, the thread's
// root and crest, the screen's thread and its hub. Below the thread the holder
// has the hub's radius in a collar, the screen's stop, and holder_wall under
// the collar.
r_bore = (candle_d + holder_clearance) / 2;
r_grip = (candle_d - holder_grip) / 2;
r_root = r_bore + holder_wall;
r_crest = r_root + 0.4 * thread_pitch;
r_nut = r_crest + thread_clearance;
r_hub = r_nut + screen_wall;
holder_top = H + thread_length;
collar_h = 1.2;
// Holders on a curve outside the band, evenly along it: with a star in front
// the first one half a step from the front. Each cup's wall runs 0.4 into the
// band's.
d_socket = d_out + r_root - 0.4;
table_socket = arc_table(d_socket);
p_socket = table_socket[n_table][0];
off = front == "star" ? 0.5 : 0;
socket_t = [for (k = [0:candle_count - 1]) lookup((k + off) / candle_count * p_socket, table_socket)];
// Free along the band's face between two holders.
free = (p0 + 2 * PI * d_out) / candle_count - 2 * r_hub;

// The screen, z = 0 at its hub's foot: the funnel's top rises at 45 degrees
// from just above the hub's top, its underside screen_wall below it, across
// the slope. It starts inside the hub's wall, so that the two cross.
r_out = screen_d / 2;
t_screen = screen_wall * sqrt(2);
function screen_top(r) = thread_length + 0.3 + r - r_hub;
r_screen_in = r_nut + min(0.3, screen_wall / 2);

// The star's outer radius, smaller where the holders leave no room; its centre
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

// The band's logo in the gap nearest to the back, as large as the gap and the
// band let it be; the screen's on its hub, between the bed and the funnel.
logo_k = max(0, min(candle_count - 1, round(candle_count / 2 - 0.5 - off)));
logo_t = lookup((logo_k + 0.5 + off) / candle_count * p_socket, table_socket);
logo_width = let(w = min(12, free - 4, (H - 6) * logo_w / (2 * logo_r))) w >= 6 ? w : 0;
z_hub_free = screen_top(r_hub) - t_screen;
screen_logo_width = let(w = min(10, (z_hub_free - 1.4) * logo_w / (2 * logo_r))) w >= 5 ? w : 0;

// The head behind the crown in the assembly: an ellipsoid whose widest
// section is head_circumference. The crown sits where the head is as wide as
// its fins: a crown smaller than the head sits above that section.
q_fit = (head_circumference + ease) / head_circumference;
head_c = 0.55 * head_length;
head_rise = q_fit < 1 ? head_c * sqrt(1 - q_fit * q_fit) : 0;

// How far each screen's underside stays off that head, from the hub to the
// rim on the side towards the head, measured from the head's axis; hair not
// counted.
function head_gap(t, r) = let(
    p = e_pt(t, d_socket - r),
    zh = holder_top + screen_top(r) - thread_length - t_screen - z_liner0 + head_rise,
    s = abs(zh) < head_c ? sqrt(1 - pow(zh / head_c, 2)) : 0,
    f = norm([p[0] / (a0 / q_fit), p[1] / (b0 / q_fit)]))
    f > 0 ? norm(p) * (1 - s / f) : 0;
screen_head_gap = min([for (t = socket_t, i = [0:10]) head_gap(t, r_hub + (r_out - r_hub) * i / 10)]);

assert(head_width <= head_length, "head_width is larger than head_length: measure across the ears and from the forehead to the back.");
assert(free >= 2, str("The holders touch: lower candle_count or candle_d. Free between two: ", free));
assert(p_socket / candle_count >= screen_d + 2, str("The wax screens touch: lower screen_d to ", floor(p_socket / candle_count - 2), " or candle_count."));
assert(r_out >= r_hub + 3, str("screen_d is smaller than the hub: at least ", ceil(2 * (r_hub + 3))));
assert(r_grip < r_bore, "holder_grip must be more than -holder_clearance.");

echo(str("Head line (fin tips) ", round(2 * a0 * 10) / 10, " x ", round(2 * b0 * 10) / 10, ", perimeter ", round(p0)));
echo(str("Holders: bore ", 2 * r_bore, ", fins to ", 2 * r_grip, ", thread ", round(2 * r_crest * 10) / 10, " x ", thread_pitch,
         "; screens ", screen_d, " across, ", round(screen_top(r_out) * 10) / 10, " high"));
echo(screen_head_gap < 0 ? str("Warning: the wax screens reach ", round(-screen_head_gap), " mm into the head: lower screen_d.")
     : screen_head_gap < 5 ? str("Warning: the wax screens come within ", round(screen_head_gap), " mm of the head, hair not counted: lower screen_d.")
     : str("The wax screens stay ", round(screen_head_gap), " mm off the head, hair not counted."));
// For the webapp: the head line's length and width, where the fins start,
// how far the crown sits above the widest section of the head, the head's
// height above it.
echo(crown = [2 * a0, 2 * b0, z_liner0, head_rise, head_c]);

// Origin from rendered_parts and the apps: each part as it prints.
if (part == "assembly") assembly();
else if (part == "band") band();
else if (part == "liner") { if (liner == "separate" && shows("tpu")) translate([0, 0, -z_liner0]) liner_ring(); }
else if (part == "screen") { if (shows("pla")) screen(); }
else if (part == "candles") candles();
else if (part == "flames") flames();

function shows(m) = material == "all" || material == m;

module assembly() {
    band();
    if (liner == "separate" && shows("tpu")) color(liner_colour) liner_ring();
    if (shows("pla")) color(band_colour) for (t = socket_t) translate(concat(e_pt(t, d_socket), [H])) screen();
    if ($preview && material == "all") {
        candles();
        flames();
        %translate([0, 0, z_liner0 - head_rise]) scale([a0 / q_fit, b0 / q_fit, head_c]) sphere(r = 1, $fn = 96);
    }
}

// The band in its filament; a fused liner is the band's TPU.
module band() {
    if (shows("pla")) color(band_colour) band_pla();
    if (liner == "fused" && shows("tpu")) color(liner_colour) liner_ring();
}

module band_pla() difference() {
    union() {
        sweep([for (st = stations) st[0]], [for (st = stations) band_profile]);
        for (t = socket_t) translate(concat(e_pt(t, d_socket), [0])) holder();
        front_relief();
        back_logo();
    }
    // the bed, for all of them in one cut
    translate([-1000, -1000, -10]) cube([2000, 2000, 10]);
    for (t = socket_t) translate(concat(e_pt(t, d_socket), [0])) holder_cut();
}

// A holder's outside, z = 0 on the bed: a cup of holder_wall widening at 45
// degrees into the collar, the thread on top of it. It starts 1 below the bed.
module holder() {
    z_collar = H - collar_h;
    revolve([[0, -1], [r_root, -1], [r_root, z_collar - (r_hub - r_root)], [r_hub, z_collar], [r_hub, H], [0, H]]);
    // from inside the collar; its crests cut back at 45 degrees at the top
    intersection() {
        translate([0, 0, H - 1]) threaded_rod(2 * r_crest, thread_length + 1, thread_pitch);
        translate([0, 0, H - 2]) cylinder(r1 = r_root + thread_length + 2, r2 = r_root, h = thread_length + 2);
    }
}

// The candle's bore with its fins, from the floor up, and a lead-in at the top
// that the fins run out in.
module holder_cut() {
    translate([0, 0, holder_floor]) linear_extrude(holder_top) difference() {
        circle(r = r_bore);
        union() for (i = [0:holder_fins - 1]) rotate(360 * i / holder_fins + 180 / holder_fins)
            polygon([[r_bore + 0.1, -holder_fin_width / 2], [r_bore + 0.1, holder_fin_width / 2],
                     [r_grip, holder_fin_width / 4], [r_grip, -holder_fin_width / 4]]);
    }
    // from inside the fins, 2 deep per 1 wider, to 0.2 beyond the bore at the
    // top, and turned half a facet, so that its edges cross the bore's instead
    // of meeting them
    lead = r_bore + 0.2 - (r_grip - 0.1);
    translate([0, 0, holder_top - 2 * lead]) rotate(180 / $fn)
        cylinder(r1 = r_grip - 0.1, r2 = r_bore + 0.2 + 0.5, h = 2 * lead + 1);
}

// The wax screen, z = 0 on its hub's foot: hub and funnel, the hub's thread
// with lead-ins at both ends, the logo on the hub under the funnel.
module screen() difference() {
    union() {
        cylinder(r = r_hub, h = thread_length);
        rotate(180 / $fn) revolve([[r_screen_in, screen_top(r_screen_in) - t_screen], [r_out, screen_top(r_out) - t_screen],
                                   [r_out, screen_top(r_out)], [r_screen_in, screen_top(r_screen_in)]]);
        screen_logo();
    }
    translate([0, 0, -thread_pitch]) threaded_rod(2 * r_nut, thread_length + 2 * thread_pitch, thread_pitch);
    translate([0, 0, -1]) cylinder(r1 = r_nut + 1, r2 = r_nut - 1, h = 2);
    translate([0, 0, thread_length - 1]) cylinder(r1 = r_nut - 1, r2 = r_nut + 1, h = 2);
}

module screen_logo() if (screen_logo_width > 0) intersection() {
    difference() {
        cylinder(r = r_hub + relief * 0.6, h = z_hub_free);
        translate([0, 0, -1]) cylinder(r = r_hub - 0.3, h = z_hub_free + 2);
    }
    multmatrix([[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]])
        translate([0, (z_hub_free - logo_h(screen_logo_width)) / 2 + 0.2, r_hub - 1])
            linear_extrude(relief + 2) scale(screen_logo_width / logo_w) translate([0, -logo_r]) logo();
}

// The real candles in their holders, and their flames, for the view.
module candles() color(candle_colour) for (t = socket_t)
    translate(concat(e_pt(t, d_socket), [holder_floor])) cylinder(d = candle_d, h = candle_height);

module flames() color(flame_colour) for (t = socket_t)
    translate(concat(e_pt(t, d_socket), [holder_floor + candle_height + 2]))
        revolve(concat([[0, 0]], [for (i = [1:15]) let(u = i / 16) [0.22 * candle_d * pow(sin(180 * u), 0.8) * (1 - 0.35 * u), u * flame_length]],
                       [[0, flame_length]]));

module liner_ring() sweep([for (st = stations) st[0]], [for (st = stations) liner_profile(st[1])]);

// Star and rays standing relief off the band's face, following its curve. The
// star's top arm rises above the band as a plate.
module front_relief() if (star_r > 0) intersection() {
    linear_extrude(H + 2 * star_r) ring_2d(d_out - min(0.5, band_wall / 2), d_out + relief);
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

// The logo standing 0.6 × relief off the band's face, following its curve.
module back_logo() if (logo_width > 0) intersection() {
    translate([0, 0, 1]) linear_extrude(H - 2) ring_2d(d_out - min(0.5, band_wall / 2), d_out + relief * 0.6);
    on_face(logo_t, d_out) translate([0, (H - logo_h(logo_width)) / 2, -band_wall])
        linear_extrude(band_wall + relief + 1) scale(logo_width / logo_w) translate([0, -logo_r]) logo();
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

// Threaded rod of major diameter d from z = 0 to h, as in fdm_optimized_screws
// (taken from motor_train V1). render() keeps the preview working with this
// many threads.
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
