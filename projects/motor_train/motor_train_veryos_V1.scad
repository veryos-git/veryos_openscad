// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// V1. A small locomotive, a shunter, around Bambu Lab's Rechargeable Power
// Kit (ZC003), the kit of rechargable_motor_power_kit_turntable: an N20 gear
// motor, a 500 mAh LiPo battery and a board with a USB-C socket and a push
// switch. The motor lies under the hood, a printed worm on its shaft turns a
// gear on the front axle: press the switch at the back and the train runs.
// Eight printed parts, the wheel four times, the axle twice, nothing else:
// - frame: everything is built into it, from above. In front a block with
//   the bore for the driven axle and a well for the gear, open to below, and
//   before it a tower with the thread for the screw. Behind the block the
//   motor's pocket, as the turntable's, at the train's right, and beside it
//   a slot in which the battery stands on its long edge. At the back the
//   board's seat, as the turntable's, above the rear axle, before a low
//   panel with two posts. Its floor is as large as the body.
// - body: hood, cab and the walls down to the frame's floor, dropped over
//   the frame from above and pushed forward: a bead inside its back wall
//   goes into a groove in the frame's panel; the back wall has the openings
//   for the USB-C plug, the switch and the charging light. Under its roof a
//   stop lies over the motor, where the worm's push lifts it, and one over
//   the battery. Slots in its walls let it pass the axles with the wheels on.
// - screw: 5 mm, as fdm_optimized_screws, through the chimney's foot on the
//   hood into the frame's tower: its head is the chimney's top. It prints
//   lying, with its underside cut off.
// - axle: a rod with a flat all along, which it prints lying on. It turns in
//   the frame's bores; gear and wheels have its D-shaped bore.
// - wheel: pushed onto the axle's ends, outside the body. Five holes and a
//   blind spot, a counterweight, with the logo on its inner face.
// - gear: on the front axle, in the frame's well, under the worm. One turn
//   of the worm moves it one tooth: the wheels turn at motor_rpm / teeth.
// - worm: pushed onto the motor's D-shaft. The turntable's worm (V6), the
//   same part; a printed one can be used.
// - cap: pushed onto the tip of the switch's plunger from outside, through
//   the body's back wall and the frame's panel.
//
// Print frame and body standing, the wheels on their outer faces, the gear
// lying, the worm standing on its closed end, axles and screw lying, the cap
// on its face. No overhang is steeper than 45 degrees and no bridge longer
// than 9, the body's ceilings; nothing needs support. The VeryOS logo is
// engraved in the frame's underside, in the back of the cab, in the wheels'
// inner faces, in the worm's closed end and in the cap's face; gear, axle
// and screw have no room for it.
// Origin: on the frame's underside, under the front axle. +x is the train's
// front, the ground is ground_clearance below.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "print_layout"; // [print_layout:All parts on the bed,assembly:Assembly,open:Assembly without the body,section:Assembly cut in half lengthwise,frame:Frame,body:Body,wheel:Wheel on its outer face as it prints,axle:Axle lying as it prints,gear:Gear lying as it prints,worm:Worm standing as it prints,screw:Screw lying as it prints,cap:Cap on its face as it prints]

/* [Train] */
// Of all four wheels. Larger is faster; the script echoes the speed.
wheel_d = 30;
// Of the gear on the front axle: the wheels turn at motor_rpm / teeth.
// Fewer is faster.
teeth = 14;
// Between the frame's underside and the ground, up to a layer less.
ground_clearance = 5;
// The motor's direction is set by the kit's plugs. If the train runs
// backwards, print worm and gear again with this on: a left-handed worm.
reverse = false;

/* [Gear] */
// The motor's speed, as Bambu Lab states it for the kit. It drops with the
// load and with the battery's charge.
motor_rpm = 500;
// From tooth to tooth, and the worm's pitch.
tooth_pitch = 2.5;
// Play between the worm's thread and the teeth, along the gear's rim.
backlash = 0.35;
// Gap between the worm's crest and the bottom of the teeth.
tip_clearance = 0.25;
gear_width = 6;

/* [Kit] */
// All from the CAD model in rechargable_motor_power_kit_turntable.
// The N20 motor: across its round sides and across its flats.
motor_width = 12;
motor_flats = 10;
gearbox_length = 9;
can_length = 15;
// Around the shaft on the gearbox's face.
boss_d = 4;
boss_length = 0.85;
shaft_d = 3;
// Across the shaft's flat.
shaft_flat = 2.7;
// From the gearbox's face to the tip, and the flat from the tip.
shaft_length = 10;
flat_length = 6;
// The board: from the edge with the USB-C socket to the edge with the plugs,
// and along those edges.
board_length = 25.2;
board_width = 25;
board_thickness = 1.2;
// The battery: from the end with the wire to the other, across, and thick.
battery_length = 25.6;
battery_width = 24.5;
battery_thickness = 8.8;
// The tip of the switch's plunger: across, high, long, and its end beyond
// the board's edge.
tip_width = 2.5;
tip_height = 2;
tip_length = 2.5;
tip_reach = 4.4;

/* [Fits] */
// Diameter clearance of the motor's shaft in the worm.
shaft_clearance = 0.2;
// Diameter clearance of the axles in the frame's bores, where they turn.
bearing_clearance = 0.4;
// Diameter clearance of the axle in the wheels. They hold by friction:
// lower it if a wheel is loose, raise it if it does not go on.
wheel_clearance = 0.1;
// Diameter clearance of the axle in the gear, which only has to slide on.
gear_clearance = 0.2;
// Radial gap between the screw and the thread in the frame, all of it in
// the thread, as the nuts of fdm_optimized_screws.
thread_clearance = 0.25;
// Added to the tip's width and height in the cap's socket. The cap holds by
// friction: lower it if the cap is loose, raise it if it does not go on.
cap_clearance = 0.1;
// Between the frame and the body's walls, per side.
body_clearance = 0.3;

/* [Frame] */
floor_thickness = 1.6;
// Of the panel behind the board.
wall = 2;
axle_d = 5;

