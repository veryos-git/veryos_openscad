// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The origami letter: its folds where the diagram has them, the middle square's cross
// only when asked for, in pieces that meet only at their ends, the pinwheel turning one way; the dashes on their folds with their gaps;
// each logo a margin inside its corner; a cutting file of the right size with the square
// at its place on the sheet, for the defaults and for the ends of the settings' ranges.

import { o_setting__default as o_setting__default__own, n_mm__logo, n_mm__logo_margin, f_o_letter, f_a_o_line, f_a_a_n__anchor } from '../origami_letter.module.js';
import { f_a_a_a_n__dash } from '../flextangle.module.js';
import { f_a_n__at, f_n_len, f_a_n__logo_size } from '../path.module.js';
import { f_o_setting__default, f_a_n__box__file, f_s_svg } from '../sheet.module.js';

// a letter's settings: what every project has and the letter's own
let o_setting__default = f_o_setting__default('origami_letter');

let assert = function(b, s_message = 'assertion failed'){
    if(!b){ throw new Error(s_message); }
};
let assertAlmostEquals = function(n_a, n_b, n_tolerance, s_message = ''){
    if(!(Math.abs(n_a - n_b) <= n_tolerance)){ throw new Error(`${s_message} ${n_a} is not ${n_b} within ${n_tolerance}`); }
};

let a_o_setting = [
    o_setting__default,
    { ...o_setting__default, s_logo: 'veryos' },
    { ...o_setting__default, n_mm__square: 30, n_mm__dash: 0.2, n_mm__gap: 0.2, s_logo: 'veryos' },
    { ...o_setting__default, n_mm__square: 1000, b_middle_cross: true, n_mm__dash: 50, n_mm__gap: 50, s_logo: 'tracetrove' },
    { ...o_setting__default, n_mm__square: 123.5, b_middle_cross: true, n_mm__dash: 1.4, n_mm__gap: 3.9, s_logo: 'polyprints' },
    // a corner square of 32: the VeryOS logo and its margins need 34.2
    { ...o_setting__default, n_mm__square: 96, s_logo: 'veryos' },
    // a corner square of 33.5: TraceTrove's logo, narrower, needs 33.2, PolyPrints' 35.1
    { ...o_setting__default, n_mm__square: 100.5, s_logo: 'tracetrove' },
    { ...o_setting__default, n_mm__square: 100.5, s_logo: 'polyprints' }
];

let f_n_distance__segment = function(a_n, a_n_p, a_n_q){
    let n_x = a_n_q[0] - a_n_p[0], n_y = a_n_q[1] - a_n_p[1];
    let n_s = Math.max(0, Math.min(1, ((a_n[0] - a_n_p[0]) * n_x + (a_n[1] - a_n_p[1]) * n_y) / (n_x * n_x + n_y * n_y)));
    return Math.hypot(a_n[0] - a_n_p[0] - n_s * n_x, a_n[1] - a_n_p[1] - n_s * n_y);
};
let f_b_same = function(a_n, a_n__other){ return Math.hypot(a_n[0] - a_n__other[0], a_n[1] - a_n__other[1]) < 1e-6; };
// Whether two pieces of fold have a point in common that is not an end of both.
let f_b_cross = function([a_n_p, a_n_q], [a_n_r, a_n_s]){
    let f_n = function(a_n_a, a_n_b, a_n_c){ return (a_n_b[0] - a_n_a[0]) * (a_n_c[1] - a_n_a[1]) - (a_n_b[1] - a_n_a[1]) * (a_n_c[0] - a_n_a[0]); };
    let n_1 = f_n(a_n_p, a_n_q, a_n_r), n_2 = f_n(a_n_p, a_n_q, a_n_s), n_3 = f_n(a_n_r, a_n_s, a_n_p), n_4 = f_n(a_n_r, a_n_s, a_n_q);
    let n_e = 1e-6;
    if(Math.abs(n_1) < n_e && Math.abs(n_2) < n_e){
        // on one line: they overlap if one has a point of the other inside it
        return [[a_n_r, a_n_p, a_n_q], [a_n_s, a_n_p, a_n_q], [a_n_p, a_n_r, a_n_s], [a_n_q, a_n_r, a_n_s]].some(function([a_n, a_n_a, a_n_b]){
            return f_n_distance__segment(a_n, a_n_a, a_n_b) < n_e && !f_b_same(a_n, a_n_a) && !f_b_same(a_n, a_n_b);
        });
    }
    let b_touch = [a_n_p, a_n_q].some(function(a_n){ return f_b_same(a_n, a_n_r) || f_b_same(a_n, a_n_s); });
    // a crossing inside both, or an end of one inside the other
    return !b_touch && n_1 * n_2 <= n_e && n_3 * n_4 <= n_e;
};

