// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The dummy head, the plate helpers for the band, the STL writer, and the script's
// settings as the page reads them.
import { assertEquals, assert } from './check.js';
import { f_f_n_sdf__head, f_o_mesh__head, f_n_ellipsoid } from '../head.module.js';
import { f_n_deg__fit, f_o_box__turned, f_a_a_n__inside } from '../plate.module.js';
import { f_o_blob__stl, f_o_mesh__from_stl } from '../export.module.js';
import { f_a_o_group__from_scad, f_a_s_material, f_o_setting__by_name } from '../setting.module.js';

let f_a_n__ellipse = function(n_a, n_b, n_cnt = 360){
    let a_n = [];
    for(let n_it = 0; n_it < n_cnt; n_it++){
        let n_t = 2 * Math.PI * n_it / n_cnt;
        a_n.push(n_a * Math.cos(n_t), n_b * Math.sin(n_t), 0);
    }
    return a_n;
};

Deno.test('above the measuring line the head is the script\'s ellipsoid', function(){
    let [n_a, n_b, n_c] = [99, 79, 107];
    let f_n_sdf = f_f_n_sdf__head(n_a, n_b, n_c);
    for(let n_z of [0.05, 0.3, 0.6, 0.9].map(function(n){ return n * n_c; })){
        let n_k = Math.sqrt(1 - (n_z / n_c) ** 2);
        for(let n_deg = 0; n_deg < 360; n_deg += 15){
            let n_t = n_deg * Math.PI / 180;
            let n_d = f_n_sdf(n_a * n_k * Math.cos(n_t), n_b * n_k * Math.sin(n_t), n_z);
            assert(Math.abs(n_d) < 1e-6, `on the ellipsoid at z ${n_z}, ${n_deg}°: ${n_d}`);
        }
    }
    // below the line the face stands out in front, the ears at the sides
    assert(f_n_sdf(1.0 * n_a, 0, -0.5 * n_c) < 0, 'the nose is in front');
    assert(f_n_sdf(0, 1.02 * n_b, -0.3 * n_c) < 0, 'an ear at the side');
    assert(f_n_ellipsoid(0, 0, 0, 3, 2, 1) < 0, 'inside an ellipsoid');
});

Deno.test('the head mesh is closed about where it should be', function(){
    let o_mesh = f_o_mesh__head(99, 79, 107, 4);
    let a_n_lo = [Infinity, Infinity, Infinity], a_n_hi = [-Infinity, -Infinity, -Infinity];
    for(let n_off = 0; n_off < o_mesh.a_n_pos.length; n_off += 3){
        for(let n_axis = 0; n_axis < 3; n_axis++){
            a_n_lo[n_axis] = Math.min(a_n_lo[n_axis], o_mesh.a_n_pos[n_off + n_axis]);
            a_n_hi[n_axis] = Math.max(a_n_hi[n_axis], o_mesh.a_n_pos[n_off + n_axis]);
        }
    }
    assert(Math.abs(a_n_hi[2] - 107) < 2.5, `top at ${a_n_hi[2]}`);
    assert(a_n_hi[0] > 99 && a_n_hi[0] < 125, `the nose's tip at ${a_n_hi[0]}`);
    assert(Math.abs(a_n_lo[0] + 99) < 2.5, `back at ${a_n_lo[0]}`);
    // every edge has a twin turned the other way, save a few where surface nets fold
    let o_cnt = new Map();
    for(let n = 0; n < o_mesh.a_n_idx.length; n += 3){
        for(let n_c = 0; n_c < 3; n_c++){
            let s = `${o_mesh.a_n_idx[n + n_c]},${o_mesh.a_n_idx[n + (n_c + 1) % 3]}`;
            o_cnt.set(s, (o_cnt.get(s) ?? 0) + 1);
        }
    }
    let n_bad = 0;
    for(let [s, n] of o_cnt){
        let [s_a, s_b] = s.split(',');
        if(n !== 1 || o_cnt.get(`${s_b},${s_a}`) !== 1){ n_bad++; }
    }
    assert(n_bad < o_cnt.size * 0.001, `${n_bad} of ${o_cnt.size} edges without a twin`);
    // normals point out: at the top, up
    let n_i = 0;
    for(let n_off = 0; n_off < o_mesh.a_n_pos.length; n_off += 3){ if(o_mesh.a_n_pos[n_off + 2] > o_mesh.a_n_pos[n_i * 3 + 2]){ n_i = n_off / 3; } }
    assert(o_mesh.a_n_nor[n_i * 3 + 2] > 0.9, 'the top\'s normal points up');
});

