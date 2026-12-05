// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The dummy head the crown is shown on: a mannequin's head with closed eyes, no hair,
// on its neck, cut flat below. Above the measuring line, z = 0, it is the script's
// ellipsoid, n_a × n_b × n_c semi-axes, whose widest section is the measured
// circumference; so the crown sits on it where it would sit on the head. Face, ears and
// neck below the line grow with the head. A distance field, meshed with surface nets.
// x is the front, y the left, z up, in mm, as in the script.

let f_n_ellipsoid = function(n_x, n_y, n_z, n_rx, n_ry, n_rz){
    let n_k0 = Math.hypot(n_x / n_rx, n_y / n_ry, n_z / n_rz);
    let n_k1 = Math.hypot(n_x / (n_rx * n_rx), n_y / (n_ry * n_ry), n_z / (n_rz * n_rz));
    return n_k1 > 0 ? n_k0 * (n_k0 - 1) / n_k1 : -Math.min(n_rx, n_ry, n_rz);
};

// The smooth minimum: a and b joined by a fillet of about k.
let f_n_smin = function(n_a, n_b, n_k){
    let n_h = Math.max(n_k - Math.abs(n_a - n_b), 0) / n_k;
    return Math.min(n_a, n_b) - n_h * n_h * n_k / 4;
};

// A cone with round ends from a_n_0 (radius n_r0) to a_n_1 (n_r1), close enough for a nose.
let f_n_round_cone = function(n_x, n_y, n_z, a_n_0, a_n_1, n_r0, n_r1){
    let a_n_d = [a_n_1[0] - a_n_0[0], a_n_1[1] - a_n_0[1], a_n_1[2] - a_n_0[2]];
    let n_len2 = a_n_d[0] ** 2 + a_n_d[1] ** 2 + a_n_d[2] ** 2;
    let n_t = Math.max(0, Math.min(1, ((n_x - a_n_0[0]) * a_n_d[0] + (n_y - a_n_0[1]) * a_n_d[1] + (n_z - a_n_0[2]) * a_n_d[2]) / n_len2));
    return Math.hypot(n_x - a_n_0[0] - n_t * a_n_d[0], n_y - a_n_0[1] - n_t * a_n_d[1], n_z - a_n_0[2] - n_t * a_n_d[2]) - (n_r0 + (n_r1 - n_r0) * n_t);
};

// The head's distance function for semi-axes n_a (front to back), n_b (side), n_c (up).
let f_f_n_sdf__head = function(n_a, n_b, n_c){
    // [x, y, z, rx, ry, rz, fillet] of the ellipsoids added below the line; the ones
    // with y have a twin at -y
    let a_a_n__add = [
        // jaw and face
        [0.18 * n_a, 0, -0.50 * n_c, 0.70 * n_a, 0.80 * n_b, 0.58 * n_c, 0.12 * n_a],
        // chin
        [0.62 * n_a, 0, -0.95 * n_c, 0.16 * n_a, 0.22 * n_b, 0.13 * n_c, 0.10 * n_a],
        // cheeks
        [0.55 * n_a, 0.46 * n_b, -0.42 * n_c, 0.28 * n_a, 0.30 * n_b, 0.20 * n_c, 0.12 * n_a],
        // lips
        [0.80 * n_a, 0, -0.77 * n_c, 0.07 * n_a, 0.20 * n_b, 0.06 * n_c, 0.06 * n_a],
        // ears
        [-0.04 * n_a, 0.97 * n_b, -0.30 * n_c, 0.14 * n_a, 0.07 * n_b, 0.24 * n_c, 0.04 * n_a]
    ];
    let a_a_n__eye = [0.97 * n_a, 0.31 * n_b, -0.29 * n_c];
    let n_r__neck_x = 0.50 * n_a, n_r__neck_y = 0.56 * n_b, n_x__neck = -0.10 * n_a;
    let n_z__cut = -2.0 * n_c;
    return function(n_x, n_y, n_z){
        let n_d = f_n_ellipsoid(n_x, n_y, n_z, n_a, n_b, n_c);
        // the face and what is on it lies below the line; above it, only the ellipsoid
        if(n_z > 0.02 * n_c){ return n_d; }
        for(let a_n of a_a_n__add){
            for(let n_side of a_n[1] ? [1, -1] : [1]){
                let n_px = n_x - a_n[0], n_py = n_y - n_side * a_n[1], n_pz = n_z - a_n[2];
                // too far to change anything
                if(Math.hypot(n_px, n_py, n_pz) - Math.max(a_n[3], a_n[4], a_n[5]) > n_d + a_n[6]){ continue; }
                n_d = f_n_smin(n_d, f_n_ellipsoid(n_px, n_py, n_pz, a_n[3], a_n[4], a_n[5]), a_n[6]);
            }
        }
        // the nose: a cone from the bridge to the tip, and the wings at its tip
        n_d = f_n_smin(n_d, f_n_round_cone(n_x, n_y, n_z, [0.92 * n_a, 0, -0.22 * n_c], [1.03 * n_a, 0, -0.50 * n_c], 0.045 * n_a, 0.07 * n_a), 0.06 * n_a);
        n_d = f_n_smin(n_d, f_n_ellipsoid(n_x - 0.95 * n_a, n_y, n_z + 0.52 * n_c, 0.08 * n_a, 0.17 * n_b, 0.07 * n_c), 0.05 * n_a);
        // eye sockets pressed in, closed lids in them
        for(let n_side of [1, -1]){
            let n_px = n_x - a_a_n__eye[0], n_py = n_y - n_side * a_a_n__eye[1], n_pz = n_z - a_a_n__eye[2];
            n_d = -f_n_smin(-n_d, f_n_ellipsoid(n_px, n_py, n_pz, 0.10 * n_a, 0.16 * n_b, 0.085 * n_c), 0.06 * n_a);
            n_d = f_n_smin(n_d, f_n_ellipsoid(n_px + 0.18 * n_a, n_py, n_pz + 0.01 * n_c, 0.10 * n_a, 0.13 * n_b, 0.075 * n_c), 0.03 * n_a);
        }
        // the neck, an upright elliptic cylinder, cut flat below
        let n_d__neck = (Math.hypot((n_x - n_x__neck) / n_r__neck_x, n_y / n_r__neck_y) - 1) * Math.min(n_r__neck_x, n_r__neck_y);
        n_d__neck = Math.max(n_d__neck, n_z__cut - n_z, n_z + 0.4 * n_c);
        n_d = f_n_smin(n_d, n_d__neck, 0.30 * n_a);
        return Math.max(n_d, n_z__cut - n_z);
    };
};