for(let o_setting of a_o_setting){
    let s_name = Object.keys(o_setting__default__own).map(function(s_key){ return o_setting[s_key]; }).join(' ');
    let n_s = o_setting.n_mm__square;
    let n_c = n_s / 3;
    let o_letter = f_o_letter(o_setting);
    let a_a_a_n = o_letter.a_a_a_n__fold;
    let b_cross = o_setting.b_middle_cross;

    Deno.test(`${s_name}: the outline is the square, 20 pieces of fold of the diagram's lengths, 24 with the middle's cross, inside it`, function(){
        assert(String(o_letter.a_a_n__outline) === String([[0, 0], [n_s, 0], [n_s, n_s], [0, n_s]]), 'the outline');
        assert(a_a_a_n.length === (b_cross ? 24 : 20), `${a_a_a_n.length} pieces`);
        let a_n_len = a_a_a_n.map(function([a_n_p, a_n_q]){ return Math.hypot(a_n_q[0] - a_n_p[0], a_n_q[1] - a_n_p[1]); });
        // 12 thirds, 4 diagonals of the corner squares, 4 of the pinwheel, with the cross 4 half diagonals in the middle square
        for(let [n_len, n_count] of [[n_c, 12], [n_c * Math.SQRT2, 8], [n_c * Math.SQRT2 / 2, b_cross ? 4 : 0]]){
            assert(a_n_len.filter(function(n){ return Math.abs(n - n_len) < 1e-9; }).length === n_count, `${n_count} of ${n_len}`);
        }
        for(let a_n of a_a_a_n.flat()){ assert(a_n[0] >= -1e-9 && a_n[0] <= n_s + 1e-9 && a_n[1] >= -1e-9 && a_n[1] <= n_s + 1e-9, `${a_n} outside`); }
    });

    Deno.test(`${s_name}: pieces of fold meet at their ends only, and no piece is there twice`, function(){
        for(let n_idx = 0; n_idx < a_a_a_n.length; n_idx++){
            for(let n_idx__other = n_idx + 1; n_idx__other < a_a_a_n.length; n_idx__other++){
                assert(!f_b_cross(a_a_a_n[n_idx], a_a_a_n[n_idx__other]), `${a_a_a_n[n_idx]} and ${a_a_a_n[n_idx__other]}`);
            }
        }
    });

    Deno.test(`${s_name}: the diagram's step 6: the slanted folds of the edges turn as a pinwheel, the same after a quarter turn, not after a mirror`, function(){
        let f_s = function(a_a_a_n__some){
            return a_a_a_n__some.map(function(a_a_n){ return a_a_n.map(function(a_n){ return a_n.map(function(n){ return +n.toFixed(6); }).join(' '); }).sort().join(', '); }).sort().join('; ');
        };
        let f_a_a_a_n = function(f_a_n){ return a_a_a_n.map(function(a_a_n){ return a_a_n.map(f_a_n); }); };
        assert(f_s(f_a_a_a_n(function([n_x, n_y]){ return [n_s - n_y, n_x]; })) === f_s(a_a_a_n), 'a quarter turn');
        assert(f_s(f_a_a_a_n(function([n_x, n_y]){ return [n_s - n_x, n_y]; })) !== f_s(a_a_a_n), 'left for right');
        // the top edge's: from the middle square's top left corner up to the top edge's second third, as the diagram's step 5 has it
        assert(f_s(a_a_a_n).includes(f_s([[[n_c, n_c], [2 * n_c, 0]]])), 'the top edge\'s slanted fold');
        // each square in the middle of an edge has one slanted fold, the corner squares their diagonal, the middle square its cross if asked for
        for(let [n_i, n_j, n_slant] of [[1, 0, 1], [2, 1, 1], [1, 2, 1], [0, 1, 1], [0, 0, 1], [2, 0, 1], [2, 2, 1], [0, 2, 1], [1, 1, b_cross ? 4 : 0]]){
            let n_count = a_a_a_n.filter(function([a_n_p, a_n_q]){
                let a_n_m = [(a_n_p[0] + a_n_q[0]) / 2, (a_n_p[1] + a_n_q[1]) / 2];
                return a_n_p[0] !== a_n_q[0] && a_n_p[1] !== a_n_q[1] && a_n_m[0] > n_i * n_c && a_n_m[0] < (n_i + 1) * n_c && a_n_m[1] > n_j * n_c && a_n_m[1] < (n_j + 1) * n_c;
            }).length;
            assert(n_count === n_slant, `square ${n_i} ${n_j}: ${n_count} slanted`);
        }
    });

    Deno.test(`${s_name}: dashes lie on their folds, a gap from the ends and from each other, as many as fit`, function(){
        let n_dash = o_setting.n_mm__dash, n_gap = o_setting.n_mm__gap;
        let o_line = f_a_o_line(o_setting).find(function(o_line){ return o_line.s_name === 'fold'; });
        let n_dash__all = 0;
        for(let [a_n_p, a_n_q] of a_a_a_n){
            let n_len = Math.hypot(a_n_q[0] - a_n_p[0], a_n_q[1] - a_n_p[1]);
            let a_a_a_n__dash = f_a_a_a_n__dash(a_n_p, a_n_q, n_dash, n_gap);
            assert(a_a_a_n__dash.length >= 1, 'a fold without dashes');
            n_dash__all += a_a_a_n__dash.length;
            let a_n_s = a_a_a_n__dash.flat().map(function(a_n){
                assert(f_n_distance__segment(a_n, a_n_p, a_n_q) < 1e-9, 'dash off its fold');
                return Math.hypot(a_n[0] - a_n_p[0], a_n[1] - a_n_p[1]);
            });
            assert(a_n_s[0] >= n_gap - 1e-9 && n_len - a_n_s.at(-1) >= n_gap - 1e-9, 'no gap at an end');
            for(let n_idx = 0; n_idx < a_n_s.length; n_idx += 2){
                if(a_a_a_n__dash.length > 1){ assertAlmostEquals(a_n_s[n_idx + 1] - a_n_s[n_idx], n_dash, 1e-9, 'dash'); }
                if(n_idx > 0){ assertAlmostEquals(a_n_s[n_idx] - a_n_s[n_idx - 1], n_gap, 1e-9, 'gap'); }
            }
            assert((a_a_a_n__dash.length + 1) * n_dash + (a_a_a_n__dash.length + 2) * n_gap > n_len, 'room for another dash');
        }
        assert(o_line.a_a_o_seg.length === n_dash__all && o_line.s_colour === '#0000ff', `${o_line.a_a_o_seg.length} dashes in the file, ${n_dash__all} on the folds`);
    });

    // the logo's width and height, its longer side n_mm__logo; it needs its margins around both
    let a_n__logo = o_setting.s_logo === 'none' ? null : f_a_n__logo_size(o_setting.s_logo, n_mm__logo);
    let b_logo = Boolean(a_n__logo) && n_c >= n_mm__logo_margin * (2 + Math.SQRT2) + a_n__logo[0] + a_n__logo[1] - 1e-9;

    Deno.test(`${s_name}: the logo is dots a margin inside the top left corner square, above its diagonal, and left out where the square is too small or no logo is chosen`, function(){
        assert(o_letter.b_logo_fit === b_logo && (o_letter.o_logo === null) === (o_setting.s_logo === 'none'), 'fits');
        let o_line = f_a_o_line(o_setting).find(function(o_line){ return o_line.s_name === 'logo'; });
        assert(Boolean(o_line) === b_logo, `logo at ${n_c} a third`);
        if(!b_logo){ return; }
        let o = o_letter.o_logo;
        assertAlmostEquals(Math.max(o.n_w, o.n_h), n_mm__logo, 1e-9, 'its longer side');
        assert(o.n_w === a_n__logo[0] && o.n_h === a_n__logo[1], 'its shape');
        let a_a_n__corner = [[o.n_x, o.n_y], [o.n_x + o.n_w, o.n_y], [o.n_x, o.n_y + o.n_h], [o.n_x + o.n_w, o.n_y + o.n_h]];
        // from the top edge, from the diagonal y = x, from the upright fold x = a third
        assertAlmostEquals(Math.min(...a_a_n__corner.map(function(a_n){ return a_n[1]; })), n_mm__logo_margin, 1e-9, 'from the top');
        assertAlmostEquals(Math.min(...a_a_n__corner.map(function(a_n){ return (a_n[0] - a_n[1]) / Math.SQRT2; })), n_mm__logo_margin, 1e-9, 'from the diagonal');
        assert(Math.min(...a_a_n__corner.map(function(a_n){ return n_c - a_n[0]; })) >= n_mm__logo_margin - 1e-9, 'from the third');
        assert(o_line.a_a_o_seg.length > 20, `${o_line.a_a_o_seg.length} dots`);
        for(let a_o_seg of o_line.a_a_o_seg){
            for(let a_n of [f_a_n__at(a_o_seg[0], 0), f_a_n__at(a_o_seg.at(-1), f_n_len(a_o_seg.at(-1)))]){
                assert(a_n[0] >= o.n_x - 1e-6 && a_n[0] <= o.n_x + o.n_w + 1e-6 && a_n[1] >= o.n_y - 1e-6 && a_n[1] <= o.n_y + o.n_h + 1e-6, `a dot at ${a_n} beside the logo's place`);
            }
        }
    });

    Deno.test(`${s_name}: the cutting file without the paper's corners is the square in mm, the folds, the logo, the outline last and closed`, function(){
        let s_svg = f_s_svg({ ...o_setting, b_sheet_dot: false }, 'front');
        assert(!/NaN|undefined|Infinity/.test(s_svg), 'a number is missing');
        assert(s_svg.includes(`width="${n_s}mm" height="${n_s}mm" viewBox="0 0 ${n_s} ${n_s}"`), 'the size');
        assert(s_svg.includes('<title>VeryOS origami letter</title>'), 'the title');
        let a_s_id = [...s_svg.matchAll(/<path id="([a-z_]+)"/g)].map(function(o_found){ return o_found[1]; });
        assert(String(a_s_id) === String(['front_fold', ...(b_logo ? ['front_logo'] : []), 'front_outline']), String(a_s_id));
        assert(s_svg.includes(`id="front_outline" fill="none" stroke="#000000" stroke-width="0.2" d="M 0 0 L ${n_s} 0 L ${n_s} ${n_s} L 0 ${n_s} Z"/>`), 'the outline');
    });

    Deno.test(`${s_name}: with the paper's corners the file is the sheet of paper, the square in it where the sheet has it from its bottom left`, function(){
        let o_setting__placed = { ...o_setting, n_mm__sheet_x: 1200, n_mm__sheet_y: 1100, n_mm__left: 12.5, n_mm__bottom: 30 };
        let s_svg = f_s_svg(o_setting__placed, 'front');
        assert(/<svg [^>]*width="1200mm" height="1100mm" viewBox="0 0 1200 1100"/.test(s_svg), 'the sheet\'s size');
        assert(String(f_a_n__box__file(o_setting__placed, 'front').map(function(n){ return +n.toFixed(9); })) === String([-12.5, 30 + n_s - 1100, 1187.5, 30 + n_s]), 'the file\'s box is the sheet');
        let n_top = 1100 - 30 - n_s;
        assert(s_svg.includes(`id="front_outline" fill="none" stroke="#000000" stroke-width="0.2" d="M 12.5 ${+n_top.toFixed(4)} L ${+(12.5 + n_s).toFixed(4)} ${+n_top.toFixed(4)} `), 'the outline\'s place');
    });

    Deno.test(`${s_name}: a match snaps to every place where folds meet, each once`, function(){
        let a_a_n = f_a_a_n__anchor(o_setting);
        // the 4 × 4 places of the thirds, and the middle where the cross meets there
        assert(a_a_n.length === (b_cross ? 17 : 16), `${a_a_n.length} places`);
        for(let n_i = 0; n_i <= 3; n_i++){
            for(let n_j = 0; n_j <= 3; n_j++){
                assert(a_a_n.filter(function(a_n){ return f_b_same(a_n, [n_i * n_c, n_j * n_c]); }).length === 1, `${n_i} ${n_j}`);
            }
        }
        assert(a_a_n.some(function(a_n){ return f_b_same(a_n, [n_s / 2, n_s / 2]); }) === b_cross, 'the middle');
    });
}