/* [Body] */
// Of the body's walls.
shell = 1.6;
// The cab's roof above the hood's.
cab_rise = 6;
// The chimney's foot above the hood; the screw's head lies on it.
chimney_h = 3;
// The screw that holds the body. 5 is the smallest that has worked in
// fdm_optimized_screws: 4 bends, 3 broke.
screw_d = 5;
// The cap's head stands this far off the body: the switch's travel and the
// board's play in its seat.
cap_travel = 3;

/* [Wheel] */
wheel_width = 5;

/* [Logo] */
// In the frame's underside.
frame_logo_width = 12;
// In the back of the cab, above the openings.
body_logo_width = 12;
// In the wheel's inner face.
wheel_logo_width = 6;
// In the worm's closed end.
worm_logo_width = 7;
// In the cap's face.
cap_logo_width = 6;
logo_depth = 0.6;

/* [Quality] */
$fn = 180;

/* [Hidden] */
eps = 0.01;
layout_gap = 5;
layer = 0.2;
// What one train needs, each part as it prints: read by the 3MF webapp
// (projects/scad_to_3mf_webapp).
pieces = [["frame", 1], ["body", 1], ["wheel", 4], ["axle", 2], ["gear", 1], ["worm", 1], ["screw", 1], ["cap", 1]];
// The worm's angle in the assembly; the wheels follow, the other way with
// reverse. Animation turns the wheels once.
turn = 360 * teeth * $t;
// The next multiple of the layer height, and the one before.
function layers(z) = ceil(z / layer - 1e-6) * layer;
function layers_down(z) = floor(z / layer + 1e-6) * layer;
function polar(r, a) = [r * cos(a), r * sin(a)];

// The gear. The worm's thread is 0.4 x pitch deep with 45 degree flanks and
// a crest 0.1 x pitch wide, as the screws of fdm_optimized_screws; its root
// is the turntable's V6 worm's, 0.8 wider than the motor.
tooth_depth = 0.4 * tooth_pitch;
worm_root_r = motor_flats / 2 + 0.8;
worm_tip_r = worm_root_r + tooth_depth;
worm_pitch_r = worm_root_r + tooth_depth / 2;
lead_angle = atan(tooth_pitch / (2 * PI * worm_pitch_r));
// The gear's teeth are involutes with a 45 degree pressure angle, which fit
// the thread's straight flanks. They end 0.2 off the worm's root and stay
// 0.3 wide at the tip.
pitch_r = teeth * tooth_pitch / (2 * PI);
tooth_thickness = tooth_pitch / 2 - backlash;
addendum = min(tooth_depth / 2 - 0.2, (tooth_thickness - 0.3) / 2);
dedendum = min(tooth_depth / 2 + tip_clearance, (tooth_pitch - tooth_thickness - 0.1) / 2);
tip_r = pitch_r + addendum;
root_r = pitch_r - dedendum;
involute_r = pitch_r * cos(45);
function involute(a) = tan(a) - a * PI / 180;
// Half the angle a tooth takes at radius r, in degrees.
function tooth_half_angle(r) =
    (tooth_thickness / (2 * pitch_r) + involute(45) - involute(acos(involute_r / r))) * 180 / PI;
centre_distance = pitch_r + worm_pitch_r;
// The teeth lean by the worm's lead angle, so they lie along its thread.
gear_twist = (reverse ? 1 : -1) * gear_width * tan(lead_angle) / pitch_r * 180 / PI;
speed = motor_rpm / teeth * PI * wheel_d / 60;

// Heights above the frame's underside. The worm lies above the gear, the
// motor behind it with its flats upright, on a pad whose top is on a layer:
// the axles lie centre_distance below the worm, up to a layer higher than
// ground_clearance asks for.
floor_z = floor_thickness;
motor_bottom_z = layers(wheel_d / 2 - ground_clearance + centre_distance - motor_width / 2);
motor_top_z = motor_bottom_z + motor_width;
axis_z = motor_bottom_z + motor_width / 2;
axle_z = axis_z - centre_distance;
bore_r = (axle_d + bearing_clearance) / 2;
// The share of its diameter cut off the axle's underside as it prints lying.
axle_cut = 0.15;
// The block around the front axle ends 0.6 under the worm.
block_z = layers_down(axis_z - worm_tip_r - 0.6);
// The tab with the hook that holds the motor down.
hook = 0.6;
tab_top_z = motor_top_z + 0.2 + 3 * hook;
// The battery stands on its long edge in a slot with walls this high.
battery_top_z = floor_z + battery_width;
fence_z = floor_z + 10;
// The board lies above the rear axle: 2 of the frame above the bore, and
// 0.4 to the board's underside.
board_z = layers(axle_z + bore_r + 2.4);
board_top_z = board_z + board_thickness;
// The panel's posts end 1 above the wedge that holds the board's back edge.
panel_z = layers(board_top_z + 2.5);

