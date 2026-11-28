// Copyright (C) Jonas Immanuel Frey - Licensed under GPL
// Softbox for a flat cuboid video light. The sizes are parameters; their
// defaults are those for the SmallRig RM 40C (40 W). Continues
// cuboid_video_light_softboxV6 (01_published_or_archived), whose history
// follows below. V7 and V8 were softbox_smallrig_40WV1 and V2 until
// 2026-11-28.
//
// V12: TPU also where the light clamps slide on the rails of frame_top (the
// user's suggestion): their top, where the clamps' feet stand while loose and
// slide, which prints on the bed with the light's seat, and their underside,
// where the hooks pull once the screw is tight, the rail's top 3 layers in
// the print. Both tpu_skin deep, flush: the clamps' fits are V11's. The
// frames' plate gets about 8 filament changes instead of 4. Only frame_top
// changes.
//
// V11: the light clamp screws print lying on a flat of the head again, as up
// to V9, so that the layers run along the shank; V10's TPU pad stays at the
// tip (the user's choice). Lying, the pad is in the screw's lowest 10 mm of
// print layers, which then all hold both filaments: about 50 filament
// changes on the screws' plate, where V10's standing screws needed 1. The
// slicer may support the pad's end chamfer. Everything else is V10's.
//
// V10: TPU where the softbox touches the light and the fabric, for printers
// that print PLA and TPU in one go (the user's suggestion, after V9 worked: the
// light clamp screws' tips in TPU, pla_tpu_mm_example.3mf). PLA on PLA or on
// the light's metal is slippery. material = pla or tpu gives one filament's
// bodies; the webapp in projects/scad_to_3mf_webapp puts each on its filament
// in a 3MF. Every print layer with both filaments costs a filament change, so
// the TPU lies in few layers:
// - screw: a TPU pad at its tip grips the light, so it no longer slides along
//   the plate. The screw prints standing on its head now, the pad is the top
//   of the print: one filament change. Lying, as V9 printed, the tip is in
//   every layer of the screw: the example sliced with its A2L settings needs
//   54 filament changes and 2 h 53 min for one screw.
// - frame_top: the light's seat, the plate's face under the light, is TPU
//   tpu_skin deep. It prints on the bed: changes in those layers only.
// - frame_front: the lips' front faces are TPU tpu_skin deep, where the fabric
//   clamps' beads press the fabric. They print on the bed too.
// light_clamp, fabric_clamp, thumb_screw and the covers are V9's: their
// contact faces stand upright in the print, TPU there would be in every layer.
//
// V9: V8 was printed (problems/v8). The light fits under its clamps, but the
// 38 read from the V7 photo was the light with its magnetic honeycomb grid
// on; without it the light is the data sheet's 32, and V8's 30 long screws
// end just at it. The light clamp screw is now as long as roof, headroom and
// screw_reach together, 36 by default, so it follows the clamp's height. The
// clamps themselves are V8's: light_height 32 with light_headroom 12 is V8's
// 38 with 6.
// New part fabric_clamp, printed 8 times, one on each clothespin lip of
// frame_front, after the user's sketch (problems/v8/image.png): a U over the
// lip with the fabric between. The back jaw has a thread for a thumb_screw,
// the front jaw a spring tongue with a round bead that holds the fabric on
// its own. Tightened, the screw pushes the lip into the bead until the
// tongue rests on the stiff bar in front of it: from there on the screw
// clamps hard and cannot overbend the tongue. The front jaw reaches over the
// frame's rim, which makes the tongue long enough to spring. frame_front and
// its lips are unchanged.
//
// V8: the clamps' roofs are 44 above the plate instead of 37. V7 was printed:
// hooks and rails work, but the SmallRig is about 38 thick, not the 32 of its
// data sheet, and a clamp with its roof at 37 does not go over it
// (problems/v6p2). Only light_clamp changes. With the same screws it holds a
// light from 33 to 42.5 thick.
//
// V7: a new way to hold the light. V6's frame_top had a tower over each end of
// the light with a screw in its roof. Printed for the SmallRig, the screws sat
// 7.5 mm from the light's ends, where only one of them found a hold; a tower
// broke at its roof when its screw was tightened hard; and the part needed a
// lot of support (problems/readme_hgc.md).
// - frame_top is flat: the top plate, the upper cover screw band and, along
//   the two long sides, a rail level with the plate. It prints on the plate's
//   back face without support.
// - light_clamp is a new part, printed twice: a yoke over the light with the
//   screw in its roof and a hook under each rail. It prints lying on its side,
//   so the layers run around the yoke and the screw pulls along them, not
//   across. The hooks pull at the rails right beside the light, so the clamp
//   force runs through the plate only, along its layers.
// - The clamps drop in through the gap in the middle of the rails and slide
//   outwards under them. Their screws sit 22 mm in from the light's ends.
// - Both long wall covers have the cutout of V6's wallcover_tripod; it also
//   makes room for the hooks. The notch in the rim below the tripod thread
//   has a floor that drops outwards at 45 degrees, so the wall over it is no
//   bridge on the bed.
// - The light clamp screws are 30 mm long instead of 19, for the thicker roof.
// frame_front, the wall covers and the thumb screws are V6's.
//
// V6: the frame prints in two separate parts and has no corner pillars. The
// wall covers are screwed to the frame anyway, so they bridge the two parts
// and take over the pillars' job. frame_top holds the top plate, the two light
// clamps and the upper row of cover screws. frame_front holds the front rim,
// the clothespin lips and the lower row of cover screws. The four corner
// pillars and all side wall between the two screw bands are gone. Covers and
// screws are unchanged from V5; the tripod cutout is now as wide as the cover
// screw heads allow.
//
// V5: one big wall cover has a rounded, open cutout at its light-side edge
// for fitting and turning the tripod ballhead. Fit this cover on the -y
// long side, aligned with the existing notch in the frame's top plate.
// The other three covers, frame and screws keep their V4 geometry.
//
// V4: V3 with the screws set to the tested values of fdm_optimized_screws.
// The cover thumb screws are 5 mm with a 2 mm pitch and a 10 mm head, instead
// of 6 mm with a 1.5 mm pitch and a 13 mm head, and all threads have 0.25 mm
// clearance. The light clamp screws stay 12 mm: their wide tip spreads the
// pressure on the light. The VeryOS logo is engraved in the outside of the
// big wall covers, and small in the top of one light clamp on the back.
//
// V3: softbox frame for a flat cuboid video light (Ulanzi VL120 RGB). Same
// frame and exchangeable wall covers as V2 (cuboid_video_light_softboxV2.scad):
// each cover spans its whole side face and is held by four printed thumb
// screws threaded straight into the frame wall, two above and two below the
// window.
//
// The fabric clamp ring of V2 is gone. Instead flat lips stick out from the
// front edge: one in the middle of each side and one diagonally from each
// corner. Lay the diffusion fabric over the front opening, pull it taut and
// clip it to the eight lips with clothespins (see clothespin/image.png).
// Without the ring's groove and screws the front rim is narrower, so the
// front opening is bigger than in V2.
//
// Print 2 frame parts, 2 light clamps, 2 screws, 2 wallcover_big,
// 2 wallcover_small, 8 fabric clamps and 24 thumb screws (16 for the covers, 8
// for the fabric clamps). Screw the covers to both frame parts
// before tightening; they hold the two parts together. All threads are
// single-start right-hand with 45 degree flanks.
// Origin: centre of the light's underside; the frame opens towards -z.
//
// Units: mm. No external libraries needed.

