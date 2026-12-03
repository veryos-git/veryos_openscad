// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The origami letter's part of the page: its fields in the panel and its words. What a
// kind's part of the page is: see calendar.page.module.js.

import { f_o_letter } from './origami_letter.module.js';
import { s_html__logo_option } from './dom.module.js';

let o_page = null;

let o_s_html = {
    size: `
        <p class="note" id="el_letter_size"></p>`,
    pattern: `
        <p class="lead">A square folded into thirds both ways: the middle square is the letter's face, the four corners become the points of a pinwheel star, which fold over the middle.</p>
        <div class="group">
            <h2>Square</h2>
            <label class="row"><span title="The square's side. Folded, the letter is a third of it">Side</span><span class="field"><input type="number" name="n_mm__square" min="30" max="1000" step="0.5" required><i>mm</i></span></label>
            <label class="row"><span title="The diagonals through the middle square too, the letter's face, as the diagram creases them. The fold seems to do without them">Cross in the middle square</span><input type="checkbox" class="switch" name="b_middle_cross"></label>
            <p class="note" id="el_letter"></p>
        </div>
        <div class="group">
            <h2>Folding</h2>
            <p class="note">Cut the square. Crease every fold both ways. Lift the four edges along the thirds: the middle square stays flat, the corners rise to points. Twist the edges flat round the middle along their slanted folds, a pinwheel. Fold the four points over the middle one after the other, the last tucked under the first.</p>
        </div>`,
    cut: `
        <p class="lead">What the knife cuts: the square, and every fold as a row of cut dashes, along which the paper folds.</p>
        <div class="group">
            <h2>Folds</h2>
            <label class="row"><span title="Length of each cut dash of a fold">Dash</span><span class="field"><input type="number" name="n_mm__dash" min="0.2" max="50" step="0.1" required><i>mm</i></span></label>
            <label class="row"><span title="Uncut between the dashes of a fold, and at both ends of each piece of it: no dash touches the outline or lies where two folds cross">Gap</span><span class="field"><input type="number" name="n_mm__gap" min="0.2" max="50" step="0.1" required><i>mm</i></span></label>
            <label class="row"><span title="Cut in dots into the top left corner, beside the diagonal: a point of the star. Left out where the corner square is too small for it">Logo in a corner</span><select name="s_logo">${s_html__logo_option}</select></label>
            <p class="note" id="el_fold"></p>
        </div>`,
    legend: `
        <li><svg viewBox="0 0 30 10"><path d="M 2 5 H 30" stroke="#0000ff" stroke-width="1.5" stroke-dasharray="2 6"/></svg>fold: cut dashes, creased both ways</li>
        <li><svg viewBox="0 0 30 10"><path d="M 2 5 H 30" stroke="#808080" stroke-width="1.5" stroke-dasharray="2 2"/></svg>the logo in dots in a corner: cut</li>
        <li><svg viewBox="0 0 30 10"><path d="M 0 5 H 30" stroke="#000000" stroke-width="1.5"/></svg>the square: cut</li>`
};

let o_part = {
    s_step: 'Square',
    s_lead__picture: 'Pictures printed where the folds will fall: the middle square is the letter\'s face, the corners the star\'s points. One over the whole square, or several.',
    o_s_html,
    f_start: function(o_page__new){ o_page = o_page__new; },
    f_limit: function(){},
    f_s_bad: function(){ return ''; },
    f_input: function(){},
    f_update: function(){
        let o_setting = o_page.f_o_setting();
        let f_s = function(n){ return String(+n.toFixed(2)); };
        let n_s = o_setting.n_mm__square;
        document.getElementById('el_letter_size').textContent = `Size ${f_s(n_s)} × ${f_s(n_s)} mm, the square's side: step 2, Square.`;
        document.getElementById('el_letter').textContent = `Folded, the letter is ${f_s(n_s / 3)} × ${f_s(n_s / 3)} mm, as large as the middle square.`;
        document.getElementById('el_fold').textContent = o_setting.s_logo !== 'none' && !f_o_letter(o_setting).b_logo_fit
            ? 'The corner square is too small for the logo: left out.' : '';
    },
    f_s_screen: function(){ return ''; },
    f_o_drag: function(){ return null; }
};

export { o_part };
