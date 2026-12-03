// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// A text on a sheet: its words as SVG, their middle on its place, turned, in its colour,
// whatever the words are; a sheet's texts at the pattern's place, each to take hold of
// by its place among them; and what a page of the print shows of them.

import { n_ratio__rim, f_o_text, f_s_escaped, f_s_text } from '../text.module.js';
import { f_o_picture, f_o_picture__fitted } from '../picture.module.js';
import { f_o_setting__default, f_a_n__bleed, f_s_svg, f_s_picture__sheet, f_s_text__sheet, f_s_line__sheet, f_s_svg__page } from '../sheet.module.js';
import { a_o_kind } from '../kind.module.js';

let assert = function(b, s_message = 'assertion failed'){
    if(!b){ throw new Error(s_message); }
};

Deno.test('a new text: one word, 6 mm high, black, level, to be placed; each its own', function(){
    assert(JSON.stringify(f_o_text()) === '{"s_text":"Text","n_mm__x":0,"n_mm__y":0,"n_mm__size":6,"n_deg":0,"s_colour":"#000000"}', JSON.stringify(f_o_text()));
    assert(f_o_text() !== f_o_text(), 'one text for all');
});

Deno.test('a text as SVG: its middle on its place, turned around it, its letters\' height the font\'s size, in its colour; a rim only where it has one', function(){
    let o_text = { ...f_o_text(), s_text: 'Frohe Weihnachten', n_mm__x: 138.5, n_mm__y: 20.25, n_mm__size: 8, n_deg: -12.5, s_colour: '#c0392b' };
    assert(f_s_text(o_text) === '<text transform="translate(138.5 20.25) rotate(-12.5)" font-family="sans-serif" font-size="8" text-anchor="middle" dominant-baseline="central" fill="#c0392b">Frohe Weihnachten</text>', f_s_text(o_text));
    assert(f_s_text(o_text, ' data-text="3"').startsWith('<text data-text="3" transform="translate(138.5 20.25) '), 'what else its element says');
    // a rim: white, round, drawn under the letters, 0.3 letter heights wide
    assert(n_ratio__rim === 0.3 && f_s_text({ ...o_text, n_mm__size: 4, b_rim: true }).includes(' fill="#c0392b" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" paint-order="stroke">Frohe'), f_s_text({ ...o_text, n_mm__size: 4, b_rim: true }));
    assert(!f_s_text(o_text).includes('stroke'), 'a rim without being asked for');
    // numbers as short as the cutting files have them
    assert(f_s_text({ ...o_text, n_mm__x: 1 / 3, n_mm__y: 2 / 3, n_mm__size: 4.123456 }).includes('translate(0.3333 0.6667) rotate(-12.5)" font-family="sans-serif" font-size="4.1235"'), 'rounded');
});

Deno.test('words that are SVG themselves stay words', function(){
    assert(f_s_escaped('a < b & "c" > d') === 'a &lt; b &amp; &quot;c&quot; &gt; d', f_s_escaped('a < b & "c" > d'));
    let s_svg = f_s_text({ ...f_o_text(), s_text: '</text><script>alert(1)</script>', s_colour: '"><circle r="9"/>' });
    assert((s_svg.match(/</g) ?? []).length === 2 && s_svg.endsWith('>&lt;/text&gt;&lt;script&gt;alert(1)&lt;/script&gt;</text>') && s_svg.includes('fill="&quot;&gt;&lt;circle r=&quot;9&quot;/&gt;"'), s_svg);
    assert(f_s_text({ ...f_o_text(), s_text: '' }).endsWith('></text>') && f_s_text({ ...f_o_text(), s_text: 'Ärger & Öl 1 < 2' }).endsWith('>Ärger &amp; Öl 1 &lt; 2</text>'), 'no words, and words of any letters');
});