// Lengths along the train, +x to the front, 0 at the front axle, where the
// worm drives the gear.
pocket_wall = 1.2;
worm_length = 10.5;
worm_x0 = -4;
worm_x1 = worm_x0 + worm_length;
// The gearbox's face, behind a wall 1 off the worm, and the motor's rear.
gearbox_x = worm_x0 - 1 - pocket_wall;
motor_x = gearbox_x - gearbox_length - can_length;
pocket_y = motor_flats / 2 + 0.1;
pocket_out_y = pocket_y + pocket_wall;
// The worm's bore from its mouth: round up to 0.4 past where the flat
// starts, D-shaped to 0.3 past the shaft's tip, which the bore's end rests
// on.
bore_depth = gearbox_x + shaft_length + 0.3 - worm_x0;
bore_round = gearbox_x + shaft_length - flat_length + 0.4 - worm_x0;
// The well for the gear, 0.6 around it, in a block from wall to wall.
well_r = tip_r + 0.6;
block_x0 = -well_r - pocket_wall;
// The tower stands 0.8 before the worm's closed end; the screw's thread is
// in its top.
tower_l = 10;
tower_x0 = worm_x1 + 0.8;
tower_x1 = tower_x0 + tower_l;
tower_cx = (tower_x0 + tower_x1) / 2;
// The frame's half width: the board between its two guides.
board_side = board_width / 2 + 0.2;
half_w = board_side + pocket_wall;
// Across the train the motor's pocket lies at the right and the battery's
// slot at the left, 0.4 beside the pocket, so that its tab can bend; the
// two are centred.
slot_w = battery_thickness + 0.6;
motor_y = -(0.4 + slot_w + pocket_wall) / 2;
slot_y0 = motor_y + pocket_out_y + 0.4;
slot_y1 = slot_y0 + slot_w;
// The slot lies behind the block.
slot_x1 = block_x0;
slot_x0 = slot_x1 - battery_length - 0.6;
// The board, in its own frame: x from the front axle to the back, y to the
// train's right. Its plugs lie in the plug_room before it, behind the
// battery.
plug_room = 5.5;
board_x0 = plug_room + 0.3 - slot_x0;
seat_x0 = board_x0 - 1.9;
board_x1 = board_x0 + board_length;
board_cx = (board_x0 + board_x1) / 2;
panel_in = board_x1 + 0.3;
panel_out = panel_in + wall;
// On the board, from its middle along the panel, and above its underside:
// the USB-C socket, the switch's plunger, the charging light (from the
// photo) and the two plugs, the motor's beside the switch.
usb_y = -7.15;
usb_z = 2.8;
switch_y = 7.9;
switch_z = 4.05;
light_y = 1.5;
motor_plug_y = 7.3;
battery_plug_y = -2.15;
// The middle of the plugs' sockets from the board's middle, towards the
// front, and their tops above the board's underside.
socket_x = -8.8;
socket_z = 5;
// The rear axle, behind the ledge under the board's front edge.
wheelbase = ceil(seat_x0 + 3.3 + bore_r + 2.5);
// The tab with a hook over the board's edge, cut out of the guide at the
// train's left, behind the rear axle's block.
board_tab_x = wheelbase + 5.5;
board_tab_w = 6;

// The body. Its walls stand on the frame's floor, body_clearance beside
// the frame. It goes on slide behind its place, where its back wall passes
// the switch's plunger, and is pushed forward.
slide = 2.5;
rear_gap = 0.3;
body_in = half_w + body_clearance;
body_out = body_in + shell;
body_x0 = -panel_out - rear_gap - shell;
body_x1 = tower_x1 + 0.3 + slide + shell;
// Inside, the walls stand upright, then lean in at 45 degrees to a flat
// ceiling 2 x ceiling_half wide, a bridge. The hood's lies on a layer of the
// body, at least 0.6 off the worm and 0.3 off the gearbox's upper edge, the
// battery and the motor's tab.
ceiling_half = 4.5;
lean = body_in - ceiling_half;
ceiling_z = floor_z + layers(max(
    axis_z - body_in - motor_y + (worm_tip_r + 0.6) * sqrt(2) + lean,
    motor_top_z + 0.3 * sqrt(2) - body_in - motor_y + motor_flats / 2 + lean,
    battery_top_z + 0.3 - body_in + slot_y1 + lean,
    tab_top_z + 0.3) - floor_z);
hood_top_z = ceiling_z + shell;
// The cab begins behind the motor.
cab_x = motor_x - 0.8;
cab_ceiling_z = ceiling_z + cab_rise;
cab_top_z = hood_top_z + cab_rise;
// The tower is as wide as the ceiling and ends 0.2 under it, the screw's
// seat on the chimney's foot lies chimney_h above the hood.
tower_w = 2 * ceiling_half;
tower_z = ceiling_z - 0.2;
seat_z = hood_top_z + chimney_h;
chimney_d = 12;
// The stops under the roof's slopes: over the motor's can, 2 behind the
// gearbox, 0.2 off it, and over the battery's upper edge, 0.3 off it. Their
// faces are z = motor_stop + y and z = battery_stop - y.
stop_l = 4;
motor_stop_x = gearbox_x - gearbox_length - 2 - stop_l;
motor_stop = axis_z - motor_y + (motor_width / 2 + 0.2) * sqrt(2);
battery_stop_x = (slot_x0 + slot_x1 - stop_l) / 2;
battery_stop = battery_top_z + slot_y0 + 0.3 + battery_thickness + 0.3 * sqrt(2);
// The bead inside the back wall and the groove in the panel. The bead ends
// before the switch, whose plunger the back wall passes on its way down: in
// the board's frame from bead_y0 to bead_y1.
bead = 1.2;
bead_z = floor_z + 5.6;
bead_y0 = 2.5 - half_w;
bead_y1 = switch_y - 4;

// The screw, as fdm_optimized_screws: pitch, the share of its diameter cut
// off its underside as it prints lying, its hex head across the flats with a
// slot for a screwdriver, the thread's depth in the tower and the screw's
// reach into it.
screw_pitch = 2;
screw_cut = 0.15;
screw_head_width = 9;
screw_head_height = 3;
screw_slot = 1.4;
thread_depth = 8;
screw_length = seat_z - tower_z + 6;

// The wheels run 0.5 off the body on a boss; the axle ends flush with them.
wheel_r = wheel_d / 2;
wheel_gap = 0.5;
wheel_boss = 0.5;
hub_r = 5;
axle_length = 2 * (body_out + wheel_gap + wheel_boss + wheel_width);
// The holes between hub and rim, and the circle they lie on.
hole_d = wheel_r - hub_r - 4.2;
hole_r = hub_r + 1.6 + hole_d / 2;

// The cap, from its face: a head, then a stem with a socket for the
// plunger's tip, 0.2 less deep than the tip is long, so the tip's end
// carries the cap. At rest the head stands cap_travel off the body.
cap_w = 9;
cap_h = 7;
cap_head = 2.4;
// The stem leaves walls of 0.8 around the socket at a cap_clearance of 0.1.
stem_w = tip_width + 1.7;
stem_h = tip_height + 1.7;
socket_depth = tip_length - 0.2;
// The tip's end in the board's frame.
tip_x = board_x1 + tip_reach;
cap_stem = cap_travel - body_x0 - (tip_x - socket_depth);
cap_length = cap_head + cap_stem;