/* [View] */
part = "print_layout"; // [print_layout:All parts on bed,assembly:Assembly preview,frame_top:Frame top (print orientation; TPU light seat and rail faces),frame_front:Frame front (print orientation; TPU lip faces on the bed),light_clamp:Light clamp (print orientation),screw:Light clamp screw (lying; TPU tip),fabric_clamp:Fabric clamp (print orientation),thumb_screw:Thumb screw (covers and fabric clamps),wallcover_big:Wall cover big (long sides),wallcover_small:Wall cover small (short sides)]
// The bodies of one filament, to export them one by one: pla is filament 1,
// tpu filament 2. all gives each part whole; the preview shows its TPU in
// red.
material = "all"; // [all,pla,tpu]

/* [TPU] */
// TPU on the light's seat and the clamp rails' faces in frame_top and on the
// lips' front faces in frame_front. A multiple of the layer height.
tpu_skin = 0.6;
// TPU tip of the light clamp screw.
screw_pad = 2;

/* [Video light: SmallRig RM 40C] */
// 128 x 80 x 32 by SmallRig's data sheet. Length and width are those of the
// V6 print the light fits in; with them V6's front frame, covers and thumb
// screws fit.
light_length = 129; // x
light_width = 83;   // y, between the clamps' feet
// The data sheet's 32; the light fits under V8's clamps, whose 30 long screws
// end at 32. Not measured. Only the clamps' height and the screws follow it.
light_height = 32;  // z
// Gap per side between the light and the clamps' feet.
light_side_clearance = 0;
// Extra height under the clamps' roofs; the screws take it up. 12 keeps V8's
// clamps, which also go over the light with its magnetic honeycomb grid on,
// about 38 together by a photo (problems/v6p2).
light_headroom = 12;

/* [Frame] */
// Material around the light at the top of the frame.
light_wall = 4.5;
// How far the top plate reaches under the light, per side.
plate_overlap_x = 13.5;
plate_overlap_y = 7.5;
// General frame thickness: struts and front rim height measured across the
// walls, and the top plate. The thumb screw length follows it.
frame_thickness = 5.5;
// Material left between the thumb screw holes and the inside of the wall or
// the windows.
hole_margin = 0.8;
// Front rim width, measured horizontally.
rail_width = 12;
// From the underside of the light down to the front opening.
softbox_depth = 80;
// Side wall tilt from vertical.
wall_angle = 24;
// Notch in the frame's rim on the -y long side, below the light's 1/4" thread.
side_notch_width = 48.7;
// 45 degree bevel on the frame corners and the lips.
chamfer = 2;

/* [Light clamps] */
// Along the light; the clamp prints lying on its side, so this is its height
// on the bed.
clamp_width = 22;
// Roof above the light; holds the screw thread and takes the bending.
clamp_roof = 18;
// Thickness of the two legs beside the rails.
clamp_leg = 6;
// Height of the hook under the rail.
clamp_hook = 4;
// Height of the foot that stands on the frame top and keeps the light in the
// middle.
clamp_foot = 8;
// Gap between a clamp and the rail it hooks under, per side and above.
clamp_clearance = 0.5;
// How far the clamp rails stick out beyond the frame's top edge on the long
// sides.
clamp_rail_width = 7;
// A multiple of the layer height: the hooks pull at the rails' underside.
clamp_rail_thickness = 5;

/* [Wall covers] */
wallcover_thickness = 2;
// Gap between the lip and the window edges. Below about 1.1 (thickness *
// tan(wall_angle)) the lip's lower edge hits the frame.
wallcover_lip_clearance = 1.2;
// Distance of the thumb screw rows from the cover's top and bottom edges.
wallcover_screw_inset = 8;

/* [Cover cutout] */
// Cutout in the light-side edge of the two long covers: room for the clamps'
// hooks and, on the -y side, for the tripod head. The rails are as long as it.
// 0 uses the widest cutout that still leaves hole_margin between the cutout
// and the top-row cover screw heads. Set a smaller positive value to narrow it.
tripod_cutout_width = 0;
// Depth from the light-side edge, measured along the sloping cover. 15 is the
// V6 print's.
tripod_cutout_depth = 15;
// Rounded inside corners; 0 gives a rectangular cutout.
tripod_cutout_radius = 3;

