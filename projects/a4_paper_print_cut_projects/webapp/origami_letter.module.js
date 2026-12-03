// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// A kind of pattern, see kind.module.js: a square sheet that folds into a pinwheel star
// and then into a letter a third of its size, as ../square_origiami_paper_letter/
// inspiration/image.png folds it.
//
// The folds are the creases of that picture's step 6: the thirds, upright and level;
// both diagonals, corner to corner; and in each square in the middle of an edge one
// slanted fold, all four turning the same way, as a pinwheel does. The middle square is
// the letter's face, the four corner squares become the star's points. The diagonals'
// cross in the middle square is left out unless asked for: the fold seems to do without.
//
// The outline is one solid line. The folds are dashes, each a line of its own, cut from
// crossing to crossing: every piece starts and ends with a gap, so no dash lies where
// two folds cross or touches the outline.

import { f_o_line, f_a_n__logo_size, f_a_a_o_seg__logo_dot } from './path.module.js';
import { f_a_a_a_n__dash } from './flextangle.module.js';

// What a letter has of its own, beside what every project has, see sheet.module.js.
let o_setting__default = {
    // A4's short side less the place's 10 mm at the bottom and as much at the top
    n_mm__square: 190,
    // the diagonals through the middle square too, the letter's face
    b_middle_cross: false,
    n_mm__dash: 0.5,
    n_mm__gap: 5,
    // the logo cut in dots into a corner: 'none', or one of path.module.js's
    s_logo: 'none'
};
// The logo: its longer side this long, this far from the outline and from the diagonal.
let n_mm__logo = 12;
let n_mm__logo_margin = 4;

// The square in mm, x to the right, y down, the top left corner at 0, 0: its outline,
// the folds as lines from crossing to crossing, and the logo's place, null without a logo.
let f_o_letter = function(o_setting){
    let n_s = o_setting.n_mm__square;
    // a place by the thirds it lies at
    let f_a_n = function(n_i, n_j){ return [n_i * n_s / 3, n_j * n_s / 3]; };
    // a fold through these places, in pieces from one to the next
    let f_a_a_a_n = function(a_a_n){
        return a_a_n.slice(1).map(function(a_n, n_idx){ return [f_a_n(...a_a_n[n_idx]), f_a_n(...a_n)]; });
    };
    let a_a_a_n__fold = [
        // the thirds, upright and level
        ...[1, 2].flatMap(function(n_k){
            return [...f_a_a_a_n([[n_k, 0], [n_k, 1], [n_k, 2], [n_k, 3]]), ...f_a_a_a_n([[0, n_k], [1, n_k], [2, n_k], [3, n_k]])];
        }),
        // the diagonals in the corner squares
        ...f_a_a_a_n([[0, 0], [1, 1]]), ...f_a_a_a_n([[2, 2], [3, 3]]), ...f_a_a_a_n([[3, 0], [2, 1]]), ...f_a_a_a_n([[1, 2], [0, 3]]),
        // and in the middle square, cut at the middle
        ...(o_setting.b_middle_cross ? [...f_a_a_a_n([[1, 1], [1.5, 1.5], [2, 2]]), ...f_a_a_a_n([[2, 1], [1.5, 1.5], [1, 2]])] : []),
        // the pinwheel: top, right, bottom, left
        ...f_a_a_a_n([[1, 1], [2, 0]]), ...f_a_a_a_n([[2, 1], [3, 2]]), ...f_a_a_a_n([[2, 2], [1, 3]]), ...f_a_a_a_n([[1, 2], [0, 1]])
    ];

    // The logo in the top left corner square, between the top edge and the diagonal, a
    // margin from both: its bottom left corner is the one nearest the diagonal. It needs
    // the margin to the upright fold of the first third too, or is left out.
    let n_m = n_mm__logo_margin;
    let o_logo = null;
    if(o_setting.s_logo !== 'none'){
        let [n_w, n_h] = f_a_n__logo_size(o_setting.s_logo, n_mm__logo);
        o_logo = { n_x: n_m * (1 + Math.SQRT2) + n_h, n_y: n_m, n_w, n_h };
    }

    return {
        a_a_n__outline: [f_a_n(0, 0), f_a_n(3, 0), f_a_n(3, 3), f_a_n(0, 3)],
        a_a_a_n__fold,
        o_logo,
        b_logo_fit: Boolean(o_logo) && o_logo.n_x + o_logo.n_w + n_m <= n_s / 3
    };
};

// The lines of the cutting file, kind by kind in the file's order: s_name, s_colour and
// the paths a_a_o_seg; b_closed where a path ends where it starts. In the square's mm.
let f_a_o_line = function(o_setting){
    let o_letter = f_o_letter(o_setting);
    let a_o_line = [
        { s_name: 'fold', s_colour: '#0000ff', a_a_o_seg: o_letter.a_a_a_n__fold.flatMap(function(a_a_n){
            return f_a_a_a_n__dash(a_a_n[0], a_a_n[1], o_setting.n_mm__dash, o_setting.n_mm__gap);
        }).map(function(a_a_n){ return [f_o_line(a_a_n[0], a_a_n[1])]; }) }
    ];
    if(o_letter.b_logo_fit){
        a_o_line.push({ s_name: 'logo', s_colour: '#808080', a_a_o_seg: f_a_a_o_seg__logo_dot(o_setting.s_logo, [o_letter.o_logo.n_x, o_letter.o_logo.n_y], o_letter.o_logo.n_w, false) });
    }
    // last: a cutter that keeps the file's order cuts the folds before the square comes loose
    let a_a_n = o_letter.a_a_n__outline;
    a_o_line.push({ s_name: 'outline', s_colour: '#000000', b_closed: true, a_a_o_seg: [
        a_a_n.slice(1).map(function(a_n, n_idx){ return f_o_line(a_a_n[n_idx], a_n); })
    ] });
    return a_o_line;
};

// The places of the square a picture's point snaps to in a match, beside its box's
// corners and middle: every end of a fold, each once.
let f_a_a_n__anchor = function(o_setting){
    let a_a_n = f_o_letter(o_setting).a_a_a_n__fold.flat();
    return a_a_n.filter(function(a_n, n_idx){
        return a_a_n.findIndex(function(a_n__other){ return Math.hypot(a_n__other[0] - a_n[0], a_n__other[1] - a_n[1]) < 1e-6; }) === n_idx;
    });
};

let o_kind = {
    s_kind: 'origami_letter',
    s_name: 'Origami letter',
    s_noun: 'letter',
    s_about: 'One square sheet: folds into a pinwheel star, then into a letter a third its size',
    a_o_sheet: [{ s_sheet: 'front', s_name: '' }],
    o_setting__default,
    f_a_n__size: function(o_setting){ return [o_setting.n_mm__square, o_setting.n_mm__square]; },
    f_a_o_line,
    f_s_desc: function(){
        return 'Blue: folds, dashes to cut; crease each both ways. Grey: cut, the logo in dots in a corner. Black: the square, cut.';
    },
    f_a_s_problem: function(){ return []; },
    f_a_a_n__anchor,
    // pictures loaded together are spread over the square
    f_a_a_n__spot: null,
    f_s_file: function(o_setting){ return `origami_letter_${o_setting.n_mm__square}mm`; },
    f_s_summary: function(o_setting){
        return `${o_setting.n_mm__square} × ${o_setting.n_mm__square} mm · folded ${+(o_setting.n_mm__square / 3).toFixed(1)} mm`;
    }
};

export { o_setting__default, n_mm__logo, n_mm__logo_margin, f_o_letter, f_a_o_line, f_a_a_n__anchor, o_kind };
