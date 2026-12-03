// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The net: its outline, folds, tabs and logo where they belong, the dashes on their
// folds with their gaps, 'glue' on its tabs, and a cutting file of the right size with
// the net at its place on the sheet, for the defaults and for the ends of the settings'
// ranges.

import { o_setting__default as o_setting__default__own, n_mm__logo_min, n_mm__glue, n_mm__glue_min, n_mm__glue_margin, n_ratio__glue_x, f_o_net, f_a_a_a_n__dash, f_a_o_line, f_a_o_text, f_a_a_n__anchor } from '../flextangle.module.js';
import { f_a_n__at, f_n_len, f_a_n__logo_size } from '../path.module.js';
import { f_o_setting__default, f_a_n__box__file, f_s_svg, f_s_text__sheet } from '../sheet.module.js';
import { f_s_text } from '../text.module.js';

// a flextangle's settings: what every project has and the flextangle's own
let o_setting__default = f_o_setting__default('flextangle');

let assert = function(b, s_message = 'assertion failed'){
    if(!b){ throw new Error(s_message); }
};
let assertAlmostEquals = function(n_a, n_b, n_tolerance, s_message = ''){
    if(!(Math.abs(n_a - n_b) <= n_tolerance)){ throw new Error(`${s_message} ${n_a} is not ${n_b} within ${n_tolerance}`); }
};

let a_o_setting = [
    o_setting__default,
    { ...o_setting__default, s_logo: 'veryos' },
    { ...o_setting__default, n_mm__base: 10, n_mm__tab: 5, n_mm__dash: 0.2, n_mm__gap: 0.2, s_logo: 'veryos' },
    { ...o_setting__default, n_mm__base: 300, n_ratio__height: 3, n_mm__tab: 150, n_mm__dash: 50, n_mm__gap: 50, s_logo: 'tracetrove' },
    { ...o_setting__default, n_ratio__height: 1.37, n_mm__tab: 1, n_mm__dash: 7.3, n_mm__gap: 0.9, s_logo: 'polyprints' },
    // tabs that leave the word less than its full height, a logo too small for its tab, and no word at all
    { ...o_setting__default, n_mm__base: 24, n_mm__tab: 5, s_logo: 'tracetrove' },
    { ...o_setting__default, n_mm__base: 18, n_mm__tab: 3.6 },
    // an end tab wide enough, and too short at its outer side for the whole word
    { ...o_setting__default, n_mm__base: 20 },
    { ...o_setting__default, n_mm__base: 60, n_ratio__height: 2, n_mm__tab: 30, b_glue: false }
];

let f_n_area = function(a_a_n){
    return a_a_n.reduce(function(n_sum, a_n, n_idx){
        let a_n_next = a_a_n[(n_idx + 1) % a_a_n.length];
        return n_sum + (a_n[0] * a_n_next[1] - a_n_next[0] * a_n[1]) / 2;
    }, 0);
};
let f_n_distance__segment = function(a_n, a_n_p, a_n_q){
    let n_x = a_n_q[0] - a_n_p[0], n_y = a_n_q[1] - a_n_p[1];
    let n_s = Math.max(0, Math.min(1, ((a_n[0] - a_n_p[0]) * n_x + (a_n[1] - a_n_p[1]) * n_y) / (n_x * n_x + n_y * n_y)));
    return Math.hypot(a_n[0] - a_n_p[0] - n_s * n_x, a_n[1] - a_n_p[1] - n_s * n_y);
};
let f_b_inside = function(a_n, a_a_n){
    let b = false;
    for(let n_idx = 0, n_prev = a_a_n.length - 1; n_idx < a_a_n.length; n_prev = n_idx++){
        let [n_x1, n_y1] = a_a_n[n_idx], [n_x2, n_y2] = a_a_n[n_prev];
        if((n_y1 > a_n[1]) !== (n_y2 > a_n[1]) && a_n[0] < n_x1 + (a_n[1] - n_y1) * (n_x2 - n_x1) / (n_y2 - n_y1)){ b = !b; }
    }
    return b;
};
// How far a point is inside a triangle or a tab: its distance to the nearest side, negative outside.
let f_n_depth = function(a_n, a_a_n__tri){
    let n_depth = Math.min(...a_a_n__tri.map(function(a_n_p, n_idx){ return f_n_distance__segment(a_n, a_n_p, a_a_n__tri[(n_idx + 1) % a_a_n__tri.length]); }));
    return f_b_inside(a_n, a_a_n__tri) ? n_depth : -n_depth;
};
// How far the box of a word stays inside a tab: the least of its corners' depths. The
// box is n_ratio__glue_x letter heights long and one high, around a_n, turned by n_deg.
let f_n_depth__word = function(a_n, n_mm__size, n_deg, a_a_n__tab){
    let n_rad = n_deg * Math.PI / 180;
    return Math.min(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function([n_x, n_y]){
        let [n_along, n_across] = [n_x * n_ratio__glue_x * n_mm__size / 2, n_y * n_mm__size / 2];
        return f_n_depth([a_n[0] + n_along * Math.cos(n_rad) - n_across * Math.sin(n_rad), a_n[1] + n_along * Math.sin(n_rad) + n_across * Math.cos(n_rad)], a_a_n__tab);
    }));
};

