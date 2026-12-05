// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// Puts the pieces on plates of the bed in rows, and lays the plates out as Bambu Studio
// and the Orca slicers do: plate i in a grid of columns, each 1.2 beds from the next,
// so that a 3MF's pieces land on the plates it names. Also counts the print layers that
// hold more than one filament: each of them costs a filament change. Taken from
// projects/scad_to_3mf_webapp; the crown's band can be turned by any angle to fit the
// bed, and small pieces can stand inside its ring.

let n_mm__gap = 5;

// Columns of the slicers' plate grid for n plates (PartPlateList::compute_colum_count).
let f_n_cnt__column = function(n_cnt__plate){
    let n = Math.sqrt(n_cnt__plate);
    let n_round = Math.round(n);
    return n > n_round ? n_round + 1 : n_round;
};

// The corner of plate n_idx in the slicer's space.
let f_a_n__plate_corner = function(n_idx, n_cnt__plate, n_w__bed, n_d__bed){
    let n_cnt__column = f_n_cnt__column(n_cnt__plate);
    return [(n_idx % n_cnt__column) * n_w__bed * 1.2, -Math.floor(n_idx / n_cnt__column) * n_d__bed * 1.2];
};

// a_o_box: { n_w, n_d } of each piece. Gives { n_cnt__plate, a_o_place }, for each piece
// { n_plate, n_x, n_y, b_turn, b_too_big }: its centre from its plate's corner and whether
// it is turned by 90 degrees, which only a piece too long for the bed's width is. The
// deepest pieces come first, so that a row holds pieces of about one depth; pieces of
// equal depth keep their order. Each plate's pieces are centred on it together.
let f_o_layout = function(a_o_box, n_w__bed, n_d__bed, n_gap = n_mm__gap){
    let n_w = n_w__bed - 2 * n_gap, n_d = n_d__bed - 2 * n_gap;
    let a_o_item = a_o_box.map(function(o_box, n_idx){
        let b_turn = o_box.n_w > n_w && o_box.n_d <= n_w;
        let n_a = b_turn ? o_box.n_d : o_box.n_w, n_b = b_turn ? o_box.n_w : o_box.n_d;
        return { n_idx, n_a, n_b, b_turn, b_too_big: n_a > n_w || n_b > n_d };
    });
    a_o_item.sort(function(o_a, o_b){ return o_b.n_b - o_a.n_b || o_a.n_idx - o_b.n_idx; });
    let a_o_place = [];
    let a_a_o__plate = [];
    let o_row = null;
    let f_new_plate = function(){
        a_a_o__plate.push([]);
        o_row = { n_x: 0, n_y: 0, n_d: 0 };
    };
    for(let o_item of a_o_item){
        if(!a_a_o__plate.length){ f_new_plate(); }
        if(o_row.n_x > 0 && o_row.n_x + o_item.n_a > n_w){
            o_row = { n_x: 0, n_y: o_row.n_y + o_row.n_d + n_gap, n_d: 0 };
        }
        if(a_a_o__plate.at(-1).length && (o_item.b_too_big || o_row.n_y + o_item.n_b > n_d)){ f_new_plate(); }
        let o_place = { n_plate: a_a_o__plate.length - 1, n_x: o_row.n_x + o_item.n_a / 2, n_y: o_row.n_y + o_item.n_b / 2,
            n_a: o_item.n_a, n_b: o_item.n_b, b_turn: o_item.b_turn, b_too_big: o_item.b_too_big };
        a_o_place[o_item.n_idx] = o_place;
        a_a_o__plate.at(-1).push(o_place);
        o_row.n_x += o_item.n_a + n_gap;
        o_row.n_d = Math.max(o_row.n_d, o_item.n_b);
        // a piece larger than the bed has a plate of its own
        if(o_item.b_too_big){ o_row = { n_x: Infinity, n_y: Infinity, n_d: 0 }; }
    }
    for(let a_o of a_a_o__plate){
        let n_x0 = Math.min(...a_o.map(function(o){ return o.n_x - o.n_a / 2; }));
        let n_x1 = Math.max(...a_o.map(function(o){ return o.n_x + o.n_a / 2; }));
        let n_y0 = Math.min(...a_o.map(function(o){ return o.n_y - o.n_b / 2; }));
        let n_y1 = Math.max(...a_o.map(function(o){ return o.n_y + o.n_b / 2; }));
        for(let o of a_o){
            o.n_x += (n_w__bed - n_x0 - n_x1) / 2;
            o.n_y += (n_d__bed - n_y0 - n_y1) / 2;
        }
    }
    return {
        n_cnt__plate: a_a_o__plate.length,
        a_o_place: a_o_place.map(function(o){ return { n_plate: o.n_plate, n_x: o.n_x, n_y: o.n_y, b_turn: o.b_turn, b_too_big: o.b_too_big }; })
    };
};