Deno.test('a band turns to fit the bed', function(){
    // the default crown's band, about 234 × 203: straight on 256
    assertEquals(f_n_deg__fit(f_a_n__ellipse(117, 101.5), 256, 256), 0);
    // a large head's band, 256 × 230: only diagonally
    assertEquals(f_n_deg__fit(f_a_n__ellipse(128, 115), 256, 256), 45);
    // too large even so
    assertEquals(f_n_deg__fit(f_a_n__ellipse(150, 140), 256, 256), null);
    // longer than deep turns by 90 on a bed deeper than wide
    assertEquals(f_n_deg__fit(f_a_n__ellipse(140, 100), 220, 300), 90);
    let o_box = f_o_box__turned(f_a_n__ellipse(128, 115), 45);
    assert(o_box.n_w < 246 && Math.abs(o_box.n_cx) < 0.5, `turned box ${o_box.n_w}`);
});

Deno.test('round pieces stand inside the band, apart', function(){
    let a_n_r = [8, 8, 8, 8, 8, 8, 8, 5.4, 5.4, 5.4, 5.4, 5.4, 5.4, 5.4];
    let a_a_n = f_a_a_n__inside(98, 78, a_n_r, 5);
    assert(a_a_n.every(Boolean), 'all fit');
    for(let n_i = 0; n_i < a_a_n.length; n_i++){
        let [n_x, n_y] = a_a_n[n_i];
        assert((n_x / (98 - 5 - 8)) ** 2 + (n_y / (78 - 5 - 8)) ** 2 <= 1 + 1e-9, 'inside the fins');
        for(let n_j = 0; n_j < n_i; n_j++){
            assert(Math.hypot(n_x - a_a_n[n_j][0], n_y - a_a_n[n_j][1]) >= 2 * 8 + 5 - 1e-9, 'apart');
        }
    }
    // a small ring has room for a few only
    let a_a_n__small = f_a_a_n__inside(30, 25, [8, 8, 8, 8, 8], 5);
    assert(a_a_n__small.includes(null), 'not all fit');
});

Deno.test('STL written and read again', async function(){
    let o_mesh = { a_n_pos: new Float32Array([0, 0, 0, 10, 0, 0, 0, 10, 0, 0, 0, 10]), a_n_idx: new Uint32Array([0, 2, 1, 0, 1, 3, 0, 3, 2, 1, 2, 3]) };
    let o_back = f_o_mesh__from_stl(await f_o_blob__stl([o_mesh]).arrayBuffer());
    assertEquals(o_back.a_n_idx.length, 12);
    assertEquals(Array.from(o_back.a_n_pos).sort(), Array.from(o_mesh.a_n_pos).sort());
});

Deno.test('the script\'s settings, as the page reads them', async function(){
    let a_s = [];
    for await(let o_entry of Deno.readDir(new URL('../..', import.meta.url))){
        if(/^candle_crown_st_luzia_veryos_V\d+\.scad$/.test(o_entry.name)){ a_s.push(o_entry.name); }
    }
    let s_script = a_s.sort(function(s_a, s_b){ return s_a.localeCompare(s_b, 'en', { numeric: true }); }).pop();
    let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(new URL(`../../${s_script}`, import.meta.url)));
    assertEquals(a_o_group.map(function(o){ return o.s_title; }), ['View', 'Head', 'Candles', 'Holders', 'Wax screen', 'Band', 'Liner', 'Fits']);
    assertEquals(f_a_s_material(a_o_group), ['pla', 'tpu']);
    let o_setting = f_o_setting__by_name(a_o_group);
    assertEquals(o_setting.liner.a_o_option.map(function(o){ return o.v; }), ['fused', 'separate', 'none']);
    assertEquals([o_setting.head_circumference.v_default, o_setting.candle_d.v_default, o_setting.band_wall.v_default, o_setting.holder_wall.v_default], [570, 22, 0.8, 0.8]);
    for(let s_name of ['head_circumference', 'head_length', 'head_width', 'ease', 'candle_count', 'candle_d', 'screen_d', 'thread_pitch', 'band_height']){
        assert(o_setting[s_name]?.s_kind === 'number' && o_setting[s_name].n_min !== undefined, `${s_name} has a range`);
    }
});