/* [Logo] */
// The VeryOS logo engraved in the outside of the big wall covers, centred on
// the window, where the lip makes the cover twice as thick.
logo_width = 30;
// The small logo in the frame top's plate, under the light's +x end, and in
// the side of each light clamp.
frame_logo_width = 12;
// Both logos.
logo_depth = 1;

/* [Clothespin lips] */
// Flat tab flush with the front face, one in the middle of each side and one
// at each corner, pointing diagonally outwards. The clothespin's jaws grip it
// from the front and the back.
lip_thickness = 3;
// How far the lip sticks out beyond the frame's outer edge; at the corners
// along the diagonal.
lip_length = 12;
// Across the lip; leaves room to slide the clothespin to either side.
lip_width = 20;

/* [Fabric clamps] */
// One on each clothespin lip, instead of a clothespin. It prints lying on its
// side, so this is its height on the bed. 16 is the lip's straight tip.
fabric_clamp_width = 16;
// Back jaw, which holds the thumb screw's thread, and the roof beyond the
// lip's tip. The thumb screw sticks out thumb_screw_length less this.
fabric_clamp_wall = 4.5;
// Stiff bar in front of the spring tongue; the tongue comes to rest on it.
fabric_clamp_bar = 3;
// Spring tongue in the front jaw, which carries the bead; 3 lines of 0.4.
fabric_clamp_tongue = 1.2;
// Gap between tongue and bar. The tongue's tip, 2 beyond the bead, meets the
// bar when the bead has given about 1.0: room for the press and for 0.7 of
// fabric on both faces of the lip together.
fabric_clamp_slit = 1.2;
// How far the bead reaches into a bare lip: the spring's hold without the
// screw. The fabric adds its thickness.
fabric_clamp_press = 0.3;

/* [Light clamp screw] */
thread_diameter = 12;
thread_pitch = 2;
// Radial gap between all screws and the threads they turn in. 0.25 has little
// play and is safe on printers that are not perfectly calibrated.
thread_clearance = 0.25;
// How far below light_height the screw's tip reaches when its head sits on
// the roof. The shank, thread and TPU pad, is clamp_roof + light_headroom +
// this long.
screw_reach = 6;
screw_head_width = 15; // across flats
screw_head_height = 6;

/* [Thumb screws] */
// 5 mm is the smallest stable size (fdm_optimized_screws).
thumb_thread_diameter = 5;
thumb_thread_pitch = 2;
// 45 degree chamfer at the tip, for an easy start.
thumb_tip_chamfer = 1;
thumb_head_width = 10; // across flats
thumb_head_height = 5;

/* [Screw printing] */
// All screws print lying on a flat of the head, so the layers run along the
// shank and it does not snap between them. This share of the thread diameter
// is cut off their underside, through the shank and the head, which leaves a
// flat they both stand on, so they print without support. 0.1 has printed
// well on the light clamp screw, 0.15 on small screws like the thumb screws.
screw_cut = 0.1;
thumb_screw_cut = 0.15;

/* [Quality] */
$fn = 64;

/* [Hidden] */
eps = 0.01;
tpu_colour = "crimson";
// What one softbox needs, each part in its print orientation: read by the 3MF
// webapp (projects/scad_to_3mf_webapp).
pieces = [["frame_top", 1], ["frame_front", 1], ["light_clamp", 2], ["screw", 2], ["fabric_clamp", 8],
          ["thumb_screw", 24], ["wallcover_big", 2], ["wallcover_small", 2]];
cavity_w = light_width + 2 * light_side_clearance;
cavity_h = light_height + light_headroom;
// Outer half sizes of the frame at its top (z = 0).
top_x = light_length / 2 + light_wall;
top_y = cavity_w / 2 + light_wall;
// Horizontal growth per mm of depth, and the strut thickness measured
// horizontally.
grow = tan(wall_angle);
strut = frame_thickness / cos(wall_angle);
// Outer half sizes at the front rim.
front_half = [top_x, top_y] + [1, 1] * grow * softbox_depth;
opening_half = [light_length / 2 - plate_overlap_x, light_width / 2 - plate_overlap_y];
// Side faces as [rotation about z, half width at the top, distance from the
// centre at the top]. Rotating the +y face by 90 gives the -x face.
side_faces = [[0, top_x, top_y], [180, top_x, top_y], [90, top_y, top_x], [270, top_y, top_x]];
// Positions on a side face are measured along the slope from the frame top.
// Covers end 1 mm above the lips.
cover_bottom_v = (softbox_depth - lip_thickness - 1) / cos(wall_angle);
thumb_hole_r = thumb_thread_diameter / 2 + thread_clearance;
// Depth of the cover screw holes, square to the face.
cover_hole_depth = frame_thickness - hole_margin;
// Threaded shank: wall cover plus hole, 0.5 mm short of the hole's end.
thumb_screw_length = wallcover_thickness + cover_hole_depth - 0.5;
// The wall cover lip and logo stop hole_margin short of the cover screw
// holes. At the top the hole runs downwards into the wall, so its inner end
// decides.
window_top_z = -((wallcover_screw_inset + thumb_hole_r) * cos(wall_angle)
                 + cover_hole_depth * sin(wall_angle) + hole_margin);
window_bottom_z = -(cover_bottom_v - wallcover_screw_inset - thumb_hole_r - hole_margin) * cos(wall_angle);
// The frame is cut at the old window edges. Each part keeps a solid band
// around the whole perimeter for its row of cover screws, and the corner
// pillars between the bands are gone.
frame_split_top = window_top_z;
frame_split_front = window_bottom_z;
// Large enough to clip the whole frame at either split plane.
clip = 2 * front_half.x + softbox_depth;
layout_gap = 4;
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
// Widest tripod cutout that keeps the top-row cover screw heads fully seated.
tripod_cutout_width_max = 2 * (abs(cover_screws(top_x)[0].x)
                               - thumb_head_width / (2 * cos(30))
                               - hole_margin - eps);
tripod_cutout_width_actual = tripod_cutout_width > 0
                             ? tripod_cutout_width
                             : tripod_cutout_width_max;