for(let o_setting of a_o_setting){
    let s_name = Object.keys(o_setting__default__own).map(function(s_key){ return o_setting[s_key]; }).join(' ');
    let n_a = o_setting.n_mm__base;
    let n_h = n_a * o_setting.n_ratio__height;
    let n_t = o_setting.n_mm__tab;
    let o_net = f_o_net(o_setting);

    Deno.test(`${s_name}: outline is 24 triangles, 6 half triangles of glue tab and 2 end tabs`, function(){
        assertAlmostEquals(f_n_area(o_net.a_a_n__outline), 24 * n_a * n_h / 2 + 6 * n_h * n_a / 4 + 2 * n_t * (n_a - n_t), 1e-6);
        assertAlmostEquals(o_net.n_mm__x, 6 * n_h + n_t, 1e-9);
        assertAlmostEquals(o_net.n_mm__y, 2.5 * n_a, 1e-9);
    });

    Deno.test(`${s_name}: folds are hinges of a base or half and slanted sides, inside the outline`, function(){
        assert(o_net.a_a_a_n__valley.length === 15, 'valley folds');
        assert(o_net.a_a_a_n__mountain.length === 24, 'mountain folds');
        for(let [a_n_p, a_n_q] of o_net.a_a_a_n__valley){
            assert(a_n_p[0] === a_n_q[0], 'valley folds are vertical');
            let n_len = a_n_q[1] - a_n_p[1];
            assert(Math.abs(n_len - n_a) < 1e-9 || Math.abs(n_len - n_a / 2) < 1e-9, `valley fold ${n_len} long`);
        }
        for(let [a_n_p, a_n_q] of o_net.a_a_a_n__mountain){
            assertAlmostEquals(Math.hypot(a_n_q[0] - a_n_p[0], a_n_q[1] - a_n_p[1]), Math.hypot(n_h, n_a / 2), 1e-9, 'mountain fold');
        }
        for(let [a_n_p, a_n_q] of [...o_net.a_a_a_n__valley, ...o_net.a_a_a_n__mountain]){
            for(let n_s of [0.25, 0.5, 0.75]){
                assert(f_b_inside([a_n_p[0] + n_s * (a_n_q[0] - a_n_p[0]), a_n_p[1] + n_s * (a_n_q[1] - a_n_p[1])], o_net.a_a_n__outline), 'fold outside the outline');
            }
        }
    });

    Deno.test(`${s_name}: the end tabs fit inside the triangles they are glued to`, function(){
        // the first column's triangles with their base on the left edge
        for(let n_y of [0, n_a]){
            let a_a_n__tri = [[0, n_y], [n_h, n_y + n_a / 2], [0, n_y + n_a]];
            for(let a_n of o_net.a_a_n__outline.filter(function(a_n){ return a_n[0] > 6 * n_h + 1e-9 && a_n[1] >= n_y && a_n[1] <= n_y + n_a; })){
                assert(f_n_depth([a_n[0] - 6 * n_h, a_n[1]], a_a_n__tri) >= -1e-9, `end tab corner ${a_n} sticks out`);
            }
        }
    });

    Deno.test(`${s_name}: the logo stays a margin inside the first glue tab, in its drawing's shape; none without a logo`, function(){
        let o = o_net.o_logo;
        assert((o === null) === (o_setting.s_logo === 'none'), 'a place without a logo');
        if(!o){ return; }
        let [n_x, n_y] = f_a_n__logo_size(o_setting.s_logo, 1);
        assert(o.n_w > 0 && Math.abs(o.n_w / o.n_h - n_x / n_y) < 1e-9, 'logo size');
        let a_a_n__tab = [[0, 0], [n_h, 0], [n_h, n_a / 2]];
        let n_min = Math.min(...[[o.n_x, o.n_y], [o.n_x + o.n_w, o.n_y], [o.n_x, o.n_y + o.n_h], [o.n_x + o.n_w, o.n_y + o.n_h]].map(function(a_n){ return f_n_depth(a_n, a_a_n__tab); }));
        assertAlmostEquals(n_min, n_a / 20, 1e-9, 'nearest corner to a side of the tab');
    });

    Deno.test(`${s_name}: dashes lie on their folds, a gap from the ends and from each other`, function(){
        let n_dash = o_setting.n_mm__dash, n_gap = o_setting.n_mm__gap;
        for(let [a_n_p, a_n_q] of [...o_net.a_a_a_n__valley, ...o_net.a_a_a_n__mountain]){
            let n_len = Math.hypot(a_n_q[0] - a_n_p[0], a_n_q[1] - a_n_p[1]);
            let a_a_a_n = f_a_a_a_n__dash(a_n_p, a_n_q, n_dash, n_gap);
            assert(a_a_a_n.length >= 1, 'a fold without dashes');
            let a_n_s = a_a_a_n.flat().map(function(a_n){
                assert(f_n_distance__segment(a_n, a_n_p, a_n_q) < 1e-9, 'dash off its fold');
                return Math.hypot(a_n[0] - a_n_p[0], a_n[1] - a_n_p[1]);
            });
            assert(a_n_s[0] >= n_gap - 1e-9 && n_len - a_n_s.at(-1) >= n_gap - 1e-9, 'no gap at an end');
            assertAlmostEquals(a_n_s[0], n_len - a_n_s.at(-1), 1e-9, 'dashes not in the middle');
            for(let n_idx = 0; n_idx < a_n_s.length; n_idx += 2){
                assert(a_n_s[n_idx + 1] - a_n_s[n_idx] <= n_dash + 1e-9, 'dash too long');
                if(a_a_a_n.length > 1){ assertAlmostEquals(a_n_s[n_idx + 1] - a_n_s[n_idx], n_dash, 1e-9, 'dash'); }
                if(n_idx > 0){ assertAlmostEquals(a_n_s[n_idx] - a_n_s[n_idx - 1], n_gap, 1e-9, 'gap'); }
            }
            // as many as fit: one more would not leave the gaps
            assert((a_a_a_n.length + 1) * n_dash + (a_a_a_n.length + 2) * n_gap > n_len, 'room for another dash');
        }
    });

    // a logo is cut where its longer side comes to n_mm__logo_min at least
    let b_logo = Boolean(o_net.o_logo) && Math.max(o_net.o_logo.n_w, o_net.o_logo.n_h) >= n_mm__logo_min;
    let f_n_dash = function(a_a_a_n){
        return a_a_a_n.reduce(function(n, a_a_n){ return n + f_a_a_a_n__dash(a_a_n[0], a_a_n[1], o_setting.n_mm__dash, o_setting.n_mm__gap).length; }, 0);
    };

    Deno.test(`${s_name}: the cutting file without the paper's corners is the net's size in mm with all lines, the outline last`, function(){
        let s_svg = f_s_svg({ ...o_setting, b_sheet_dot: false }, 'front');
        assert(!/NaN|undefined|Infinity/.test(s_svg), 'a number is missing');
        let [, s_x, s_y, s_box] = s_svg.match(/<svg [^>]*width="([\d.]+)mm" height="([\d.]+)mm" viewBox="([^"]+)"/);
        assertAlmostEquals(Number(s_x), o_net.n_mm__x, 1e-4, 'width');
        assertAlmostEquals(Number(s_y), o_net.n_mm__y, 1e-4, 'height');
        assert(s_box === `0 0 ${s_x} ${s_y}`, 'viewBox');
        assert(s_svg.includes('<title>VeryOS flextangle</title>'), 'a file of one sheet names no sheet');
        let a_s_id = [...s_svg.matchAll(/<path id="([a-z_]+)"/g)].map(function(o_found){ return o_found[1]; });
        assert(String(a_s_id) === String(['front_fold_valley', 'front_fold_mountain', ...(b_logo ? ['front_logo'] : []), 'front_outline']), String(a_s_id));
        for(let [s_id, n_m] of [['front_outline', 1], ['front_fold_valley', f_n_dash(o_net.a_a_a_n__valley)], ['front_fold_mountain', f_n_dash(o_net.a_a_a_n__mountain)]]){
            let s_d = s_svg.match(new RegExp(`id="${s_id}"[^>]* d="([^"]*)"`))[1];
            assert((s_d.match(/M/g) || []).length === n_m, `${s_id} has ${n_m} lines`);
        }
        assert(/id="front_outline"[^>]* d="[^"]* Z"/.test(s_svg), 'the outline is closed');
        assert((s_svg.match(/<path /g) || []).length === (s_svg.match(/<path [^>]*fill="none"/g) || []).length, 'a path that is no line');
    });

    Deno.test(`${s_name}: with the paper's corners the file is the sheet of paper, the net in it where the sheet has it from its bottom left`, function(){
        // a sheet the largest net lies on
        let o_setting__placed = { ...o_setting, n_mm__sheet_x: 5800, n_mm__sheet_y: 800, n_mm__left: 12.5, n_mm__bottom: 30 };
        let s_svg = f_s_svg(o_setting__placed, 'front');
        assert(!/NaN|undefined|Infinity/.test(s_svg), 'a number is missing');
        assert(/<svg [^>]*width="5800mm" height="800mm" viewBox="0 0 5800 800"/.test(s_svg), 'the sheet\'s size');
        assert(String(f_a_n__box__file(o_setting__placed, 'front').map(function(n){ return +n.toFixed(9); })) === String([-12.5, 30 + o_net.n_mm__y - 800, 5787.5, 30 + o_net.n_mm__y]), 'the file\'s box is the sheet');
        // the outline, read back: its box lies 12.5 from the file's left and 30 from its bottom
        let a_n = s_svg.match(/id="front_outline"[^>]* d="([^"]*)"/)[1].match(/-?[\d.]+/g).map(Number);
        let a_n_x = a_n.filter(function(n, n_idx){ return n_idx % 2 === 0; });
        let a_n_y = a_n.filter(function(n, n_idx){ return n_idx % 2 === 1; });
        assertAlmostEquals(Math.min(...a_n_x), 12.5, 1e-4, 'from the left');
        assertAlmostEquals(Math.max(...a_n_x), 12.5 + o_net.n_mm__x, 1e-4, 'its width');
        assertAlmostEquals(800 - Math.max(...a_n_y), 30, 1e-4, 'from the bottom');
        assertAlmostEquals(Math.max(...a_n_y) - Math.min(...a_n_y), o_net.n_mm__y, 1e-4, 'its height');
    });

    Deno.test(`${s_name}: the logo is dots in its place on the first glue tab, and left out where the tab is too small`, function(){
        let o_line = f_a_o_line(o_setting).find(function(o_line){ return o_line.s_name === 'logo'; });
        assert(Boolean(o_line) === b_logo && Boolean(o_net.o_logo?.b_fit) === b_logo, `logo ${o_net.o_logo?.n_w} wide`);
        if(!b_logo){ return; }
        let o = o_net.o_logo;
        assert(o_line.a_a_o_seg.length > 20, `${o_line.a_a_o_seg.length} dots`);
        for(let a_o_seg of o_line.a_a_o_seg){
            assertAlmostEquals(a_o_seg.reduce(function(n, o_seg){ return n + f_n_len(o_seg); }, 0), 1, 1e-9, 'a dot\'s length');
            for(let a_n of [f_a_n__at(a_o_seg[0], 0), f_a_n__at(a_o_seg.at(-1), f_n_len(a_o_seg.at(-1)))]){
                assert(a_n[0] >= o.n_x - 1e-6 && a_n[0] <= o.n_x + o.n_w + 1e-6 && a_n[1] >= o.n_y - 1e-6 && a_n[1] <= o.n_y + o.n_h + 1e-6, `a dot at ${a_n} beside the logo's place`);
            }
        }
    });

    Deno.test(`${s_name}: 'glue' on every tab that has room for it but the logo's: in the tab's middle, a margin inside it, as high as the tab leaves and 4 mm at most`, function(){
        let a_o_text = f_a_o_text(o_setting);
        // the six glue tabs, right triangles with their square corner on an odd upright line, and the two end tabs; a tab of half a base ends in a point
        let a_o_tab = [0, 1, 2, 3, 4, 5].map(function(n_c){
            let a_a_n = [[n_c * n_h, 0], [(n_c + 1) * n_h, 0], [(n_c % 2 ? n_c : n_c + 1) * n_h, n_a / 2]];
            return { a_a_n, a_n: [(a_a_n[0][0] + a_a_n[1][0] + a_a_n[2][0]) / 3, n_a / 6], n_deg: 0, b_logo: n_c === 0 && b_logo };
        }).concat([0, n_a].map(function(n_y){
            let a_a_n = [[6 * n_h, n_y], [6 * n_h + n_t, n_y + n_t], [6 * n_h + n_t, n_y + n_a - n_t], [6 * n_h, n_y + n_a]];
            return { a_a_n: n_t === n_a / 2 ? [a_a_n[0], a_a_n[1], a_a_n[3]] : a_a_n, a_n: [6 * n_h + n_t / 2, n_y + n_a / 2], n_deg: -90, b_logo: false };
        }));
        let n_text = 0;
        for(let o_tab of a_o_tab){
            let a_o_text__tab = a_o_text.filter(function(o_text){ return f_b_inside([o_text.n_mm__x, o_text.n_mm__y], o_tab.a_a_n); });
            // room: the smallest word allowed keeps the margin there
            let b_room = f_n_depth__word(o_tab.a_n, n_mm__glue_min, o_tab.n_deg, o_tab.a_a_n) >= n_mm__glue_margin - 1e-9;
            assert(a_o_text__tab.length === (o_setting.b_glue && b_room && !o_tab.b_logo ? 1 : 0), `${a_o_text__tab.length} words on the tab at ${o_tab.a_n}`);
            n_text += a_o_text__tab.length;
            for(let o_text of a_o_text__tab){
                assert(o_text.s_text === 'glue' && o_text.s_colour === '#000000' && o_text.b_rim === true && o_text.n_deg === o_tab.n_deg, JSON.stringify(o_text));
                assertAlmostEquals(o_text.n_mm__x, o_tab.a_n[0], 1e-9, 'its middle x');
                assertAlmostEquals(o_text.n_mm__y, o_tab.a_n[1], 1e-9, 'its middle y');
                assert(o_text.n_mm__size >= n_mm__glue_min && o_text.n_mm__size <= n_mm__glue, `${o_text.n_mm__size} high`);
                let n_depth = f_n_depth__word(o_tab.a_n, o_text.n_mm__size, o_tab.n_deg, o_tab.a_a_n);
                assert(n_depth >= n_mm__glue_margin - 1e-9, `the word is ${n_depth} inside its tab`);
                // smaller than 4 mm only where the tab leaves no more
                if(o_text.n_mm__size < n_mm__glue){ assertAlmostEquals(n_depth, n_mm__glue_margin, 1e-9, 'a smaller word with room to spare'); }
            }
        }
        assert(n_text === a_o_text.length, 'a word on no tab');
        // on the sheet: the words at the net's place, each as its text is drawn, none to take hold of
        let s_text = f_s_text__sheet({ ...o_setting, n_mm__left: 12.5, n_mm__bottom: 30 }, 'front');
        assert(s_text === (a_o_text.length ? `<g transform="translate(12.5 ${+(180 - o_net.n_mm__y).toFixed(4)})">${a_o_text.map(function(o_text){ return f_s_text(o_text); }).join('')}</g>` : ''), s_text.slice(0, 200));
        assert(!s_text.includes('data-text') && (s_text.match(/paint-order="stroke"/g) ?? []).length === a_o_text.length, 'the words\' rims');
    });

    Deno.test(`${s_name}: a match snaps to the net's corners, each once, none outside the net's box`, function(){
        let a_a_n = f_a_a_n__anchor(o_setting);
        let f_b_there = function(a_n){ return a_a_n.filter(function(a_n__anchor){ return Math.hypot(a_n__anchor[0] - a_n[0], a_n__anchor[1] - a_n[1]) < 1e-9; }).length === 1; };
        for(let a_n of [...o_net.a_a_n__outline, [n_h, n_a / 2], [3 * n_h, 1.5 * n_a], [6 * n_h, 0]]){ assert(f_b_there(a_n), `${a_n} is not there once`); }
        // 21 corners of triangles, 3 places where a glue tab's fold meets the top edge, and
        // the end tabs' corners: 4, or 2 where a tab of half a base ends in a point
        assert(a_a_n.length === 24 + (n_t === n_a / 2 ? 2 : 4), `${a_a_n.length} places`);
        assert(a_a_n.every(function(a_n){ return a_n[0] >= 0 && a_n[0] <= o_net.n_mm__x && a_n[1] >= 0 && a_n[1] <= o_net.n_mm__y; }), 'a place outside the box');
    });
}