for(let o_kind of a_o_kind){
    let o_setting = { ...f_o_setting__default(o_kind.s_kind), b_glue: false };
    let a_s_sheet = o_kind.a_o_sheet.map(function(o_sheet){ return o_sheet.s_sheet; });
    let a_o_text = [
        { ...f_o_text(), s_text: '1', n_mm__x: 35.5, n_mm__y: 40, n_mm__size: 10 },
        { ...f_o_text(), s_text: 'for you', n_mm__x: 90, n_mm__y: 15.25, n_deg: 90, s_colour: '#ffffff' }
    ];

    Deno.test(`${o_kind.s_kind}: a new project has no text; a sheet's texts lie at the pattern's place, in their order, each named by its place among them`, function(){
        for(let s_sheet of ['front', 'back']){ assert(Array.isArray(o_setting[`a_o_text__${s_sheet}`]) && o_setting[`a_o_text__${s_sheet}`].length === 0, `${s_sheet} at the first start`); }
        for(let s_sheet of a_s_sheet){
            assert(f_s_text__sheet(o_setting, s_sheet) === '', `${s_sheet} without a text`);
            // A3, the pattern 31.25 from its left and 7.5 from its bottom
            let o_setting__placed = { ...o_setting, n_mm__sheet_x: 420, n_mm__sheet_y: 297, n_mm__left: 31.25, n_mm__bottom: 7.5, [`a_o_text__${s_sheet}`]: a_o_text };
            let n_y = 297 - 7.5 - o_kind.f_a_n__size(o_setting)[1];
            assert(f_s_text__sheet(o_setting__placed, s_sheet) === `<g transform="translate(31.25 ${+n_y.toFixed(4)})">${f_s_text(a_o_text[0], ' data-text="0"')}${f_s_text(a_o_text[1], ' data-text="1"')}</g>`, f_s_text__sheet(o_setting__placed, s_sheet));
            // the other sheet has none of it
            for(let s_sheet__other of a_s_sheet.filter(function(s){ return s !== s_sheet; })){ assert(f_s_text__sheet(o_setting__placed, s_sheet__other) === '', 'on the other sheet'); }
            // a cutting file is the same with and without them, but for the settings it names
            for(let s_sheet__file of a_s_sheet){
                let f_s = function(o_setting){ return f_s_svg(o_setting, s_sheet__file).replace(/<desc>[^]*<\/desc>/, ''); };
                assert(!f_s(o_setting__placed).includes('<text') && f_s(o_setting__placed) === f_s({ ...o_setting__placed, [`a_o_text__${s_sheet}`]: [] }), 'a text in a cutting file');
                assert(f_s_svg(o_setting__placed, s_sheet__file).includes('"s_text":"for you"'), 'the settings in the file');
            }
        }
    });

    Deno.test(`${o_kind.s_kind}: a page of the print shows a sheet's texts over its pictures, without the cut lines; with them when asked; the lines alone without the texts`, function(){
        let o_picture = { ...f_o_picture__fitted(f_o_picture(3000, 2000), f_a_n__bleed(o_setting), true), s_file: 'a' };
        let s_head = '<svg xmlns="http://www.w3.org/2000/svg" width="3508" height="2480" viewBox="0 0 297 210" preserveAspectRatio="none"><rect width="297" height="210" fill="#ffffff"/><g transform="translate(0 0)">';
        for(let a_o_picture of [[], [o_picture]]){
            let o_setting__text = { ...o_setting, a_o_picture__front: a_o_picture, a_o_text__front: a_o_text };
            let s_picture = f_s_picture__sheet(o_setting__text, 'front', { a: 'data:a' });
            let s_text = f_s_text__sheet(o_setting__text, 'front');
            assert(Boolean(s_picture) === Boolean(a_o_picture.length) && s_text.includes('>for you</text>'), 'what the sheet has');
            let f_s = function(s_print){ return f_s_svg__page({ ...o_setting__text, s_print }, 'front', { a: 'data:a' }, 300 / 25.4); };
            assert(f_s('picture') === `${s_head}${s_picture}${s_text}${f_s_line__sheet(o_setting__text, 'front', false)}</g></svg>`, `the pictures, ${a_o_picture.length}: ${f_s('picture').slice(0, 300)}`);
            assert(f_s('both') === `${s_head}${s_picture}${s_text}${f_s_line__sheet(o_setting__text, 'front')}</g></svg>`, `with cut lines, ${a_o_picture.length}`);
            assert(f_s('cut') === `${s_head}${f_s_line__sheet(o_setting__text, 'front')}</g></svg>` && !f_s('cut').includes('for you'), `cut lines only, ${a_o_picture.length}`);
        }
        // a sheet with neither shows its cut lines whatever is chosen
        for(let s_print of ['picture', 'both', 'cut']){
            assert(f_s_svg__page({ ...o_setting, s_print }, 'front', {}, 300 / 25.4) === `${s_head}${f_s_line__sheet(o_setting, 'front')}</g></svg>`, `nothing to print, ${s_print}`);
        }
    });
}

Deno.test('a flextangle\'s own words come first, the project\'s texts over them; the words alone are no text to take hold of', function(){
    let o_setting = { ...f_o_setting__default('flextangle'), a_o_text__front: [{ ...f_o_text(), s_text: 'Jonas', n_mm__x: 124, n_mm__y: 50 }] };
    let s_text = f_s_text__sheet(o_setting, 'front');
    assert((s_text.match(/<text /g) ?? []).length === 9 && (s_text.match(/>glue<\/text>/g) ?? []).length === 8 && (s_text.match(/data-text=/g) ?? []).length === 1, s_text);
    assert(s_text.endsWith(`${f_s_text(o_setting.a_o_text__front[0], ' data-text="0"')}</g>`) && s_text.startsWith('<g transform="translate(10 100)"><text transform="translate(26.6667 6.6667) rotate(0)" font-family="sans-serif" font-size="4" '), s_text.slice(0, 200));
    assert(f_s_text__sheet({ ...o_setting, b_glue: false }, 'front') === `<g transform="translate(10 100)">${f_s_text(o_setting.a_o_text__front[0], ' data-text="0"')}</g>`, 'without the words');
});