// The clamp rails start where the notch leaves the rim, at least far enough
// apart for a clamp to drop in between them, and end 1 mm inside the cover
// cutout. The assembly shows the clamps at the outer end of their travel.
clamp_rail_start = max(side_notch_width / 2 + light_wall, clamp_width / 2 + 1);
clamp_rail_end = tripod_cutout_width_actual / 2 - 1;
clamp_x = clamp_rail_end - clamp_width / 2;
// Outer half width of a clamp, across the light.
clamp_half = top_y + clamp_rail_width + clamp_clearance + clamp_leg;
screw_length = clamp_roof + light_headroom + screw_reach;
// The fabric clamp in its lip's plane: u outwards along the lip from the
// frame's outer edge, v from the front face towards the light.
// Room for the fabric between the front jaw and the lip, and around the lip's
// tip.
fc_gap = 1;
fc_bead_r = 2;
fc_front = -(fc_gap + fabric_clamp_tongue + fabric_clamp_slit + fabric_clamp_bar);
fc_back = lip_thickness + fabric_clamp_wall;
fc_roof = lip_length + fc_gap;
// The front jaw reaches over two thirds of the rim, which makes the tongue
// long; the back jaw ends 1.5 short of the cover's lower outer edge.
fc_mouth_front = -2 * rail_width / 3;
fc_mouth_back = wallcover_thickness * cos(wall_angle) - (lip_thickness + 1) * tan(wall_angle) + 1.5;
// Thumb screw and bead, in the middle of the back jaw.
fc_screw = (fc_mouth_back + fc_roof) / 2;
// Where the tongue leaves the bar.
fc_root = fc_mouth_front + 2;

assert(clamp_rail_end - clamp_rail_start >= clamp_width,
       "The rails are shorter than a clamp; narrow side_notch_width or clamp_width.");
assert(clamp_rail_thickness + clamp_clearance + clamp_hook <= tripod_cutout_depth * cos(wall_angle),
       "The clamps' hooks reach below the cover cutout; raise tripod_cutout_depth.");
assert(screw_length > clamp_roof + light_headroom, "The light clamp screws do not reach the light.");
assert(screw_length - screw_pad >= clamp_roof, "The light clamp screw's thread is shorter than the roof; shorten screw_pad.");
assert(thumb_screw_length - fabric_clamp_wall >= fabric_clamp_slit - fabric_clamp_press + 0.5,
       "The thumb screw is too short to press the fabric clamp's tongue onto its bar; thin fabric_clamp_wall.");
assert(opening_half.x > 0 && opening_half.y > 0, "Plate overlap is larger than the light.");
assert(wallcover_lip_clearance >= wallcover_thickness * tan(wall_angle),
       "Wall cover lip would hit the frame; raise wallcover_lip_clearance.");
assert(tripod_cutout_width_actual > 0 &&
       tripod_cutout_width_actual / 2 + hole_margin <
           abs(cover_screws(top_x)[0].x) - thumb_head_width / (2 * cos(30)),
       "Tripod cutout must leave room for the cover screws and their heads.");
assert(tripod_cutout_depth > 0 &&
       tripod_cutout_depth < cover_bottom_v - wallcover_screw_inset - thumb_hole_r - hole_margin,
       "Tripod cutout must leave the front screw row and cover edge intact.");
assert(tripod_cutout_radius >= 0 &&
       tripod_cutout_radius <= min(tripod_cutout_width_actual / 2, tripod_cutout_depth),
       "Tripod corner radius must fit within the cutout width and depth.");

if (part == "print_layout") print_layout();
else if (part == "assembly") assembly();
else if (part == "frame_top") rotate([180, 0, 0]) frame_top();
else if (part == "frame_front") translate([0, 0, softbox_depth]) frame_front();
else if (part == "light_clamp") light_clamp_lying();
else if (part == "screw") screw_lying();
else if (part == "fabric_clamp") fabric_clamp_lying();
else if (part == "thumb_screw") thumb_screw_lying();
else if (part == "wallcover_big") wallcover(top_x, true, true);
else if (part == "wallcover_small") wallcover(top_y);

module assembly() {
    frame();
    // Show the notched -y cover and one short cover, leaving the frame visible.
    for (i = [1, 2]) let(f = side_faces[i]) rotate([0, 0, f[0]]) face_frame(f[2]) {
        color("silver") translate([0, 0, -wallcover_thickness])
            wallcover(f[1], i == 1, i == 1);
        for (p = cover_screws(f[1]))
            color("orange")
                translate([p.x, p.y, -wallcover_thickness - thumb_head_height]) thumb_screw();
    }
    for (s = [-1, 1]) translate([s * clamp_x, 0, 0]) {
        color("lightslategray") light_clamp();
        color("orange")
            translate([0, 0, light_height + screw_length + screw_head_height])
                rotate([180, 0, 0]) screw();
    }
    // Fabric clamps with their bead at rest, the thumb screw's tip on the lip.
    at_lips() {
        color("lightslategray") fabric_clamp();
        color("orange")
            translate([0, fc_screw, lip_thickness + thumb_screw_length + thumb_head_height])
                rotate([180, 0, 0]) thumb_screw();
    }
    %translate([0, 0, light_height / 2])
        cube([light_length, light_width, light_height], center = true);
}