Deno.test('the defaults: 190 mm on A4, no cross in the middle square, dash 0.5 and gap 5 as the brief asks, 240 dashes, 268 with the cross, no logo, the square 10 from the sheet\'s left, bottom and top', function(){
    let o = o_setting__default;
    assert(o.n_mm__square === 190 && !o.b_middle_cross && o.n_mm__dash === 0.5 && o.n_mm__gap === 5 && o.s_logo === 'none' && o.n_mm__sheet_x === 297 && o.n_mm__sheet_y === 210, JSON.stringify(o));
    // a third 63.33: 10 dashes; a corner's diagonal 89.57: 15; half the middle's 44.78: 7
    let f_n_dash = function(o_setting){ return f_a_o_line(o_setting).find(function(o_line){ return o_line.s_name === 'fold'; }).a_a_o_seg.length; };
    assert(f_n_dash(o) === 12 * 10 + 8 * 15 && f_n_dash({ ...o, b_middle_cross: true }) === 12 * 10 + 8 * 15 + 4 * 7, 'dashes');
    let s_svg = f_s_svg(o, 'front');
    assert(s_svg.includes('id="front_outline" fill="none" stroke="#000000" stroke-width="0.2" d="M 10 10 L 200 10 L 200 200 L 10 200 Z"/>'), 'the outline on the sheet');
    assert(!s_svg.includes('id="front_logo"') && f_s_svg({ ...o, s_logo: 'veryos' }, 'front').includes('id="front_logo"'), 'the logo');
});