// The print layers a mesh standing on z = 0 has material in, 1 for each, by layers of
// n_layer: a closed mesh has material at a height where one of its triangles reaches.
let f_a_n_u8__layer = function(o_mesh, n_layer){
    let { a_n_pos, a_n_idx } = o_mesh;
    let n_z__max = 0;
    for(let n_off = 2; n_off < a_n_pos.length; n_off += 3){ n_z__max = Math.max(n_z__max, a_n_pos[n_off]); }
    let a_n_u8 = new Uint8Array(Math.ceil(n_z__max / n_layer - 1e-6));
    for(let n_it = 0; n_it < a_n_idx.length; n_it += 3){
        let n_z0 = Infinity, n_z1 = -Infinity;
        for(let n_corner = 0; n_corner < 3; n_corner++){
            let n_z = a_n_pos[a_n_idx[n_it + n_corner] * 3 + 2];
            n_z0 = Math.min(n_z0, n_z);
            n_z1 = Math.max(n_z1, n_z);
        }
        // layers whose middle lies between the triangle's lowest and highest corner
        let n_from = Math.max(0, Math.ceil(n_z0 / n_layer - 0.5));
        let n_to = Math.min(a_n_u8.length - 1, Math.floor(n_z1 / n_layer - 0.5));
        for(let n_idx = n_from; n_idx <= n_to; n_idx++){ a_n_u8[n_idx] = 1; }
    }
    return a_n_u8;
};

// The filament changes of a plate, as the slicers order a layer's filaments: the one
// loaded first, the others after it, so that a layer with two filaments costs one change
// and the next layer starts with the second. a_o_layer: { n_filament, a_n_u8 } of each
// part on the plate. Bambu Studio counts the same for the softbox V10's plates (4 and 1)
// and for a lying screw with a TPU tip (54).
let f_n_cnt__change = function(a_o_layer){
    let n_cnt__layer = Math.max(0, ...a_o_layer.map(function(o){ return o.a_n_u8.length; }));
    let n_cnt = 0;
    let n_filament__loaded = 0;
    for(let n_idx = 0; n_idx < n_cnt__layer; n_idx++){
        let a_n = [...new Set(a_o_layer.filter(function(o){ return o.a_n_u8[n_idx]; }).map(function(o){ return o.n_filament; }))];
        if(!a_n.length){ continue; }
        // the print starts with the lowest filament of its first layer loaded
        if(!n_filament__loaded){ n_filament__loaded = Math.min(...a_n); }
        n_cnt += a_n.includes(n_filament__loaded) ? a_n.length - 1 : a_n.length;
        // a layer ends with one of the others; which one, with three or more, is a guess
        n_filament__loaded = a_n.length > 1 ? a_n.find(function(n){ return n !== n_filament__loaded; }) : a_n[0];
    }
    return n_cnt;
};

// How many layers of a plate hold more than one filament.
let f_n_cnt__layer_mixed = function(a_o_layer){
    let n_cnt__layer = Math.max(0, ...a_o_layer.map(function(o){ return o.a_n_u8.length; }));
    let n_cnt = 0;
    for(let n_idx = 0; n_idx < n_cnt__layer; n_idx++){
        let o_set = new Set();
        for(let o of a_o_layer){ if(o.a_n_u8[n_idx]){ o_set.add(o.n_filament); } }
        if(o_set.size > 1){ n_cnt++; }
    }
    return n_cnt;
};

