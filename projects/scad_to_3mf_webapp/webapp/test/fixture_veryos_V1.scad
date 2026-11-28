// Copyright (C) Jonas Immanuel Frey - Licensed under GPL
// A small script for the server's test, in the form the app reads: a part choice, a
// material choice whose first entry gives everything, and pieces.

/* [View] */
part = "cube"; // [cube:Cube with a TPU cap,ring:Ring,both:Both]
material = "all"; // [all,pla,tpu]

/* [Size] */
// Edge of the cube.
size = 10; // [5:1:20]
// Text below
label = "x";
round = true;
wall = 1.5;

/* [Hidden] */
pieces = [["cube", 2], ["ring", 1]];

module in_material(m) if (material == "all" || material == m) children();

echo(str("size ", size));
if (part == "cube" || part == "both") {
    in_material("pla") cube(size);
    in_material("tpu") translate([0, 0, size]) cube([size, size, 1]);
}
if (part == "ring" || part == "both")
    in_material("pla") translate([2 * size, 0, 0]) difference() {
        cylinder(r = size / 2, h = 2);
        translate([0, 0, -1]) cylinder(r = size / 4, h = 4);
    }