// Every part in its print orientation: the front frame on its front face,
// the top frame on its back face beside it, and the screws and fabric clamps
// inside the front opening. The covers lie in two rows behind, the light
// clamps in front.
module print_layout() {
    g = layout_gap;
    thumb_pitch = thumb_head_width / cos(30) + g;
    big = cover_bottom_half(top_x);
    small = cover_bottom_half(top_y);
    row_half = big + small + g / 2;
    // How far the side and corner lips reach beyond the front frame's sides.
    lip_reach = max(lip_length, (lip_length + lip_width / 2 - chamfer) / sqrt(2));
    // Lay the two frame parts side by side. The top frame is turned 90 degrees
    // so its long side runs along y, which keeps the pair within 300 mm.
    front_reach = front_half.x + lip_reach;
    top_half_x = top_y + max(clamp_rail_width, grow * (-frame_split_top));
    layout_width = 2 * front_reach + g + 2 * top_half_x;
    front_x = front_reach - layout_width / 2;
    top_frame_x = layout_width / 2 - top_half_x;
    translate([front_x, 0, softbox_depth]) frame_front();
    translate([top_frame_x, 0, 0]) rotate([180, 0, 90]) frame_top();
    // Screws lie inside the front frame's opening, the fabric clamps in a
    // column beside each light clamp screw.
    for (i = [0:3], j = [0:5])
        translate([front_x + (i - 1.5) * thumb_pitch,
                   (j - 2.5) * (thumb_head_height + thumb_screw_length + g), 0])
            thumb_screw_lying();
    screw_head_corners = screw_head_width / cos(30);
    screw_x = 2 * thumb_pitch + (g + screw_head_corners) / 2;
    fc_size = [fc_roof + fabric_clamp_wall - fc_mouth_front, fc_back - fc_front];
    for (s = [-1, 1]) {
        translate([front_x + s * screw_x, 0, 0]) screw_lying();
        for (k = [0:3])
            translate([front_x + s * (screw_x + (screw_head_corners + fc_size.x) / 2 + g),
                       (k - 1.5) * (fc_size.y + g), 0])
                fabric_clamp_lying();
    }
    // Covers span y from -cover_bottom_v to 0; one big and one small per row.
    for (k = [0, 1])
        translate([0, front_half.y + lip_reach + g + cover_bottom_v + k * (cover_bottom_v + g), 0]) {
            translate([big - row_half, 0, 0]) wallcover(top_x, true, true);
            translate([row_half - small, 0, 0]) wallcover(top_y);
        }
    // Lying clamps span y from below the hooks to the roof's top.
    for (s = [-1, 1])
        translate([s * (clamp_half + g / 2),
                   -(front_half.y + lip_reach + g + cavity_h + clamp_roof), 0])
            light_clamp_lying();
}

// Both frame parts in place, as the screwed-on covers hold them.
module frame() {
    color("dimgray") frame_top();
    color("gray") frame_front();
}

// Unsplit frame shell: top plate, clamp rails, front rim, lips and all
// cover screw threads. Each printable part is a horizontal slice of it.
module frame_whole() {
    pyramid();
    clamp_rails();
    lips(lip_thickness);
}

// The eight clothespin lips, h thick from the front face towards the light.
module lips(h) {
    for (f = side_faces) rotate([0, 0, f[0]])
        translate([0, f[2] + grow * softbox_depth, -softbox_depth])
            linear_extrude(h) lip_outline(rail_width / 2);
    for (i = [-1, 1], j = [-1, 1])
        translate([i * front_half.x, j * front_half.y, -softbox_depth]) rotate(atan2(j, i) - 90)
            linear_extrude(h) lip_outline(lip_width / 2 + 1);
}

// The children in the chosen material: the first child is the part, the
// second, if there is one, the region of it that is TPU. all gives the part
// whole; its preview shows the TPU in tpu_colour, both pieces rendered, as the
// quick preview colours all of a frame by the TPU's intersection.
module in_material() {
    both = material == "all" && $preview && $children > 1;
    if (both) {
        render(convexity = 40) difference() {
            children(0);
            children(1);
        }
        color(tpu_colour) render(convexity = 40) intersection() {
            children(0);
            children(1);
        }
    }
    if (material == "pla") difference() {
        children(0);
        if ($children > 1) children(1);
    }
    if (material == "tpu" && $children > 1) color(tpu_colour) intersection() {
        children(0);
        children(1);
    }
    if (material == "all" && !both) children(0);
}

// Top part: top plate, clamp rails and the band with the upper row of cover
// screws. It prints on its back face, z = 0, the plate and the rails on the
// bed. The light's seat, the plate's face under the light, and the rails'
// faces the light clamps slide on are TPU.
module frame_top() {
    in_material() {
        intersection() {
            frame_whole();
            translate([-clip, -clip, frame_split_top])
                cube([2 * clip, 2 * clip, 2 * clip]);
        }
        union() {
            translate([-light_length / 2, -light_width / 2, -tpu_skin])
                cube([light_length, light_width, tpu_skin + 1]);
            rail_skins();
        }
    }
}

// The TPU on the rails, on each long side: on top from the light's seat to
// beyond the rails' ends, where the clamps' feet stand, and underneath, where
// the hooks pull, from just beyond the frame's wall, which the hooks' tips
// follow, so that the cut leaves the wall below the rail whole.
module rail_skins() {
    t = clamp_rail_thickness;
    w = clamp_rail_end + 1;
    wall = top_y + grow * (t + 1) + 0.1;
    for (j = [0, 1]) mirror([0, j, 0]) {
        translate([-w, light_width / 2, -tpu_skin])
            cube([2 * w, top_y + clamp_rail_width + 1 - light_width / 2, tpu_skin + 1]);
        translate([-w, wall, -t - 1])
            cube([2 * w, top_y + clamp_rail_width + 1 - wall, 1 + tpu_skin]);
    }
}

// Front part: front rim, clothespin lips and the band with the lower row of
// cover screws. It prints on its front face, like the V5 frame. The lips'
// front faces are TPU: the fabric clamps press the fabric onto them.
module frame_front() {
    in_material() {
        intersection() {
            frame_whole();
            translate([-clip, -clip, -clip])
                cube([2 * clip, 2 * clip, clip + frame_split_front]);
        }
        translate([0, 0, -1]) lips(tpu_skin + 1);
    }
}