// In the assembly the gear is turned so that a gap between two teeth lies
// on a crest of the worm's thread.
gear_turn = -90 + worm_x1 / pitch_r * 180 / PI;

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
// The middle of the body's logo, between the openings and the cab's roof.
body_logo_z = (board_z + 7.4 + cab_top_z) / 2;

assert(addendum >= 0.15, "tooth_pitch is too small or backlash too large: no tooth left above the pitch circle.");
assert(root_r > involute_r && tooth_half_angle(root_r) < 180 / teeth, "The teeth do not fit; lower backlash.");
assert(root_r >= axle_d / 2 + 1.5, "teeth is too low: nothing left of the gear around the axle.");
assert(block_z >= axle_z + bore_r + 1.2, "teeth is too low: nothing left of the frame between the front axle and the worm.");
assert(axle_z >= bore_r + floor_z + 1, "wheel_d is too small or ground_clearance too large: no room for the axles.");
assert(wheel_d + 1 <= wheelbase, str("wheel_d is too large: the wheels touch. At most ", wheelbase - 1, "."));
assert(hole_d >= 3 && logo_h(wheel_logo_width) <= hole_d && wheel_logo_width <= 2 * hole_r * sin(30),
       "The wheel's logo does not fit between hub and rim; lower wheel_logo_width or raise wheel_d.");
assert(motor_y - worm_tip_r - 0.6 >= -body_in && slot_y1 + pocket_wall <= half_w,
       "Motor and battery do not fit beside each other in the frame.");
assert(norm([frame_logo_width, logo_h(frame_logo_width)]) / 2 <= battery_width / 2,
       "The frame's logo does not fit under the battery; lower frame_logo_width.");
assert(body_logo_width / 2 + 1 <= body_out + cab_ceiling_z - lean - body_logo_z - logo_h(body_logo_width) / 2
       && logo_h(body_logo_width) / 2 + 1 <= body_logo_z - board_z - 7.4,
       "The body's logo does not fit in the back of the cab; lower body_logo_width.");
assert(norm([worm_logo_width, logo_h(worm_logo_width)]) / 2 <= worm_root_r - 0.8,
       "The worm's logo does not fit in its end; lower worm_logo_width.");
assert(cap_logo_width <= cap_w - 2.4 && logo_h(cap_logo_width) <= cap_h - 2.4,
       "The cap's logo does not fit in its face; lower cap_logo_width.");
assert(cap_stem >= socket_depth + 0.6, "cap_travel is too small: nothing left between the cap's socket and its head.");

echo(str(teeth, " teeth: ", motor_rpm / teeth, " rpm at the wheels, ", speed, " mm/s; ", body_x1 - body_x0,
         " long, ", axle_length, " wide, ", cab_top_z + wheel_r - axle_z, " high, ", wheel_r - axle_z,
         " above the ground"));
echo(pieces = pieces);

if (part == "print_layout") print_layout();
else if (part == "assembly") assembly();
else if (part == "open") open();
else if (part == "section") section();
else if (part == "frame") frame();
else if (part == "body") translate([0, 0, -floor_z]) body();
else if (part == "wheel") wheel();
else if (part == "axle") axle_lying();
else if (part == "gear") gear();
else if (part == "worm") worm();
else if (part == "screw") screw_lying();
else if (part == "cap") cap();

// Moves children from the board's frame to their place: its x points to
// the train's back.
module at_board() rotate(180) children();

module open() {
    color("white") frame();
    color("silver") motor();
    color("gold") worm_in_place();
    color("orange") gear_in_place();
    color("seagreen") at_board() board();
    color("lightsteelblue") battery();
    for (x = [0, -wheelbase]) {
        color("gray") axle_in_place(x);
        for (side = [-1, 1]) color("tomato") wheel_in_place(x, side);
    }
    color("tomato") at_board() cap_in_place();
}

module assembly() {
    open();
    color("deepskyblue") body();
    color("gold") screw_in_place();
}

// The assembly cut through the motor; look at it from -y.
module section() {
    color("white") half() frame();
    color("silver") half() motor();
    color("gold") half() worm_in_place();
    color("orange") half() gear_in_place();
    color("seagreen") half() at_board() board();
    color("lightsteelblue") half() battery();
    for (x = [0, -wheelbase]) {
        color("gray") half() axle_in_place(x);
        color("tomato") wheel_in_place(x, 1);
    }
    color("deepskyblue") half() body();
    color("gold") half() screw_in_place();
}

// Cuts away what lies at the motor's right, rendered so it keeps its colour.
module half()
    render() difference() {
        union() { children(); }
        translate([body_x0 - 10, motor_y - 2 * body_out, -wheel_d]) cube([body_x1 - body_x0 + 20, 2 * body_out, 4 * wheel_d]);
    }

// Every part as it prints: frame and body standing, the wheels on their
// outer faces, the gear lying, the worm on its closed end, the axles and the
// screw lying, the cap on its face.
module print_layout() {
    row = body_out + layout_gap;
    frame();
    translate([0, 2 * row, -floor_z]) body();
    translate([body_x0 + wheel_r, -row - wheel_r, 0]) {
        for (i = [0 : 3]) translate([i * (wheel_d + layout_gap), 0, 0]) wheel();
        translate([4 * (wheel_d + layout_gap) - wheel_r, 0, 0]) {
            for (i = [0, 1]) translate([axle_d / 2 + i * (axle_d + layout_gap), 0, 0]) axle_lying();
            translate([2 * (axle_d + layout_gap) + screw_head_width / 2, 0, 0]) screw_lying();
        }
    }
    translate([body_x0 + worm_tip_r, -row - wheel_d - layout_gap - worm_tip_r, 0]) {
        worm();
        translate([worm_tip_r + layout_gap + tip_r, 0, 0]) gear();
        translate([worm_tip_r + 2 * layout_gap + 2 * tip_r + cap_w / 2, 0, 0]) cap();
    }
}

