// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// Pieces on plates: inside the bed, apart, plates where the slicers put theirs; and the
// layers that hold two filaments.
import { assert, assertEquals, f_o_mesh__box } from './check.js';
import { f_n_cnt__column, f_a_n__plate_corner, f_o_layout, f_a_n_u8__layer, f_n_cnt__change, f_n_cnt__layer_mixed } from '../plate.module.js';

// the boxes' outlines on their plate, turned ones with width and depth swapped
let f_a_o_rect = function(a_o_box, o_layout){
    return o_layout.a_o_place.map(function(o_place, n_idx){
        let n_a = o_place.b_turn ? a_o_box[n_idx].n_d : a_o_box[n_idx].n_w;
        let n_b = o_place.b_turn ? a_o_box[n_idx].n_w : a_o_box[n_idx].n_d;
        return { n_plate: o_place.n_plate, n_x0: o_place.n_x - n_a / 2, n_x1: o_place.n_x + n_a / 2, n_y0: o_place.n_y - n_b / 2, n_y1: o_place.n_y + n_b / 2 };
    });
};

Deno.test('plate grid as Bambu Studio lays it out', function(){
    assertEquals([1, 2, 3, 4, 5, 9, 10].map(f_n_cnt__column), [1, 2, 2, 2, 3, 3, 4]);
    // the user's V9 print on the A2L, 330 x 320, four plates
    assertEquals([0, 1, 2, 3].map(function(n){ return f_a_n__plate_corner(n, 4, 330, 320); }), [[0, 0], [396, -0], [0, -384], [396, -384]]);
});

Deno.test('pieces fill plates in rows, inside the bed and apart', function(){
    let a_o_box = [
        ...Array.from({ length: 24 }, function(){ return { n_w: 11.5, n_d: 11.2 }; }),
        { n_w: 237.5, n_d: 191.5 }, { n_w: 149.2, n_d: 106 },
        { n_w: 119, n_d: 71 }, { n_w: 119, n_d: 71 },
        { n_w: 200.7, n_d: 83.2 }, { n_w: 200.7, n_d: 83.2 }, { n_w: 154.7, n_d: 83.2 }, { n_w: 154.7, n_d: 83.2 }
    ];
    let o_layout = f_o_layout(a_o_box, 330, 320);
    let a_o_rect = f_a_o_rect(a_o_box, o_layout);
    assert(o_layout.n_cnt__plate >= 3 && o_layout.n_cnt__plate <= 4, `${o_layout.n_cnt__plate} plates`);
    for(let o of a_o_rect){
        assert(o.n_x0 >= 4.99 && o.n_y0 >= 4.99 && o.n_x1 <= 325.01 && o.n_y1 <= 315.01, JSON.stringify(o));
    }
    a_o_rect.forEach(function(o_a, n_a){
        a_o_rect.forEach(function(o_b, n_b){
            if(n_b <= n_a || o_a.n_plate !== o_b.n_plate){ return; }
            let b_apart = o_a.n_x1 + 4.99 <= o_b.n_x0 || o_b.n_x1 + 4.99 <= o_a.n_x0 || o_a.n_y1 + 4.99 <= o_b.n_y0 || o_b.n_y1 + 4.99 <= o_a.n_y0;
            assert(b_apart, `${n_a} and ${n_b} overlap`);
        });
    });
});

Deno.test('a piece too wide is turned, one too large has a plate of its own', function(){
    let o_turned = f_o_layout([{ n_w: 300, n_d: 100 }], 256, 320);
    assertEquals(o_turned.a_o_place[0].b_turn, true);
    assertEquals(o_turned.a_o_place[0].b_too_big, false);
    let o_big = f_o_layout([{ n_w: 10, n_d: 10 }, { n_w: 400, n_d: 400 }, { n_w: 10, n_d: 10 }], 256, 256);
    assertEquals(o_big.n_cnt__plate, 2);
    assertEquals(o_big.a_o_place.map(function(o){ return [o.n_plate, o.b_too_big]; }), [[1, false], [0, true], [1, false]]);
});

Deno.test('layers with two filaments', function(){
    // PLA 0 to 2, TPU 1.6 to 2.4: layers 8 and 9 (1.6 to 2.0) hold both
    let a_n_u8__pla = f_a_n_u8__layer(f_o_mesh__box([0, 0, 0], [5, 5, 2]), 0.2);
    let a_n_u8__tpu = f_a_n_u8__layer(f_o_mesh__box([0, 0, 1.6], [5, 5, 2.4]), 0.2);
    assertEquals(Array.from(a_n_u8__pla), [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
    assertEquals(Array.from(a_n_u8__tpu), [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1]);
    assertEquals(f_n_cnt__layer_mixed([{ n_filament: 1, a_n_u8: a_n_u8__pla }, { n_filament: 2, a_n_u8: a_n_u8__tpu }]), 2);
    assertEquals(f_n_cnt__layer_mixed([{ n_filament: 1, a_n_u8: a_n_u8__pla }, { n_filament: 1, a_n_u8: a_n_u8__tpu }]), 0);
});

Deno.test('filament changes as Bambu Studio counted them for the softbox V10', function(){
    let f_a = function(s){ return Uint8Array.from(s, Number); };
    // plate 1: TPU skins in the first 3 layers of both frames, which go on in PLA: 4
    assertEquals(f_n_cnt__change([{ n_filament: 1, a_n_u8: f_a('1111111111') }, { n_filament: 2, a_n_u8: f_a('111') }]), 4);
    // plate 3: the screws' TPU pads above everything else: 1
    assertEquals(f_n_cnt__change([{ n_filament: 1, a_n_u8: f_a('11111111') }, { n_filament: 2, a_n_u8: f_a('0000000011') }]), 1);
    // a TPU tip in every layer of a lying screw: one change per layer after the first
    assertEquals(f_n_cnt__change([{ n_filament: 1, a_n_u8: f_a('1'.repeat(62)) }, { n_filament: 2, a_n_u8: f_a('1'.repeat(54)) }]), 54);
    assertEquals(f_n_cnt__change([{ n_filament: 1, a_n_u8: f_a('111') }]), 0);
});