Deno.test('the lines are the ones the flextangle app drew before it was a kind of pattern here: a file cut with dash 1.4 and gap 3.9', function(){
    let s_svg = f_s_svg({ ...o_setting__default, n_mm__dash: 1.4, n_mm__gap: 3.9, n_mm__line: 0.45, b_sheet_dot: false }, 'front');
    // that file's numbers less its margin of 5 mm, which the place on the sheet has taken the place of
    assert(s_svg.includes('<path id="front_outline" fill="none" stroke="#000000" stroke-width="0.45" d="M 0 0 L 240 0 L 248 8 L 248 32 L 240 40 L 248 48 L 248 72 L 240 80 L 200 100 L 160 80 L 120 100 L 80 80 L 40 100 L 0 80 Z"/>'), 'the outline');
    assert(s_svg.includes('<path id="front_fold_valley" fill="none" stroke="#0000ff" stroke-width="0.45" d="M 40 4 L 40 5.4 M 40 9.3 L 40 10.7 M 40 14.6 L 40 16 M 40 26.05 L 40 27.45 M 40 31.35 L 40 32.75 M 40 36.65 L 40 38.05 M 40 41.95 L 40 43.35 M 40 47.25 L 40 48.65 M 40 52.55 L 40 53.95 M 40 66.05 L 40 67.45 '), 'the first valley folds');
});