// The floor, as large as the body, and on it from the front: the tower with
// the screw's thread, the block with the front axle's bore and the gear's
// well, a wall before the worm, the motor's pocket with the battery's slot
// beside it, the board's seat with the rear axle's blocks and the panel.
// Everything starts below the bed and is cut off there in one cut.
module frame() {
    difference() {
        union() {
            translate([body_x0, -body_out, -1]) cube([body_x1 - body_x0, 2 * body_out, floor_z + 1]);
            translate([tower_x0, -tower_w / 2, -1]) cube([tower_l, tower_w, tower_z + 1]);
            translate([block_x0, -half_w, -1]) cube([tower_x0 + 1 - block_x0, 2 * half_w, block_z + 1]);
            // keeps the worm on the shaft
            translate([tower_x0, motor_y - 4, -1]) cube([1.6, 8, axis_z + 3]);
            // its tab towards the battery
            translate([0, motor_y, 0]) mirror([0, 1, 0]) motor_pocket();
            // the slot's walls, behind the battery and at the train's left
            translate([slot_x0 - pocket_wall, slot_y0 - 1.4, -1])
                cube([pocket_wall, slot_w + 1.4 + pocket_wall, fence_z + 1]);
            translate([slot_x0 - pocket_wall, slot_y1, -1])
                cube([slot_x1 + 1 - slot_x0 + pocket_wall, pocket_wall, fence_z + 1]);
            at_board() board_seat();
        }
        translate([body_x0 - 1, -body_out - 1, -2]) cube([body_x1 - body_x0 + 2, 2 * body_out + 2, 2]);
        for (x = [0, -wheelbase]) translate([x, 0, axle_z]) rotate([90, 0, 0])
            cylinder(r = bore_r, h = 2 * half_w + 2, center = true, $fn = 48);
        // the well, open to below
        hull() for (z = [axle_z, -2 * well_r]) translate([0, motor_y, z]) rotate([90, 0, 0])
            cylinder(r = well_r, h = gear_width + 0.6, center = true);
        translate([tower_cx, 0, tower_z - thread_depth]) thread_hole(thread_depth);
        at_board() {
            // room for the USB-C plug's grip, which reaches below the board
            translate([panel_in - 0.3, usb_y - 6.5, board_z + usb_z - 3.7]) cube([wall + 1.3, 13, 3.7 - usb_z + 1]);
            // the groove for the body's bead, 0.3 higher than the bead
            rotate([90, 0, 0]) linear_extrude(2 * half_w - 4, center = true) polygon([
                [panel_out + 1, bead_z - bead - 1.3], [panel_out - bead, bead_z - 0.3],
                [panel_out - bead, bead_z + 0.3], [panel_out + 1, bead_z + bead + 1.3]]);
        }
        // Reads from below.
        translate([(slot_x0 + slot_x1) / 2, 0, 0]) rotate([0, 180, 0]) translate([0, 0, 0.2]) logo_cut(frame_logo_width);
    }
}

// As the turntable's, around y = 0. The motor drops in between two walls,
// its flats upright: a pad under it, a wall in front of the gearbox with a
// slot for the shaft, a rib behind the rear beside the terminals, and a tab
// with a hook that snaps over the gearbox. The wall at +y is 1 lower than
// the turntable's: the body's stop passes above it.
module motor_pocket() {
    wall_h = axis_z + 3;
    difference() {
        union() {
            translate([motor_x - 1.8, -pocket_out_y, -1])
                cube([gearbox_x + pocket_wall - motor_x + 1.8, 2 * pocket_out_y, motor_bottom_z + 1]);
            translate([motor_x, pocket_y, -1]) cube([gearbox_x + pocket_wall - motor_x, pocket_wall, wall_h]);
            // along the can
            translate([motor_x - 1.8, -pocket_out_y, -1]) cube([can_length + 1.3, pocket_wall, wall_h + 1]);
            translate([motor_x - 1.8, -pocket_out_y, -1]) cube([1.6, pocket_out_y - 2.5, wall_h + 1]);
            translate([gearbox_x, -pocket_out_y, -1]) cube([pocket_wall, 2 * pocket_out_y, wall_h + 1]);
            // 0.5 off the walls before and behind it, so it can bend
            translate([gearbox_x - gearbox_length + 0.5, 0, 0]) rotate([90, 0, 90])
                linear_extrude(gearbox_length - 1) polygon([
                    [-pocket_out_y, -1], [-pocket_y, -1], [-pocket_y, motor_top_z + 0.2],
                    [hook - pocket_y, motor_top_z + 0.2 + hook], [hook - pocket_y, tab_top_z - hook],
                    [-pocket_y, tab_top_z], [-pocket_out_y, tab_top_z]]);
        }
        // 0.3 around the boss
        translate([gearbox_x - 1, 0, axis_z]) hull() for (z = [0, motor_width])
            translate([0, 0, z]) rotate([0, 90, 0]) cylinder(d = boss_d + 0.6, h = pocket_wall + 2, $fn = 32);
    }
}