// Frustum shell with a top plate the light rests on and a rim around the
// front opening.
module pyramid() {
    difference() {
        frustum(0, softbox_depth, 0, chamfer);
        frustum(frame_thickness, softbox_depth - frame_thickness, strut);
        frustum(softbox_depth - frame_thickness, softbox_depth + 1, rail_width);
        hull() {
            layer(opening_half - [1, 1], 1);
            layer(opening_half + [1, 1] * (frame_thickness + 1), -frame_thickness - 1);
        }
        tripod_notch();
        for (f = side_faces) rotate([0, 0, f[0]]) face_frame(f[2])
            for (p = cover_screws(f[1])) translate([p.x, p.y, 0]) thumb_thread_hole(cover_hole_depth);
        // The small logo in the light's seat, under its +x end. +y is up when
        // the light hangs from its 1/4" thread.
        translate([(opening_half.x + light_length / 2) / 2, 0, -logo_depth])
            linear_extrude(logo_depth + 1)
                scale(frame_logo_width / logo_w) translate([0, -logo_r]) logo();
    }
    tripod_notch_wall();
}

// Rails for the light clamps: the plate's back face continued outwards on the
// two long sides, with a gap in the middle. The hooks pull at the underside;
// its edge at the gap is bevelled as a lead-in.
module clamp_rails() {
    t = clamp_rail_thickness;
    for (i = [0, 1], j = [0, 1]) mirror([i, 0, 0]) mirror([0, j, 0])
        translate([0, top_y + clamp_rail_width, 0]) rotate([90, 0, 0])
            linear_extrude(clamp_rail_width + 1)
                polygon([[clamp_rail_start, 0], [clamp_rail_end, 0], [clamp_rail_end, -t],
                         [clamp_rail_start + 1, -t], [clamp_rail_start, 1 - t]]);
}

// Plan of the notch below the light's 1/4" thread: from the light's -y side
// face, y = 0 here, outwards, widening at 45 degrees. `inside` continues it
// under the light.
module notch_plan(inside = 0) {
    w = side_notch_width / 2;
    r = 2 * top_y;
    polygon([[-w, inside], [w, inside], [w, 0], [w + r, -r], [-w - r, -r], [-w, 0]]);
}

// Half space above a plane that drops outwards at 45 degrees from the plate's
// lower edge at the notch, moved down by `below`.
module notch_floor(below = 0)
    rotate([45, 0, 0]) translate([-clip, -clip, -below]) cube([2 * clip, 2 * clip, clip]);

// Cuts the notch through the plate's thickness, as in V6, and on down to a
// floor that drops outwards at 45 degrees. The frame top prints on its back
// face: the wall over a level floor would be a bridge, this one leans on the
// plate.
module tripod_notch()
    translate([0, -cavity_w / 2, -frame_thickness]) {
        translate([0, 0, -eps]) linear_extrude(frame_thickness + 1) notch_plan();
        intersection() {
            translate([0, 0, -clip]) linear_extrude(clip) notch_plan();
            notch_floor();
        }
    }

// The wall under the notch's floor, light_wall / 2 thick; it closes the frame
// where the notch has cut the side wall away.
module tripod_notch_wall()
    intersection() {
        frustum(0, softbox_depth, 0, chamfer);
        translate([0, -cavity_w / 2, -frame_thickness]) difference() {
            intersection() {
                translate([0, 0, -clip]) linear_extrude(2 * clip) notch_plan(light_wall / 2);
                notch_floor(light_wall / 2);
            }
            notch_floor();
        }
    }

// Yoke over the light with the screw's thread in its roof, a foot on each
// side of the light and a hook under each rail. Drawn in its place on the
// frame with the screw tight, the hooks against the rails; loose, it stands
// clamp_clearance lower, on its feet. The small logo is in the side that
// lies on the bed; +y is up as on the frame top.
module light_clamp() {
    hole_d = thread_diameter + 2 * thread_clearance;
    hole_minor_r = hole_d / 2 - 0.4 * thread_pitch;
    in_material() difference() {
        rotate([90, 0, 90]) linear_extrude(clamp_width, center = true)
            for (m = [0, 1]) mirror([m, 0]) clamp_half_outline();
        translate([0, 0, cavity_h - 1]) threaded_rod(hole_d, clamp_roof + 2, thread_pitch);
        translate([0, 0, cavity_h + clamp_roof - 1])
            cylinder(r1 = hole_minor_r, r2 = hole_minor_r + 2, h = 2);
        translate([logo_depth - clamp_width / 2, cavity_w / 4, cavity_h + frame_logo_width / 2 + 2])
            rotate([0, -90, 0]) linear_extrude(logo_depth + 1)
                scale(frame_logo_width / logo_w) translate([0, -logo_r]) logo();
    }
}

// The clamp on its side, as it prints: the layers run around the yoke.
module light_clamp_lying()
    translate([0, 0, clamp_width / 2]) rotate([0, -90, -90]) light_clamp();

// Half of the clamp's outline: x across the light, y along the frame's z.
// The roof has its full height under the screw's head and half of it at the
// legs: the bending falls off towards them. Its corners are bevelled by the
// leg's thickness, the corner above the foot by half of it.
module clamp_half_outline() {
    c = clamp_clearance;
    b = clamp_leg;
    foot = cavity_w / 2;
    leg = clamp_half - clamp_leg;
    top = cavity_h + clamp_roof;
    shoulder = cavity_h + clamp_roof / 2;
    foot_top = c + clamp_foot;
    hook_top = -clamp_rail_thickness;
    hook_bottom = hook_top - clamp_hook;
    // The hook's tip runs along the frame wall, c away from it.
    tip_top = top_y - grow * hook_top + c;
    tip_bottom = top_y - grow * hook_bottom + c;
    polygon([[-eps, cavity_h], [leg - b, cavity_h], [leg, cavity_h - b],
             [leg, foot_top + b / 2], [leg - b / 2, foot_top], [foot, foot_top],
             [foot, c], [leg, c], [leg, hook_top], [tip_top, hook_top],
             [tip_bottom, hook_bottom], [clamp_half - chamfer, hook_bottom],
             [clamp_half, hook_bottom + chamfer], [clamp_half, shoulder - b],
             [clamp_half - b, shoulder], [screw_head_width, top], [-eps, top]]);
}