Deno.test('the defaults: no logo, and \'glue\' 4 mm high on all 8 tabs: level on the six along the top, a third of the height from their upright fold, upwards on the two end tabs; with a logo the first tab has it instead', function(){
    assert(o_setting__default.s_logo === 'none' && o_setting__default.b_glue === true, JSON.stringify(o_setting__default));
    let f_s = function(o_setting){ return f_a_o_text(o_setting).map(function(o_text){ return `${+o_text.n_mm__x.toFixed(2)} ${+o_text.n_mm__y.toFixed(2)} ${+o_text.n_mm__size.toFixed(2)} ${o_text.n_deg}`; }).join(); };
    assert(f_s(o_setting__default) === '26.67 6.67 4 0,53.33 6.67 4 0,106.67 6.67 4 0,133.33 6.67 4 0,186.67 6.67 4 0,213.33 6.67 4 0,244 20 4 -90,244 60 4 -90', f_s(o_setting__default));
    for(let s_logo of ['veryos', 'tracetrove', 'polyprints']){
        assert(f_s({ ...o_setting__default, s_logo }) === f_s(o_setting__default).slice('26.67 6.67 4 0,'.length), `${s_logo}: ${f_s({ ...o_setting__default, s_logo })}`);
    }
    // a logo too small to be cut leaves its tab to the word
    assert(f_a_o_text({ ...o_setting__default, n_mm__base: 24, n_mm__tab: 5, s_logo: 'tracetrove' }).length === 8 && f_a_o_text({ ...o_setting__default, b_glue: false }).length === 0, 'the first tab');
    // the cutting file has none of it
    assert(!f_s_svg(o_setting__default, 'front').includes('<text') && !/<path[^>]*glue/.test(f_s_svg(o_setting__default, 'front')), 'words in the cutting file');
    // each logo on its tab at base 40: 12.2 x 8.7, 7.1 x 11.2 and 8.3 x 10.6 mm
    let f_s_size = function(s_logo){ let o = f_o_net({ ...o_setting__default, s_logo }).o_logo; return `${+o.n_w.toFixed(1)} ${+o.n_h.toFixed(1)} ${o.b_fit}`; };
    assert(f_s_size('veryos') === '12.2 8.7 true' && f_s_size('tracetrove') === '7.1 11.2 true' && f_s_size('polyprints') === '8.3 10.6 true', [f_s_size('veryos'), f_s_size('tracetrove'), f_s_size('polyprints')].join());
});