// Surface nets: a vertex in each cell of the grid the surface passes, at the mean of
// the crossings on its edges, and a quad for each grid edge the surface crosses,
// joining the four cells around it, facing out. Normals from the field's gradient.
let f_o_mesh__surface_nets = function(f_n_sdf, a_n_lo, a_n_hi, n_step){
    let a_n_cnt = [0, 1, 2].map(function(n_axis){ return Math.ceil((a_n_hi[n_axis] - a_n_lo[n_axis]) / n_step) + 1; });
    let [n_nx, n_ny, n_nz] = a_n_cnt;
    let f_n_idx = function(n_i, n_j, n_k){ return n_i + n_nx * (n_j + n_ny * n_k); };
    let a_n_value = new Float32Array(n_nx * n_ny * n_nz);
    for(let n_k = 0; n_k < n_nz; n_k++){
        for(let n_j = 0; n_j < n_ny; n_j++){
            for(let n_i = 0; n_i < n_nx; n_i++){
                a_n_value[f_n_idx(n_i, n_j, n_k)] = f_n_sdf(a_n_lo[0] + n_i * n_step, a_n_lo[1] + n_j * n_step, a_n_lo[2] + n_k * n_step);
            }
        }
    }
    let a_a_n__corner = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    let a_a_n__edge = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    let a_n_vertex__by_cell = new Int32Array(n_nx * n_ny * n_nz).fill(-1);
    let a_n_pos = [];
    let a_n_v = new Float32Array(8);
    for(let n_k = 0; n_k < n_nz - 1; n_k++){
        for(let n_j = 0; n_j < n_ny - 1; n_j++){
            for(let n_i = 0; n_i < n_nx - 1; n_i++){
                let n_cnt__inside = 0;
                for(let n_c = 0; n_c < 8; n_c++){
                    let a_n = a_a_n__corner[n_c];
                    a_n_v[n_c] = a_n_value[f_n_idx(n_i + a_n[0], n_j + a_n[1], n_k + a_n[2])];
                    if(a_n_v[n_c] < 0){ n_cnt__inside++; }
                }
                if(n_cnt__inside === 0 || n_cnt__inside === 8){ continue; }
                let n_sx = 0, n_sy = 0, n_sz = 0, n_cnt = 0;
                for(let [n_c0, n_c1] of a_a_n__edge){
                    if((a_n_v[n_c0] < 0) === (a_n_v[n_c1] < 0)){ continue; }
                    let n_t = a_n_v[n_c0] / (a_n_v[n_c0] - a_n_v[n_c1]);
                    let a_n0 = a_a_n__corner[n_c0], a_n1 = a_a_n__corner[n_c1];
                    n_sx += a_n0[0] + n_t * (a_n1[0] - a_n0[0]);
                    n_sy += a_n0[1] + n_t * (a_n1[1] - a_n0[1]);
                    n_sz += a_n0[2] + n_t * (a_n1[2] - a_n0[2]);
                    n_cnt++;
                }
                a_n_vertex__by_cell[f_n_idx(n_i, n_j, n_k)] = a_n_pos.length / 3;
                a_n_pos.push(
                    a_n_lo[0] + (n_i + n_sx / n_cnt) * n_step,
                    a_n_lo[1] + (n_j + n_sy / n_cnt) * n_step,
                    a_n_lo[2] + (n_k + n_sz / n_cnt) * n_step
                );
            }
        }
    }
    // For an edge along axis a, the other two axes b, c in cyclic order: the cells at
    // (b-1, c-1), (b, c-1), (b, c), (b-1, c) go round it counter-clockwise seen from +a.
    let a_n_idx = [];
    for(let n_axis = 0; n_axis < 3; n_axis++){
        let n_b = (n_axis + 1) % 3, n_c = (n_axis + 2) % 3;
        for(let n_k = 0; n_k < n_nz; n_k++){
            for(let n_j = 0; n_j < n_ny; n_j++){
                for(let n_i = 0; n_i < n_nx; n_i++){
                    let a_n = [n_i, n_j, n_k];
                    if(a_n[n_axis] >= a_n_cnt[n_axis] - 1 || a_n[n_b] < 1 || a_n[n_c] < 1){ continue; }
                    let a_n_next = a_n.slice();
                    a_n_next[n_axis]++;
                    let b_in0 = a_n_value[f_n_idx(...a_n)] < 0;
                    if(b_in0 === (a_n_value[f_n_idx(...a_n_next)] < 0)){ continue; }
                    let a_n_quad = [[-1, -1], [0, -1], [0, 0], [-1, 0]].map(function([n_db, n_dc]){
                        let a_n_cell = a_n.slice();
                        a_n_cell[n_b] += n_db;
                        a_n_cell[n_c] += n_dc;
                        return a_n_vertex__by_cell[f_n_idx(...a_n_cell)];
                    });
                    if(!b_in0){ a_n_quad.reverse(); }
                    a_n_idx.push(a_n_quad[0], a_n_quad[1], a_n_quad[2], a_n_quad[0], a_n_quad[2], a_n_quad[3]);
                }
            }
        }
    }
    let a_n_nor = new Float32Array(a_n_pos.length);
    let n_h = n_step * 0.25;
    for(let n_off = 0; n_off < a_n_pos.length; n_off += 3){
        let [n_x, n_y, n_z] = [a_n_pos[n_off], a_n_pos[n_off + 1], a_n_pos[n_off + 2]];
        let a_n_g = [
            f_n_sdf(n_x + n_h, n_y, n_z) - f_n_sdf(n_x - n_h, n_y, n_z),
            f_n_sdf(n_x, n_y + n_h, n_z) - f_n_sdf(n_x, n_y - n_h, n_z),
            f_n_sdf(n_x, n_y, n_z + n_h) - f_n_sdf(n_x, n_y, n_z - n_h)
        ];
        let n_len = Math.hypot(...a_n_g) || 1;
        a_n_nor.set(a_n_g.map(function(n){ return n / n_len; }), n_off);
    }
    return { a_n_pos: new Float32Array(a_n_pos), a_n_nor, a_n_idx: new Uint32Array(a_n_idx) };
};

// The head for semi-axes n_a, n_b, n_c, meshed at about n_step mm.
let f_o_mesh__head = function(n_a, n_b, n_c, n_step = 2.5){
    let n_pad = 3 * n_step;
    return f_o_mesh__surface_nets(
        f_f_n_sdf__head(n_a, n_b, n_c),
        [-n_a - n_pad, -1.08 * n_b - n_pad, -2.0 * n_c - n_pad],
        [1.12 * n_a + n_pad, 1.08 * n_b + n_pad, n_c + n_pad],
        n_step
    );
};

export { f_f_n_sdf__head, f_o_mesh__surface_nets, f_o_mesh__head, f_n_ellipsoid };