// U over a clothespin lip, in the lip's plane as at_lips() places it: x across
// the lip, y outwards along it, z from the front face. The back jaw lies
// against the lip's back face and has the thumb screw's thread; the front
// jaw's tongue presses the fabric onto the lip's front face with its bead,
// drawn at rest. The logo is in the roof's end.
module fabric_clamp() {
    in_material() difference() {
        rotate([90, 0, 90]) linear_extrude(fabric_clamp_width, center = true) fabric_clamp_outline();
        translate([0, fc_screw, fc_back]) rotate([180, 0, 0]) thumb_thread_hole(fabric_clamp_wall + 1);
        translate([0, fc_roof + fabric_clamp_wall - logo_depth, (fc_front + fc_back) / 2])
            rotate([90, 0, 180]) linear_extrude(logo_depth + 1)
                scale(frame_logo_width / logo_w) translate([0, -logo_r]) logo();
    }
}

// The clamp on its side, as it prints, centred on the origin: the layers run
// around the U and along the tongue.
module fabric_clamp_lying()
    translate([-(fc_mouth_front + fc_roof + fabric_clamp_wall) / 2, -(fc_front + fc_back) / 2,
               fabric_clamp_width / 2])
        rotate([0, -90, -90]) fabric_clamp();

// The clamp's outline: x is u, y is v. The front jaw is a bar and, between
// bar and lip, a tongue that leaves the bar at the jaw's inner end and ends
// just past the bead, freed by a slit along its back and around its tip. The
// mouths and the outer corners are bevelled.
module fabric_clamp_outline() {
    t = lip_thickness;
    g = fc_gap;
    c = 1;
    roof_out = fc_roof + fabric_clamp_wall;
    bar_in = -g - fabric_clamp_tongue - fabric_clamp_slit;
    tip = fc_screw + fc_bead_r;
    difference() {
        polygon([[fc_mouth_back + c, t], [fc_roof, t], [fc_roof, -g], [fc_mouth_front + c / 2, -g],
                 [fc_mouth_front, -g - c / 2], [fc_mouth_front, fc_front + c], [fc_mouth_front + c, fc_front],
                 [roof_out - c, fc_front], [roof_out, fc_front + c], [roof_out, fc_back - c],
                 [roof_out - c, fc_back], [fc_mouth_back, fc_back], [fc_mouth_back, t + c]]);
        translate([fc_root, bar_in]) square([tip + fabric_clamp_slit - fc_root, fabric_clamp_slit]);
        translate([tip, bar_in]) square([fabric_clamp_slit, fabric_clamp_slit + fabric_clamp_tongue + 1]);
    }
    // The bead reaches fabric_clamp_press past the lip's front face.
    intersection() {
        translate([fc_screw, fabric_clamp_press - fc_bead_r]) circle(r = fc_bead_r);
        translate([fc_screw - fc_bead_r, -g - eps]) square(2 * fc_bead_r);
    }
}

// Threaded hole for a thumb screw, from z = 0 to `depth`, with a 45 degree
// lead-in at z = 0.
module thumb_thread_hole(depth) {
    thread_h = 0.4 * thumb_thread_pitch;
    translate([0, 0, -1]) {
        threaded_rod(2 * thumb_hole_r, depth + 1, thumb_thread_pitch);
        cylinder(r1 = thumb_hole_r + 1, r2 = thumb_hole_r - thread_h, h = 1 + thread_h);
    }
}

// Light clamp screw, head on z = 0 and shank upwards. Its thread ends
// screw_pad short of the tip in a 45 degree chamfer, 0.5 into the root; the
// rest is a TPU pad as wide as the root, which passes the clamp's thread
// freely and grips the light.
module screw() {
    top = screw_head_height + screw_length;
    r = thread_diameter / 2 - 0.4 * thread_pitch;
    c = 0.5;
    in_material() {
        union() {
            hex_screw(thread_diameter, thread_pitch, screw_length - screw_pad, screw_head_width,
                      screw_head_height, 0.4 * thread_pitch + 0.5);
            // from 1 inside the chamfer: the cut between the materials runs
            // through the pad alone
            translate([0, 0, top - screw_pad - 1]) rotate_extrude()
                polygon([[0, 0], [r, 0], [r, screw_pad + 1 - c], [r - c, screw_pad + 1], [0, screw_pad + 1]]);
        }
        translate([-thread_diameter, -thread_diameter, top - screw_pad])
            cube([2 * thread_diameter, 2 * thread_diameter, screw_pad + 1]);
    }
}

module thumb_screw()
    in_material()
        hex_screw(thumb_thread_diameter, thumb_thread_pitch, thumb_screw_length,
                  thumb_head_width, thumb_head_height, thumb_tip_chamfer);

module screw_lying()
    lying(thread_diameter, screw_length, screw_head_width, screw_head_height, screw_cut) screw();

module thumb_screw_lying()
    lying(thumb_thread_diameter, thumb_screw_length, thumb_head_width, thumb_head_height, thumb_screw_cut)
        thumb_screw();

// Lays a screw (the children, upright as hex_screw makes it) on a flat of its
// head, centred on the origin, and cuts off everything below cut * d above
// the shank's lowest point. The cut is the print bed, z = 0.
module lying(d, length, head_width, head_height, cut) {
    axis_z = d * (0.5 - cut);
    translate([0, -(head_height + length) / 2, axis_z]) difference() {
        rotate([-90, 0, 0]) children();
        translate([-head_width, -1, -axis_z - head_width])
            cube([2 * head_width, head_height + length + 2, head_width]);
    }
}

// Hex head with bevelled corners on z = 0, shank upwards.
module hex_screw(d, pitch, length, head_width, head_height, tip) {
    w = head_width / 2;
    h = head_height;
    intersection() {
        cylinder(r = w / cos(30), h = h, $fn = 6);
        rotate_extrude() polygon([[0, 0], [w, 0], [w + 1, 1], [w + 1, h - 1], [w, h], [0, h]]);
    }
    translate([0, 0, h - eps]) intersection() {
        threaded_rod(d, length + eps, pitch);
        // 45 degree tip chamfer eases the start into the thread.
        cylinder(h = length + eps, r1 = d / 2 - tip + length, r2 = d / 2 - tip);
    }
}