// In the board's frame, as the turntable's. Two ledges under the board's
// ends, a guide along each side, two stops before the corners beside the
// plugs, and a wedge on a post of the panel that holds the back edge down:
// the board goes in tilted, back edge first. New: a tab with a hook in the left guide
// snaps over the board's edge, and two blocks under the board carry the
// rear axle.
module board_seat() {
    stop_z = board_top_z + 1;
    translate([board_x1 - 1.4, -half_w, -1]) cube([panel_in - board_x1 + 2.4, 2 * half_w, board_z + 1]);
    translate([seat_x0, -half_w, -1]) cube([3.3, 2 * half_w, board_z + 1]);
    translate([seat_x0, board_side, -1]) cube([panel_in - seat_x0 + 1, pocket_wall, stop_z + 1]);
    difference() {
        translate([seat_x0, -half_w, -1]) cube([panel_in - seat_x0 + 1, pocket_wall, stop_z + 1]);
        // 0.6 before and behind the tab, down to 2 above the floor
        translate([board_tab_x - 0.6, -half_w - 1, floor_z + 2]) cube([board_tab_w + 1.2, pocket_wall + 2, stop_z]);
    }
    translate([board_tab_x, 0, 0]) rotate([90, 0, 90]) linear_extrude(board_tab_w) polygon([
        [-half_w, -1], [-board_side, -1], [-board_side, board_top_z + 0.2],
        [hook - board_side, board_top_z + 0.2 + hook], [hook - board_side, board_top_z + 0.2 + 2 * hook],
        [-board_side, board_top_z + 0.2 + 3 * hook], [-half_w, board_top_z + 0.2 + 3 * hook]]);
    translate([seat_x0, -half_w, -1]) cube([1.6, half_w - 6.3, stop_z + 1]);
    translate([seat_x0, 10.9, -1]) cube([1.6, half_w - 10.9, stop_z + 1]);
    // between the charging light's slit and the switch, 0.4 off the switch
    translate([0, 4.6, 0]) rotate([90, 0, 0]) linear_extrude(1.6) polygon([
        [panel_in + 0.5, board_top_z + 0.1], [panel_in - 0.8, board_top_z + 0.9],
        [panel_in - 0.8, board_top_z + 1.5], [panel_in + 0.5, board_top_z + 1.5]]);
    // The panel: a wall up to the board, which carries the groove for the
    // body's bead, and above it two posts, which stop the board: one between
    // the charging light and the switch, with the wedge, and one beside the
    // switch. The openings themselves are in the body's back wall.
    translate([panel_in, -half_w, -1]) cube([wall, 2 * half_w, board_z + 1]);
    translate([panel_in, light_y + 1.2, -1]) cube([wall, switch_y - stem_w / 2 - 0.6 - light_y - 1.2, panel_z + 1]);
    translate([panel_in, switch_y + stem_w / 2 + 0.6, -1]) cube([wall, half_w - switch_y - stem_w / 2 - 0.6, panel_z + 1]);
    for (m = [0, 1]) mirror([0, m, 0])
        translate([wheelbase - 4, half_w - 5, -1]) cube([8, 5, board_z + 0.6]);
}

// The openings in the body's back wall, along it and above the board's
// underside: for the USB-C plug, wide enough for its grip, for the switch's
// plunger, 0.6 wider than the cap's stem on each side, and the slit that
// shows the charging light.
module panel_openings_2d() {
    translate([usb_y, usb_z]) polygon([[-6.5, -3.7], [6.5, -3.7], [6.5, 1.7], [4.5, 3.7], [-4.5, 3.7], [-6.5, 1.7]]);
    translate([switch_y - stem_w / 2 - 0.6, switch_z - stem_h / 2 - 0.6])
        square([stem_w + 1.2, stem_h / 2 + 0.6 + 2.85]);
    translate([light_y - 1.2, board_thickness + 0.3]) square([2.4, 5]);
}

// The body's inner outline across the train, in y and z, from 5 below its
// rim: upright walls that lean in at 45 degrees to a flat ceiling.
module house_2d(ceiling)
    polygon([[-body_in, floor_z - 5], [body_in, floor_z - 5], [body_in, ceiling - lean],
             [ceiling_half, ceiling], [-ceiling_half, ceiling], [-body_in, ceiling - lean]]);

// Extrudes an outline in y and z along the train from x0 to x1.
module along(x0, x1) translate([x0, 0, 0]) rotate([90, 0, 90]) linear_extrude(x1 - x0) children();

// In its place on the frame, its rim on the frame's floor: hood and cab
// with walls of shell all round, and the chimney's foot. Inside, the stops
// under the roof's slopes and the bead in the back wall stay. Cut out:
// slots for the axles, as wide as the axle and the way the body is pushed
// forward, the cab's windows, the openings of the frame's panel, the
// screw's hole, and the logo in the back of the cab.
module body() {
    cab_mid = (body_x0 + cab_x) / 2;
    difference() {
        union() {
            along(cab_x - 1, body_x1) offset(delta = shell) house_2d(ceiling_z);
            along(body_x0, cab_x) offset(delta = shell) house_2d(cab_ceiling_z);
            translate([tower_cx, 0, hood_top_z - 1]) cylinder(d = chimney_d, h = chimney_h + 1, $fn = 64);
        }
        difference() {
            union() {
                along(cab_x - shell - 1, body_x1 - shell) house_2d(ceiling_z);
                along(body_x0 + shell, cab_x - shell) house_2d(cab_ceiling_z);
            }
            along(motor_stop_x, motor_stop_x + stop_l) polygon([
                [-body_out, motor_stop - body_out], [0, motor_stop], [0, cab_top_z], [-body_out, cab_top_z]]);
            along(battery_stop_x, battery_stop_x + stop_l) polygon([
                [body_out, battery_stop - body_out], [0, battery_stop], [0, cab_top_z], [body_out, cab_top_z]]);
            at_board() translate([0, bead_y1, 0]) rotate([90, 0, 0]) linear_extrude(bead_y1 - bead_y0) polygon([
                [1 - body_x0 - shell, bead_z - bead - 1], [-body_x0 - shell - bead, bead_z],
                [1 - body_x0 - shell, bead_z + bead + 1]]);
        }
        // below the rim
        translate([body_x0 - 1, -body_out - 1, floor_z - 8]) cube([body_x1 - body_x0 + 2, 2 * body_out + 2, 8]);
        for (x = [0, -wheelbase]) translate([x - bore_r - 0.3, -body_out - 1, floor_z - 1])
            cube([2 * bore_r + 0.6 + slide, 2 * body_out + 2, axle_z + bore_r + 0.3 - floor_z + 1]);
        translate([cab_mid - 4.5, -body_out - 1, cab_ceiling_z - lean - 8.5]) cube([9, 2 * body_out + 2, 7]);
        at_board() translate([-body_x0 - shell - 0.5, 0, board_z]) rotate([90, 0, 90])
            linear_extrude(shell + 1) panel_openings_2d();
        translate([tower_cx, 0, tower_z - 1]) cylinder(d = screw_d + 0.6, h = seat_z, $fn = 48);
        // Reads from behind.
        translate([body_x0, 0, body_logo_z]) rotate([90, 0, -90]) logo_cut(body_logo_width);
    }
}

