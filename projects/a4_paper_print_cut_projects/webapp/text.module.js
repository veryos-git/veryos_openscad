// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// A text printed on a sheet of a pattern, over its pictures: its words, where they lie
// and how. One line of words. It is in the print and the print's files, not in a
// cutting file: a knife cuts lines, no words.
//
// o_text:
//   s_text              its words
//   n_mm__x, n_mm__y    its middle, in mm from the pattern's top left corner
//   n_mm__size          its letters' height: the size of its font
//   n_deg               turned around its middle, clockwise
//   s_colour            its colour, as #rrggbb
//   b_rim               a white rim around its letters, so that it reads on any picture:
//                       the words a kind of pattern writes itself have one

import { f_s_n } from './path.module.js';

// How wide a text's rim is, in letter heights: half of it lies outside the letters.
let n_ratio__rim = 0.3;

// A new text, to be placed.
let f_o_text = function(){
    return { s_text: 'Text', n_mm__x: 0, n_mm__y: 0, n_mm__size: 6, n_deg: 0, s_colour: '#000000' };
};
// Words as they stand in an SVG.
let f_s_escaped = function(s){
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
};
// The text as SVG in the pattern's mm, its middle on its place. s_more: what else its
// element says of itself, as attributes.
let f_s_text = function(o_text, s_more = ''){
    return `<text${s_more} transform="translate(${f_s_n(o_text.n_mm__x)} ${f_s_n(o_text.n_mm__y)}) rotate(${f_s_n(o_text.n_deg)})" font-family="sans-serif" font-size="${f_s_n(o_text.n_mm__size)}"`
        + ` text-anchor="middle" dominant-baseline="central" fill="${f_s_escaped(o_text.s_colour)}"`
        + (o_text.b_rim ? ` stroke="#ffffff" stroke-width="${f_s_n(n_ratio__rim * o_text.n_mm__size)}" stroke-linejoin="round" paint-order="stroke"` : '')
        + `>${f_s_escaped(o_text.s_text)}</text>`;
};

export { n_ratio__rim, f_o_text, f_s_escaped, f_s_text };