// Printed flat, lip up. The plate covers the whole side face and the lip sits
// inside the window. If with_logo, the VeryOS logo is engraved in the
// outside, the face on the bed, mirrored so it reads correctly from outside.
// with_tripod_cutout opens the light-side edge through both plate and lip.
module wallcover(top_half, with_logo = false, with_tripod_cutout = false) {
    in_material() difference() {
        union() {
            linear_extrude(wallcover_thickness) cover_outline(top_half);
            translate([0, 0, wallcover_thickness - eps])
                linear_extrude(wallcover_thickness + eps)
                    offset(delta = -wallcover_lip_clearance) window_outline(top_half);
        }
        for (p = cover_screws(top_half))
            translate([p.x, p.y, -1]) cylinder(d = thumb_thread_diameter + 0.6, h = wallcover_thickness + 2);
        if (with_tripod_cutout) tripod_cutout();
        if (with_logo)
            translate([0, (window_top_z + window_bottom_z) / (2 * cos(wall_angle)), -1])
                linear_extrude(logo_depth + 1) mirror([1, 0])
                    scale(logo_width / logo_w) translate([0, -logo_r]) logo();
    }
}

// Open U-shaped notch at y = 0. Only the two inside corners are rounded;
// the cutter extends beyond the edge and through the full lip thickness.
module tripod_cutout() {
    w = tripod_cutout_width_actual;
    d = tripod_cutout_depth;
    r = tripod_cutout_radius;
    translate([0, 0, -eps]) linear_extrude(2 * wallcover_thickness + 2 * eps)
        hull() {
            translate([-w / 2, -d + r]) square([w, d - r + eps]);
            if (r > 0)
                for (s = [-1, 1]) translate([s * (w / 2 - r), -d + r]) circle(r = r);
        }
}

// Shapes in a side face's plane: x along the top edge, y up the slope with
// y = 0 at the frame top. top_half is the face's half width at the frame top.

// Up to the corner bevels, minus 0.5 mm.
module cover_outline(top_half) {
    w = top_half - chamfer - 0.5;
    s = sin(wall_angle);
    v = cover_bottom_v;
    polygon([[-w, 0], [w, 0], [w + v * s, -v], [-w - v * s, -v]]);
}

// Half width of the cover outline at its bottom edge.
function cover_bottom_half(top_half) = top_half - chamfer - 0.5 + cover_bottom_v * sin(wall_angle);

module window_outline(top_half) {
    v0 = -window_top_z / cos(wall_angle);
    v1 = -window_bottom_z / cos(wall_angle);
    w = top_half - strut;
    s = sin(wall_angle);
    polygon([[-w - v0 * s, -v0], [w + v0 * s, -v0], [w + v1 * s, -v1], [-w - v1 * s, -v1]]);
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

// Two rows above and below the window, set in from its corners.
function cover_screws(top_half) =
    [for (v = [wallcover_screw_inset, cover_bottom_v - wallcover_screw_inset], s = [-1, 1])
        [s * (top_half - strut + v * sin(wall_angle) - thumb_hole_r - 3), -v]];

// Puts a side face's plane on the +y face whose top edge is dist from the
// centre: local z = 0 on the face, +z pointing into the frame.
module face_frame(dist)
    translate([0, dist, 0]) rotate([90 + wall_angle, 0, 0]) children();

// A clothespin lip in the front plane: y outwards from the frame's outer edge,
// or along the diagonal from a frame corner, x across it. It reaches `back`
// into the frame so it ends in the rim; at a corner that puts its back edge
// just inside the frame's outer edges. The outer corners are bevelled so they
// do not snag the fabric.
module lip_outline(back) {
    w = lip_width / 2;
    l = lip_length;
    c = chamfer;
    polygon([[-w, -back], [w, -back], [w, l - c], [w - c, l], [c - w, l], [-w, l - c]]);
}

// Puts the children on each clothespin lip as frame_whole() does: x across
// the lip, y outwards from the frame's outer edge (at a corner from the
// corner, along the diagonal), z = 0 on the front face, +z towards the light.
module at_lips() {
    for (f = side_faces) rotate([0, 0, f[0]])
        translate([0, f[2] + grow * softbox_depth, -softbox_depth]) children();
    for (i = [-1, 1], j = [-1, 1])
        translate([i * front_half.x, j * front_half.y, -softbox_depth]) rotate(atan2(j, i) - 90)
            children();
}

// Frame-shaped frustum between two depths below the frame top, inset
// horizontally from the outer walls and with chamfered vertical corners.
module frustum(d0, d1, inset = 0, c = 0)
    hull() {
        layer([top_x, top_y] + [1, 1] * (grow * d0 - inset), -d0, c);
        layer([top_x, top_y] + [1, 1] * (grow * d1 - inset), -d1, c);
    }

// Thin horizontal rectangle with half sizes `half` at height z; hull() cap.
module layer(half, z, c = 0)
    translate([0, 0, z]) linear_extrude(eps, center = true)
        offset(delta = c, chamfer = true) square(2 * half - [2, 2] * c, center = true);

// Box from z = 0 with chamfered vertical and top edges.
module chamfered_block(size, c)
    hull() {
        linear_extrude(size.z - c)
            offset(delta = c, chamfer = true) square([size.x, size.y] - [2, 2] * c, center = true);
        linear_extrude(size.z)
            offset(delta = -c) offset(delta = c, chamfer = true)
                square([size.x, size.y] - [2, 2] * c, center = true);
    }

// Threaded rod of major diameter d from z = 0 to h: a screw shank, and, with
// the clearance added, the shape cut for a threaded hole. render() keeps the
// preview working with this many threads.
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