// The box of the mesh's points turned by n_deg about z: its size and its middle.
let f_o_box__turned = function(a_n_pos, n_deg){
    let n_cos = Math.cos(n_deg * Math.PI / 180), n_sin = Math.sin(n_deg * Math.PI / 180);
    let n_x0 = Infinity, n_x1 = -Infinity, n_y0 = Infinity, n_y1 = -Infinity;
    for(let n_off = 0; n_off < a_n_pos.length; n_off += 3){
        let n_x = a_n_pos[n_off] * n_cos - a_n_pos[n_off + 1] * n_sin;
        let n_y = a_n_pos[n_off] * n_sin + a_n_pos[n_off + 1] * n_cos;
        n_x0 = Math.min(n_x0, n_x); n_x1 = Math.max(n_x1, n_x);
        n_y0 = Math.min(n_y0, n_y); n_y1 = Math.max(n_y1, n_y);
    }
    return { n_w: n_x1 - n_x0, n_d: n_y1 - n_y0, n_cx: (n_x0 + n_x1) / 2, n_cy: (n_y0 + n_y1) / 2 };
};

// The first turn of the points about z, of 0, 90 and then the diagonals, that fits the
// bed within n_gap of its edges; null if none does.
let f_n_deg__fit = function(a_n_pos, n_w__bed, n_d__bed, n_gap = n_mm__gap){
    for(let n_deg of [0, 90, 45, 135, 30, 60, 120, 150]){
        let o_box = f_o_box__turned(a_n_pos, n_deg);
        if(o_box.n_w <= n_w__bed - 2 * n_gap && o_box.n_d <= n_d__bed - 2 * n_gap){ return n_deg; }
    }
    return null;
};

// Places for round pieces of radius a_n_r[i] inside an ellipse of semi-axes n_a, n_b
// about the origin, n_gap from its edge and from each other, on a grid of hexagons:
// the place of each piece, or null where there is no room left.
let f_a_a_n__inside = function(n_a, n_b, a_n_r, n_gap = n_mm__gap){
    if(!a_n_r.length){ return []; }
    let n_r = Math.max(...a_n_r);
    let n_pitch = 2 * n_r + n_gap;
    let n_ea = n_a - n_gap - n_r, n_eb = n_b - n_gap - n_r;
    let a_a_n = [];
    if(n_ea > 0 && n_eb > 0){
        let n_rows = Math.floor(n_eb / (n_pitch * Math.sqrt(3) / 2));
        for(let n_row = -n_rows; n_row <= n_rows; n_row++){
            let n_y = n_row * n_pitch * Math.sqrt(3) / 2;
            let n_shift = Math.abs(n_row) % 2 ? n_pitch / 2 : 0;
            let n_cols = Math.ceil(n_ea / n_pitch) + 1;
            for(let n_col = -n_cols; n_col <= n_cols; n_col++){
                let n_x = n_col * n_pitch + n_shift;
                if((n_x / n_ea) ** 2 + (n_y / n_eb) ** 2 <= 1){ a_a_n.push([n_x, n_y]); }
            }
        }
    }
    // the middle first, so that few pieces stand together there
    a_a_n.sort(function(a_n_a, a_n_b){ return Math.hypot(...a_n_a) - Math.hypot(...a_n_b) || a_n_a[0] - a_n_b[0] || a_n_a[1] - a_n_b[1]; });
    return a_n_r.map(function(n_r, n_idx){ return a_a_n[n_idx] ?? null; });
};

export {
    f_o_box__turned,
    f_n_deg__fit,
    f_a_a_n__inside,
    f_n_cnt__column,
    f_a_n__plate_corner,
    f_o_layout,
    f_a_n_u8__layer,
    f_n_cnt__change,
    f_n_cnt__layer_mixed
};