// The axle's section: round with a flat. clearance is added to the
// diameter, for the bores of gear and wheels.
module axle_2d(clearance = 0)
    intersection() {
        circle(d = axle_d + clearance, $fn = 48);
        translate([-axle_d, -axle_d * (0.5 - axle_cut) - clearance / 2]) square(2 * axle_d);
    }

// The axle from z = 0 up. Its ends are not chamfered: lying, a chamfer
// would leave the bed too flat. The bores have the lead-ins.
module axle() linear_extrude(axle_length) axle_2d();

// As it prints: lying along y on its flat.
module axle_lying() translate([0, axle_length / 2, axle_d * (0.5 - axle_cut)]) rotate([90, 0, 0]) axle();

// Moves children from the axle's own frame, z along it, to the axle at x,
// turned with the gear.
module at_axle(x) translate([x, -axle_length / 2, axle_z]) rotate([-90, 0, 0]) rotate(gear_turn + (reverse ? -1 : 1) * turn / teeth) children();

module axle_in_place(x) at_axle(x) axle();

// side: -1 at the train's right, 1 at its left.
module wheel_in_place(x, side)
    at_axle(x) if (side < 0) wheel(); else translate([0, 0, axle_length]) mirror([0, 0, 1]) wheel();

// As it prints, its outer face on the bed: a disc with five holes and a
// blind spot, a counterweight, with the logo in the inner face, and a boss
// around the axle's bore, which the wheel runs on along the body.
module wheel() {
    bore = axle_d + wheel_clearance;
    difference() {
        union() {
            rotate_extrude() polygon([[0, 0], [wheel_r - 0.4, 0], [wheel_r, 0.4], [wheel_r, wheel_width - 0.4],
                                      [wheel_r - 0.4, wheel_width], [0, wheel_width]]);
            translate([0, 0, 1]) cylinder(r = hub_r, h = wheel_width + wheel_boss - 1, $fn = 64);
        }
        translate([0, 0, -1]) linear_extrude(wheel_width + wheel_boss + 2) axle_2d(wheel_clearance);
        // lead-in for the axle, and the same in the first layers; half a
        // corner off the bore's round, so the two cut each other cleanly
        rotate(180 / 48) {
            translate([0, 0, wheel_width + wheel_boss - 0.6]) cylinder(d1 = bore - 0.2, d2 = bore + 1.2, h = 0.7, $fn = 48);
            translate([0, 0, -0.1]) cylinder(d1 = bore + 1, d2 = bore - 0.2, h = 0.6, $fn = 48);
        }
        for (i = [1 : 5]) rotate(60 * i) translate([hole_r, 0, -1]) cylinder(d = hole_d, h = wheel_width + 2, $fn = 48);
        // Its top towards the rim.
        translate([hole_r, 0, wheel_width]) rotate(-90) logo_cut(wheel_logo_width);
    }
}

// As it prints, lying: the teeth, which lean along the worm's thread, around
// the axle's bore with a lead-in at each end. The profile of gear_2d lies at
// half its width.
module gear() {
    bore = axle_d + gear_clearance;
    difference() {
        rotate(gear_twist / 2)
            linear_extrude(gear_width, twist = gear_twist, slices = 2 * gear_width, convexity = 4) gear_2d();
        translate([0, 0, -1]) linear_extrude(gear_width + 2) axle_2d(gear_clearance);
        // lead-ins for the axle, half a corner off the bore's round
        rotate(180 / 48) for (z = [0, gear_width]) translate([0, 0, z]) mirror([0, 0, z > 0 ? 1 : 0])
            translate([0, 0, -0.1]) cylinder(d1 = bore + 1, d2 = bore - 0.2, h = 0.6, $fn = 48);
    }
}

// The gear on the front axle, under the worm.
module gear_in_place() at_axle(0) translate([0, 0, axle_length / 2 + motor_y - gear_width / 2]) gear();

// The gear's teeth, the first on the x axis.
module gear_2d() {
    n = 6;
    radii = [for (i = [0 : n]) root_r + (tip_r - root_r) * i / n];
    polygon([for (t = [0 : teeth - 1]) let(c = t * 360 / teeth) each concat(
        [for (r = radii) polar(r, c - tooth_half_angle(r))],
        [for (i = [n : -1 : 0]) polar(radii[i], c + tooth_half_angle(radii[i]))])]);
}

// Standing on its closed end, as it prints: the thread, chamfered at both
// ends, and the bore for the shaft, D-shaped at the bottom, with the logo in
// the closed end. As the turntable's V6 worm; reverse mirrors its thread.
module worm() {
    flat_y = shaft_flat - shaft_d / 2 + shaft_clearance / 2;
    difference() {
        intersection() {
            scale([1, reverse ? -1 : 1, 1]) threaded_rod(2 * worm_tip_r, worm_length, tooth_pitch);
            rotate_extrude() polygon([[0, 0], [worm_root_r, 0], [worm_tip_r, tooth_depth],
                                      [worm_tip_r, worm_length - tooth_depth], [worm_root_r, worm_length],
                                      [0, worm_length]]);
        }
        translate([0, 0, worm_length - bore_depth]) linear_extrude(bore_depth) intersection() {
            circle(d = shaft_d + shaft_clearance, $fn = 48);
            translate([-shaft_d, -flat_y]) square(2 * shaft_d);
        }
        translate([0, 0, worm_length - bore_round]) cylinder(d = shaft_d + shaft_clearance, h = bore_round + 1, $fn = 48);
        // lead-in for the shaft
        translate([0, 0, worm_length - 0.5]) cylinder(d1 = shaft_d + shaft_clearance, d2 = shaft_d + shaft_clearance + 1.2, h = 0.6, $fn = 48);
        // Reads from below.
        rotate([0, 180, 0]) translate([0, 0, 0.2]) logo_cut(worm_logo_width);
    }
}

// The worm on the shaft.
module worm_in_place() translate([worm_x1, motor_y, axis_z]) rotate([0, -90, 0]) rotate(turn) worm();

// The screw standing on its head: a hex head with a slot for a screwdriver
// in its end face, the thread and a 45 degree chamfer at the tip.
module screw() {
    difference() {
        hex(screw_head_width, screw_head_height);
        translate([-screw_slot / 2, -screw_head_width, -1]) cube([screw_slot, 2 * screw_head_width, screw_slot + 1]);
    }
    translate([0, 0, screw_head_height - eps]) intersection() {
        threaded_rod(screw_d, screw_length + eps, screw_pitch, $fn = 72);
        cylinder(h = screw_length + eps, r1 = screw_d / 2 - 1 + screw_length, r2 = screw_d / 2 - 1);
    }
}

// As it prints: lying along y on a flat of its head, centred on the origin,
// everything below screw_cut x screw_d above the thread's lowest point cut
// off. The cut is the bed. The slot stands upright.
module screw_lying() {
    axis = screw_d * (0.5 - screw_cut);
    length = screw_head_height + screw_length;
    translate([0, -length / 2, axis]) difference() {
        rotate([-90, 0, 0]) union() { screw(); }
        translate([-screw_head_width, -1, -axis - screw_head_width]) cube([2 * screw_head_width, length + 2, screw_head_width]);
    }
}

// The screw in the tower, its head on the chimney's foot, turned so that
// its thread lies in the tower's.
module screw_in_place()
    translate([tower_cx, 0, seat_z + screw_head_height]) rotate(360 * (seat_z - tower_z + thread_depth) / screw_pitch)
        rotate([180, 0, 0]) screw();

// Threaded blind hole for the screw from z = 0 up to h, with a 45 degree
// lead-in at the top.
module thread_hole(h) {
    hole_r = screw_d / 2 + thread_clearance;
    thread_h = 0.4 * screw_pitch;
    threaded_rod(2 * hole_r, h + screw_pitch, screw_pitch, $fn = 72);
    translate([0, 0, h - thread_h]) cylinder(r1 = hole_r - thread_h, r2 = hole_r + 1, h = 1 + thread_h, $fn = 72);
}

// Hex prism with bevelled corners, from z = 0 to h.
module hex(width, h) {
    w = width / 2;
    intersection() {
        cylinder(r = w / cos(30), h = h, $fn = 6);
        rotate_extrude() polygon([[0, 0], [w, 0], [w + 1, 1], [w + 1, h - 1], [w, h], [0, h]]);
    }
}

// The cap as it prints, its face on the bed: the head, its face's edge
// chamfered, and the stem with the socket for the plunger's tip, which has a
// lead-in. The logo is in the face.
module cap() {
    socket = [tip_width + cap_clearance, tip_height + cap_clearance];
    difference() {
        union() {
            hull() {
                linear_extrude(eps) offset(delta = -0.4) cap_2d();
                translate([0, 0, 0.4]) linear_extrude(cap_head - 0.4) cap_2d();
            }
            translate([0, 0, cap_head - eps]) linear_extrude(cap_stem + eps) square([stem_w, stem_h], center = true);
        }
        translate([0, 0, cap_length - socket_depth]) linear_extrude(socket_depth + 1) square(socket, center = true);
        translate([0, 0, cap_length - 0.3])
            linear_extrude(0.3 + eps, scale = [1 + 0.6 / socket[0], 1 + 0.6 / socket[1]]) square(socket, center = true);
        // Reads from below.
        rotate([0, 180, 0]) translate([0, 0, 0.2]) logo_cut(cap_logo_width);
    }
}

// The head's outline, its corners rounded.
module cap_2d() offset(r = 1.5) square([cap_w - 3, cap_h - 3], center = true);

// The cap on the plunger's tip, in the board's frame.
module cap_in_place()
    translate([tip_x + cap_length - socket_depth, switch_y, board_z + switch_z]) rotate([90, 0, -90]) cap();

// The kit's motor in its pocket, simplified: gearbox, can, boss and shaft.
module motor()
    translate([gearbox_x, motor_y, axis_z]) rotate([0, -90, 0]) {
        translate([-motor_width / 2, -motor_flats / 2, 0]) cube([motor_width, motor_flats, gearbox_length]);
        translate([0, 0, gearbox_length]) intersection() {
            cylinder(d = motor_width, h = can_length);
            translate([-motor_width / 2, -motor_flats / 2, 0]) cube([motor_width, motor_flats, can_length]);
        }
        translate([0, 0, -boss_length]) cylinder(d = boss_d, h = boss_length);
        difference() {
            translate([0, 0, -shaft_length]) cylinder(d = shaft_d, h = shaft_length);
            translate([-shaft_d, -shaft_d - shaft_flat + shaft_d / 2, -shaft_length - 1])
                cube([2 * shaft_d, shaft_d, flat_length + 1]);
        }
    }

// The kit's board in the board's frame, simplified: the USB-C socket, the
// switch, its plunger with the collar and the tip, and the two sockets for
// the plugs.
module board() {
    translate([board_x0, -board_width / 2, board_z]) cube([board_length, board_width, board_thickness]);
    translate([board_cx, 0, board_z]) {
        translate([6.7, -11.6, 1.2]) cube([6.9, 8.9, 3.2]);
        translate([6.6, 5, 1.2]) cube([5.4, 5.8, 5.7]);
        translate([12, switch_y - 1.725, switch_z - 1.425]) cube([2.5, 3.45, 2.85]);
        translate([board_length / 2 + tip_reach - tip_length, switch_y - tip_width / 2, switch_z - tip_height / 2])
            cube([tip_length, tip_width, tip_height]);
        for (y = [motor_plug_y, battery_plug_y])
            translate([socket_x - 3, y - 3, board_thickness]) cube([6, 6, socket_z - board_thickness]);
    }
}

// The kit's battery in its slot, on its long edge, the end with the wire at
// the back.
module battery()
    translate([slot_x0 + 0.3, slot_y0 + 0.3, floor_z]) cube([battery_length, battery_thickness, battery_width]);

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
