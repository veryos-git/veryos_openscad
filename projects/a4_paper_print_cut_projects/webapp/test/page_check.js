// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// deno task check
//
// The page in headless Chrome, used as a person uses it: the steps and what each shows,
// the sheet's size between the bars, fields that are wrong, windows and pictures moved,
// stretched and skewed with the pointer, a match by four points, the print measured from Chrome's PDF, the
// print's pages as PDF and PNG files read back, the cutting files; projects saved,
// opened, changed and deleted, looked up in the server's folder. All that with an
// advent calendar; then a flextangle, another kind of pattern: its own steps and
// fields, its one sheet, each logo, texts and its own words, pictures, print and files, and back and forth between the
// kinds; the home page at the first start, and with a project on screen; an origami
// letter, the third kind: its steps, fields, lines and file. Needs google-chrome
// and pdftoppm; the app is served on port 8779, its projects kept in a folder of the run.
// With a folder as argument the readme's seven pictures of the app are saved there:
// deno task check .

import { f_a_o_window, f_o_door } from '../calendar.module.js';
import { f_o_net } from '../flextangle.module.js';
import { f_a_n__box as f_a_n__box__path } from '../path.module.js';
import { f_o_setting__default, f_s_svg } from '../sheet.module.js';
import { f_a_n__px as f_a_n__left, f_a_n__from_px, f_a_n__to_px, f_a_n__handle, f_a_n__size } from '../picture.module.js';
import { f_o_page, f_a_n__box, f_o_print__png } from './chrome.js';

// a calendar's settings at the first start: what every project has and the calendar's own
let o_setting__default = f_o_setting__default('calendar');
let n_check = 0;
let a_s_failed = [];
let f_check = function(s_name, b, v__seen = ''){
    n_check++;
    if(!b){ a_s_failed.push(s_name); }
    console.log(`${b ? 'ok  ' : 'FAIL'} ${s_name}${b ? '' : `: ${JSON.stringify(v__seen)}`}`);
};
let f_b_near = function(v, v__other, n_tolerance){
    return [v].flat().every(function(n, n_idx){ return Math.abs(n - [v__other].flat()[n_idx]) <= n_tolerance; });
};
let f_a_n__round = function(a_n){ return a_n.map(function(n){ return Math.round(n * 100) / 100; }); };

let o_page = await f_o_page();
try{
    // What the page shows and holds, in one look.
    let f_o_state = function(){
        return o_page.f_v(`(function(){
            let f_b = function(v){ let el = typeof v === 'string' ? document.querySelector(v) : v; return Boolean(el) && el.getClientRects().length > 0; };
            let f_s = function(s_selector, s_name){ return [...document.querySelectorAll(s_selector)].map(function(el){ return el.dataset[s_name]; }).join(); };
            let f_a_n = function(s_selector){ let o = document.querySelector(s_selector).getBoundingClientRect(); return [o.left, o.top, o.right, o.bottom]; };
            return {
                o_setting: JSON.parse(localStorage.getItem('paper_advent_calendar')),
                s_step: document.body.dataset.step,
                s_step__open: [...document.querySelectorAll('.step')].filter(f_b).map(function(el){ return el.dataset.step; }).join(),
                s_step__current: f_s('#el_step [aria-current]', 'step'),
                s_step__bad: f_s('#el_step .bad', 'step'),
                s_sheet: [...document.querySelectorAll('.sheet')].filter(f_b).map(function(el){ return el.dataset.sheet; }).join(),
                s_sheet__checked: [...document.querySelectorAll('[name=s_sheet__shown]:checked, [name=s_sheet__picture]:checked')].map(function(el){ return el.value; }).join(),
                s_sheet__has: [...document.querySelectorAll('.seg .has input')].map(function(el){ return el.value; }).join(),
                s_sheet__picture: [...document.querySelectorAll('.sheet.has_picture')].map(function(el){ return el.dataset.sheet; }).join(),
                s_status: document.getElementById('el_status').textContent,
                b_status: f_b('#el_status'),
                n_hit: document.querySelectorAll('.sheet.shown .hit').length,
                n_hit__selected: document.querySelectorAll('.sheet.shown .hit.selected').length,
                s_own: document.getElementById('el_own_title').textContent,
                b_own: f_b('#el_own'),
                b_picture: f_b('#el_picture'),
                s_load: document.getElementById('el_picture_load').textContent + (document.getElementById('el_picture_load').classList.contains('main') ? ', main' : ''),
                s_hint: document.getElementById('el_picture_hint').textContent,
                s_title: document.getElementById('el_picture_title').textContent,
                n_handle: document.querySelectorAll('.sheet.shown .handle').length,
                b_bar: f_b('#el_match_bar'),
                b_matching: f_b('#el_matching'),
                s_match: document.getElementById('el_match_step').textContent,
                s_match__body: document.body.dataset.match ?? '',
                b_undo: f_b('#el_match_undo'),
                b_disabled: document.getElementById('el_print').disabled && document.getElementById('el_download__front').disabled && document.getElementById('el_download__back').disabled,
                n_page__disabled: [...document.querySelectorAll('[data-page]')].filter(function(el){ return el.disabled; }).length,
                a_n__window: [innerWidth, innerHeight, document.documentElement.scrollWidth, document.documentElement.scrollHeight],
                a_n__view: f_a_n('#el_view'),
                a_n__sheet: f_a_n('.sheet.shown'),
                a_n__panel: f_a_n('#el_side'),
                a_n__status: f_a_n('#el_status'),
                a_n__stage: f_a_n('#el_stage'),
                a_n__panel_scroll: [document.getElementById('el_panel').scrollWidth, document.getElementById('el_panel').clientWidth]
            };
        })()`);
    };
    // Waits for something to hold in the page, and for the projects' panel to be done
    // with what it does: a saved project's files sent, an opened one's taken in.
    let f_until = async function(s_expression){
        for(let n_try = 0; n_try < 200; n_try++){
            if(await o_page.f_v(`Boolean(${s_expression}) && !document.querySelector('[aria-busy=true]')`)){ break; }
            await o_page.f_wait(50);
        }
        await o_page.f_settle();
    };
    let f_step = function(s_step){ return o_page.f_click_on(`#el_step [data-step=${s_step}]`); };
    // The home page, in one look. A card: its name, the line about it, and where its
    // drawing has the pattern's lines, left, top, right, bottom as parts of the drawing,
    // the dots in the paper's corners left out.
    let f_o_home = function(){
        return o_page.f_v(`(function(){
            let f_b = function(v){ let el = typeof v === 'string' ? document.querySelector(v) : v; return Boolean(el) && el.getClientRects().length > 0; };
            let f_a_o = function(s_id){
                return [...document.querySelectorAll('#' + s_id + ' .card')].map(function(el){
                    let o = el.querySelector('svg').getBoundingClientRect();
                    let a_o = [...el.querySelectorAll('svg path:not([stroke="#008000"])')].map(function(el){ return el.getBoundingClientRect(); });
                    return {
                        s_name: el.querySelector('b').textContent, s_about: el.querySelector('small').textContent, a_n__card: [el.getBoundingClientRect().left, el.getBoundingClientRect().top],
                        a_n_ratio: [(Math.min(...a_o.map(function(o_path){ return o_path.left; })) - o.left) / o.width, (Math.min(...a_o.map(function(o_path){ return o_path.top; })) - o.top) / o.height,
                            (Math.max(...a_o.map(function(o_path){ return o_path.right; })) - o.left) / o.width, (Math.max(...a_o.map(function(o_path){ return o_path.bottom; })) - o.top) / o.height]
                    };
                });
            };
            let a_s_id = [...document.querySelectorAll('[id]')].map(function(el){ return el.id; });
            return {
                s_view: document.body.dataset.view,
                s_hash: location.hash,
                b_home: f_b('#el_home'),
                b_app: f_b('#el_app'),
                s_bar: [...document.querySelectorAll('#el_bar > *')].filter(f_b).map(function(el){ return el.id; }).join(),
                s_title: document.getElementById('el_home_title').textContent,
                b_screen: f_b('#el_home_screen'),
                a_o_now: f_a_o('el_home_now'),
                a_o_kind: f_a_o('el_home_kind'),
                a_o_project: f_a_o('el_home_project'),
                s_note: document.getElementById('el_home_note').textContent,
                s_question: document.querySelector('#el_home_ask .question p')?.textContent ?? '',
                s_answer: [...document.querySelectorAll('#el_home_ask button')].map(function(el){ return el.textContent; }).join(),
                a_s_id__twice: a_s_id.filter(function(s_id, n_idx){ return a_s_id.indexOf(s_id) !== n_idx; }),
                a_n__window: [innerWidth, document.documentElement.scrollWidth, document.getElementById('el_home').scrollWidth, document.getElementById('el_home').clientWidth]
            };
        })()`);
    };
    let f_s_card = function(o_card){ return `${o_card.s_name} | ${o_card.s_about}`; };
    // a press on the home page: on a card by its list and its name, or on a button of the question there
    let f_press_home = async function(s_id, s_name){
        let a_n = await o_page.f_v(`(function(){
            let el = [...document.querySelectorAll('#${s_id} button')].find(function(el){ return (el.querySelector('b') ?? el).textContent === ${JSON.stringify(s_name)}; });
            el.scrollIntoView({ block: 'nearest' });
            let o = el.getBoundingClientRect();
            return [(o.left + o.right) / 2, (o.top + o.bottom) / 2];
        })()`);
        await o_page.f_click(a_n);
    };
    // where a pattern lies on A4 landscape, 10 mm from its left and bottom, as parts of the sheet
    let f_a_n_ratio__box = function(n_mm__x, n_mm__y){ return [10 / 297, (200 - n_mm__y) / 210, (10 + n_mm__x) / 297, 200 / 210]; };
    // A place of the calendar, in its mm, in the window's pixels on the sheet shown; and how many pixels a mm is.
    let f_n_px__per_mm = async function(){
        let o_state = await f_o_state();
        return (o_state.a_n__sheet[2] - o_state.a_n__sheet[0]) / o_state.o_setting.n_mm__sheet_x;
    };
    let f_a_n__px = async function(a_n){
        let { o_setting, a_n__sheet } = await f_o_state();
        let n_px__per_mm = (a_n__sheet[2] - a_n__sheet[0]) / o_setting.n_mm__sheet_x;
        let n_mm__top = o_setting.n_mm__sheet_y - o_setting.n_mm__bottom - o_setting.n_mm__calendar_y;
        return [a_n__sheet[0] + (o_setting.n_mm__left + a_n[0]) * n_px__per_mm, a_n__sheet[1] + (n_mm__top + a_n[1]) * n_px__per_mm];
    };
    // A picture file made by the page's own canvas; s_draw draws on o_context, n_px__x by n_px__y.
    let f_s_path__picture = async function(s_name, n_px__x, n_px__y, s_draw){
        let s_url = await o_page.f_v(`(async function(){
            let el_canvas = document.createElement('canvas');
            el_canvas.width = ${n_px__x};
            el_canvas.height = ${n_px__y};
            let o_context = el_canvas.getContext('2d');
            let [n_px__x, n_px__y] = [${n_px__x}, ${n_px__y}];
            ${s_draw}
            return el_canvas.toDataURL('image/png');
        })()`);
        let s_path = `${o_page.s_path__work}/${s_name}`;
        await Deno.writeFile(s_path, Uint8Array.from(atob(s_url.split(',')[1]), function(s){ return s.charCodeAt(0); }));
        return s_path;
    };
    // A picture file loaded as the only picture of the sheet shown, s_sheet: the pictures
    // the sheet has leave first, each chosen by a click on its middle and removed.
    let f_load = async function(s_path, s_sheet){
        for(let n_try = 0; n_try < 60; n_try++){
            let a_o_picture = (await f_o_state()).o_setting[`a_o_picture__${s_sheet}`];
            if(!a_o_picture.length){ break; }
            let o_picture__top = a_o_picture[a_o_picture.length - 1];
            if(a_o_picture.length > 1){ await o_page.f_click(await f_a_n__px([o_picture__top.n_mm__x, o_picture__top.n_mm__y])); }
            await o_page.f_click_on('#el_picture_remove');
            await o_page.f_settle();
        }
        await o_page.f_choose('#el_picture_file', [s_path]);
        await f_until(`document.getElementById('el_sheet__${s_sheet}').classList.contains('has_picture') && Boolean(document.querySelector('#el_sheet__${s_sheet} image'))`);
    };

    // ---- the first start, at the app's bare address: the home page
    await o_page.f_open();
    await f_until(`document.getElementById('el_home_note').textContent !== ''`);
    let o_home = await f_o_home();
    f_check('the first start: the home page and no project, in the bar the logo and the app\'s name alone', o_home.s_view === 'home' && o_home.s_hash === '' && o_home.b_home && !o_home.b_app && o_home.s_bar === 'el_logo,el_home_title' && o_home.s_title === 'VeryOS print and cut', o_home);
    f_check('a new project of each kind, named with what it is; nothing on screen to go on with, no saved project', String(o_home.a_o_kind.map(f_s_card)) === 'Advent calendar | Two sheets of card: a front with windows and doors, a back behind it,Flextangle | One sheet: a ring of six tetrahedra that turns through its own middle,Origami letter | One square sheet: folds into a pinwheel star, then into a letter a third its size'
        && !o_home.b_screen && o_home.a_o_now.length === 0 && o_home.a_o_project.length === 0 && o_home.s_note.startsWith('None yet.') && !o_home.s_question, o_home);
    f_check('each kind\'s card draws its pattern where it lies on the sheet: the calendar 277 × 190, the net 248 × 100, the letter 190 × 190, 10 from the left and the bottom', f_b_near(o_home.a_o_kind[0].a_n_ratio, f_a_n_ratio__box(277, 190), 0.01) && f_b_near(o_home.a_o_kind[1].a_n_ratio, f_a_n_ratio__box(248, 100), 0.01) && f_b_near(o_home.a_o_kind[2].a_n_ratio, f_a_n_ratio__box(190, 190), 0.01), o_home.a_o_kind);
    f_check('no name of an element twice in the page: the cards\' lines have none', o_home.a_s_id__twice.length === 0, o_home.a_s_id__twice);
    await f_press_home('el_home_kind', 'Advent calendar');
    o_home = await f_o_home();
    f_check('a press on Advent calendar: a calendar on screen, at #project; in the bar Home, the kind, the steps and Project', o_home.s_view === 'project' && o_home.s_hash === '#project' && !o_home.b_home && o_home.b_app && o_home.s_bar === 'el_logo,el_home_open,el_kind,el_step,el_project_box'
        && await o_page.f_v(`document.getElementById('el_kind').textContent`) === 'Advent calendar', o_home);

    // ---- the steps
    let o_state = await f_o_state();
    f_check('opens on the first step, the front sheet shown', o_state.s_step === 'paper' && o_state.s_step__open === 'paper' && o_state.s_step__current === 'paper' && o_state.s_sheet === 'front', o_state);
    f_check('six steps in the bar', await o_page.f_v(`[...document.querySelectorAll('#el_step button')].map(function(el){ return el.textContent; }).join()`) === '1Paper,2Windows,3Picture,4Text,5Cuts,6Print and cut');
    let a_s_name__missing = await o_page.f_v(`${JSON.stringify(Object.keys(o_setting__default))}.filter(function(s_name){ return !document.getElementById('el_panel').elements[s_name]; })`);
    f_check('every setting has a field but the kind, the pictures, the texts, the seed and the windows\' own values', String(a_s_name__missing) === 's_kind,a_o_picture__front,a_o_picture__back,a_o_text__front,a_o_text__back,n_seed,a_o_window__own', a_s_name__missing);
    f_check('every field lies in a step', await o_page.f_v(`[...document.getElementById('el_panel').elements].every(function(el){ return el.closest('.step'); })`));
    for(let s_step of ['pattern', 'picture', 'text', 'cut', 'output', 'paper']){
        await f_step(s_step);
        o_state = await f_o_state();
        f_check(`step ${s_step}: its settings alone`, o_state.s_step === s_step && o_state.s_step__open === s_step && o_state.s_step__current === s_step, o_state);
        f_check(`step ${s_step}: the panel needs no scrolling sideways, the page none at all`, o_state.a_n__panel_scroll[0] <= o_state.a_n__panel_scroll[1] && o_state.a_n__window[2] <= o_state.a_n__window[0] && o_state.a_n__window[3] <= o_state.a_n__window[1], o_state.a_n__window);
    }
    for(let s_step of ['pattern', 'picture', 'text', 'cut', 'output']){
        await o_page.f_click_on('.step:not([hidden]) .next button');
        f_check(`Next leads to step ${s_step}`, (await f_o_state()).s_step__open === s_step);
    }
    f_check('the last step has no Next', await o_page.f_v(`!document.querySelector('.step:not([hidden]) .next')`));

    // ---- the sheet between the bars
    let f_check_fit = async function(s_name, n_ratio){
        let { a_n__view, a_n__sheet, a_n__window } = await f_o_state();
        let a_n__around = [a_n__sheet[0] - a_n__view[0], a_n__sheet[1] - a_n__view[1], a_n__view[2] - a_n__sheet[2], a_n__view[3] - a_n__sheet[3]];
        f_check(`${s_name}: the sheet fits its place, 20 pixels and more around it, and touches it along one side`,
            a_n__around.every(function(n){ return n >= 20; }) && Math.min(...a_n__around) <= 29 && f_b_near((a_n__sheet[2] - a_n__sheet[0]) / (a_n__sheet[3] - a_n__sheet[1]), n_ratio, 0.01)
            && a_n__window[2] <= a_n__window[0], [a_n__around, a_n__window]);
    };
    await f_step('paper');
    await f_check_fit('1500 x 950', 297 / 210);
    await o_page.f_fill('el_format', '210 297');
    o_state = await f_o_state();
    f_check('format A4 portrait: the sheet is 210 x 297', o_state.o_setting.n_mm__sheet_x === 210 && o_state.o_setting.n_mm__sheet_y === 297, o_state.o_setting);
    f_check('what is wrong is said under the settings, in view', o_state.s_status.includes('The calendar reaches over the sheet\'s edge: right') && o_state.b_status && o_state.a_n__status[3] - o_state.a_n__status[1] >= 20
        && o_state.a_n__status[3] <= o_state.a_n__window[1] && o_state.a_n__status[2] <= o_state.a_n__view[0] + 1, [o_state.s_status, o_state.a_n__status]);
    await f_check_fit('A4 portrait', 210 / 297);
    await o_page.f_fill('n_mm__sheet_x', 300);
    f_check('a size of its own: the format says so', await o_page.f_v(`document.getElementById('el_format').selectedOptions[0].textContent`) === 'Own size');
    await o_page.f_fill('el_format', '297 210');
    f_check('format A4 landscape again, nothing wrong', (await f_o_state()).s_status === '' && await o_page.f_v(`document.getElementById('el_panel').elements.n_mm__sheet_y.value`) === '210');
    for(let [n_x, n_y] of [[1100, 700], [800, 600]]){
        await o_page.f_size(n_x, n_y);
        await f_check_fit(`${n_x} x ${n_y}`, 297 / 210);
    }
    await o_page.f_size(400, 800);
    for(let s_step of ['paper', 'pattern', 'picture', 'text', 'cut', 'output']){
        await f_step(s_step);
        o_state = await f_o_state();
        f_check(`400 wide, step ${s_step}: the sheet over the settings, nothing wider than the window`, o_state.a_n__stage[3] <= o_state.a_n__panel[1] + 1 && o_state.a_n__window[2] <= 400 && o_state.a_n__panel_scroll[0] <= o_state.a_n__panel_scroll[1]
            && o_state.a_n__sheet[0] >= o_state.a_n__view[0] && o_state.a_n__sheet[2] <= o_state.a_n__view[2] && o_state.a_n__sheet[3] <= o_state.a_n__view[3], o_state);
    }
    await o_page.f_size(1500, 950);
    await f_step('paper');

    // zoom: twice and four times as large, the view's middle stays on its place of the sheet
    let f_a_n_ratio = async function(){
        let { a_n__view, a_n__sheet } = await f_o_state();
        return [((a_n__view[0] + a_n__view[2]) / 2 - a_n__sheet[0]) / (a_n__sheet[2] - a_n__sheet[0]), ((a_n__view[1] + a_n__view[3]) / 2 - a_n__sheet[1]) / (a_n__sheet[3] - a_n__sheet[1])];
    };
    let n_px__fit = (await f_o_state()).a_n__sheet[2] - (await f_o_state()).a_n__sheet[0];
    await o_page.f_click_on('[name=n_zoom][value="2"] + span');
    o_state = await f_o_state();
    f_check('zoom 2: twice as wide, its middle still in the middle', f_b_near(o_state.a_n__sheet[2] - o_state.a_n__sheet[0], 2 * n_px__fit, 1) && f_b_near(await f_a_n_ratio(), [0.5, 0.5], 0.005), await f_a_n_ratio());
    await o_page.f_v(`document.getElementById('el_scroll').scrollBy(-300, 200)`);
    let a_n_ratio = await f_a_n_ratio();
    await o_page.f_click_on('[name=n_zoom][value="4"] + span');
    o_state = await f_o_state();
    f_check('zoom 4: four times as wide, what was in the middle stays there', f_b_near(o_state.a_n__sheet[2] - o_state.a_n__sheet[0], 4 * n_px__fit, 2) && f_b_near(await f_a_n_ratio(), a_n_ratio, 0.005), [a_n_ratio, await f_a_n_ratio()]);
    await o_page.f_click_on('[name=n_zoom][value="1"] + span');
    await f_check_fit('zoom back to fit', 297 / 210);

    // the other sheet, and both kept over a reload
    await o_page.f_click_on('[name=s_sheet__shown][value=back] + span');
    await f_step('cut');
    o_state = await f_o_state();
    f_check('Back: the back sheet alone, said to be seen from the front', o_state.s_sheet === 'back' && o_state.s_sheet__checked === 'back,back' && await o_page.f_v(`document.getElementById('el_shown_note').textContent`) === 'as seen from the front', o_state);
    await o_page.f_open('#project');
    o_state = await f_o_state();
    f_check('a reload keeps the step and the sheet shown', o_state.s_step__open === 'cut' && o_state.s_sheet === 'back', o_state);
    await o_page.f_click_on('[name=s_sheet__shown][value=front] + span');

    // the lines' legend
    await o_page.f_click_on('#el_legend_box summary');
    let a_n__legend = await o_page.f_v(`(function(){ let o = document.getElementById('el_legend').getBoundingClientRect(); return [o.left, o.top, o.right, o.bottom, document.querySelectorAll('#el_legend li').length]; })()`);
    f_check('Line colours: the legend opens in the window, 8 kinds of line', a_n__legend[0] >= 0 && a_n__legend[2] <= 1500 && a_n__legend[3] <= 950 && a_n__legend[3] > a_n__legend[1] && a_n__legend[4] === 8, a_n__legend);
    await o_page.f_click(await f_a_n__px([138, 95]));
    f_check('a press beside it closes it', await o_page.f_v(`!document.getElementById('el_legend_box').open`));

    // ---- fields that are wrong
    await f_step('paper');
    await o_page.f_fill('n_mm__margin', 500);
    o_state = await f_o_state();
    f_check('a field that is wrong in another step: said with its step, the step marked, no print and no files', o_state.s_status.startsWith('Windows, Margin: ') && o_state.s_step__bad === 'pattern' && o_state.b_disabled && o_state.n_page__disabled === 4, o_state.s_status);
    await f_step('output');
    f_check('the steps still open with it', (await f_o_state()).s_step__open === 'output');
    await o_page.f_fill('n_mm__margin', 15);
    o_state = await f_o_state();
    f_check('put right: nothing said, nothing marked', o_state.s_status === '' && o_state.s_step__bad === '' && !o_state.b_disabled && o_state.n_page__disabled === 0 && !o_state.b_status, o_state.s_status);
    await o_page.f_fill('n_mm__sheet_x', 10);
    f_check('one of two fields in a row is named by itself', (await f_o_state()).s_status.startsWith('Paper, Sheet\'s width: '), (await f_o_state()).s_status);
    await o_page.f_fill('n_mm__sheet_x', 297);
    await f_step('pattern');
    for(let s_shape of ['rect', 'arch', 'round']){ await o_page.f_click_on(`.chips label:has([value=${s_shape}])`); }
    o_state = await f_o_state();
    f_check('no shape chosen: said', o_state.s_status === 'Windows, Shapes: choose one at least' && o_state.s_step__bad === 'pattern', o_state.s_status);
    for(let s_shape of ['rect', 'round']){ await o_page.f_click_on(`.chips label:has([value=${s_shape}])`); }
    o_state = await f_o_state();
    f_check('shapes chosen by their chips', String(o_state.o_setting.a_s_shape) === 'rect,round' && o_state.s_status === '', o_state.o_setting.a_s_shape);
    await o_page.f_click_on('.chips label:has([value=arch])');
    await o_page.f_click_on('.chips label:has([value=top])');
    f_check('a door chosen by its chip', String((await f_o_state()).o_setting.a_s_door) === 'left,right,top,double');
    await o_page.f_click_on('.chips label:has([value=top])');
    await o_page.f_click_on('#el_shuffle');
    f_check('Shuffle deals anew', (await f_o_state()).o_setting.n_seed === 2);
    await f_step('paper');
    await o_page.f_fill('n_mm__left', 2);
    o_state = await f_o_state();
    f_check('the calendar in the printer\'s margin: said under the settings, the distances with the fields', o_state.s_status.includes('The calendar lies in the printer\'s margin') && await o_page.f_v(`document.getElementById('el_place').textContent`) === 'That leaves 18 mm to the sheet\'s right edge and 10 mm to its top.', o_state.s_status);
    await o_page.f_fill('n_mm__left', 10);

    // ---- windows
    let f_a_n__window = async function(n_idx){
        let o_window = f_a_o_window((await f_o_state()).o_setting)[n_idx];
        return [o_window.n_mm__x, o_window.n_mm__y];
    };
    f_check('step Paper: no window to take hold of', (await f_o_state()).n_hit === 0);
    let s_setting = JSON.stringify((await f_o_state()).o_setting);
    await o_page.f_drag(await f_a_n__px(await f_a_n__window(2)), await f_a_n__px([100, 100]));
    f_check('step Paper: a drag on the sheet changes nothing', JSON.stringify((await f_o_state()).o_setting) === s_setting);
    await f_step('pattern');
    o_state = await f_o_state();
    f_check('step Windows: 24 to take hold of, none chosen', o_state.n_hit === 24 && o_state.s_own === 'One window' && !o_state.b_own, o_state);
    let a_n__before = await f_a_n__window(2);
    await o_page.f_click(await f_a_n__px(a_n__before));
    o_state = await f_o_state();
    f_check('a click chooses a window and moves nothing', o_state.s_own === 'Window 3 of 24' && o_state.b_own && o_state.n_hit__selected === 1 && !o_state.o_setting.a_o_window__own[2], o_state.s_own);
    f_check('its fields show its place', await o_page.f_v(`[document.getElementById('el_panel').elements.own__n_mm__x.value, document.getElementById('el_panel').elements.own__n_mm__y.value].join()`) === a_n__before.join());
    // Chrome's own box of the close-up's lines, against the window's
    let a_n__detail = await o_page.f_v(`(function(){ let o = document.querySelector('#el_detail g').getBBox(); return [o.x + o.width / 2, o.y + o.height / 2, o.width, o.height]; })()`);
    f_check('its close-up is drawn: the lines lie around its middle, 32 wide and high', f_b_near(a_n__detail.slice(0, 2), a_n__before, 1.5) && f_b_near(a_n__detail.slice(2), [32, 32], 0.01) && !(await o_page.f_v(`document.getElementById('el_detail').innerHTML`)).includes('NaN'), a_n__detail);
    let n_px__per_mm = await f_n_px__per_mm();
    let a_n__from = await f_a_n__px(a_n__before);
    await o_page.f_drag(a_n__from, [a_n__from[0] + 40, a_n__from[1] + 22]);
    let a_n__after = await f_a_n__window(2);
    f_check('a drag moves it, in steps of 0.5 mm', f_b_near(a_n__after, [a_n__before[0] + 40 / n_px__per_mm, a_n__before[1] + 22 / n_px__per_mm], 0.26) && a_n__after.every(function(n){ return n * 2 === Math.round(n * 2); }) && a_n__after[0] !== a_n__before[0], [a_n__before, a_n__after]);
    await o_page.f_size(1500, 600);
    await o_page.f_v(`document.getElementById('el_panel').scrollTop = 0`);
    await o_page.f_click(await f_a_n__px(await f_a_n__window(7)));
    let a_n__own = await o_page.f_v(`(function(){ let o = document.getElementById('el_own_group').getBoundingClientRect(); let o_panel = document.getElementById('el_panel').getBoundingClientRect(); return [o.top - o_panel.top, o_panel.bottom - o.bottom]; })()`);
    f_check('in a low window a chosen window\'s fields come into view', a_n__own[0] >= -1 && a_n__own[1] >= -1 && (await f_o_state()).s_own === 'Window 8 of 24', a_n__own);
    await o_page.f_size(1500, 950);
    await o_page.f_click_on('[name=s_sheet__shown][value=back] + span');
    o_state = await f_o_state();
    f_check('the back sheet has the windows too', o_state.s_sheet === 'back' && o_state.n_hit === 24 && o_state.n_hit__selected === 1, o_state);
    let a_n__opening = await o_page.f_v(`(function(){ let o = document.querySelectorAll('#el_sheet__back .opening')[2].getBBox(); return [o.x, o.y, o.x + o.width, o.y + o.height]; })()`);
    let a_n__opening_module = f_a_n__box__path([f_o_door(f_a_o_window(o_state.o_setting)[2], o_state.o_setting).a_o_seg__opening]);
    f_check('on the back the moved window opens where the front has it', f_b_near(a_n__opening, a_n__opening_module, 0.01) && f_b_near((a_n__opening[1] + a_n__opening[3]) / 2, a_n__after[1], 0.01), [a_n__opening, a_n__opening_module]);
    await o_page.f_click(await f_a_n__px(await f_a_n__window(4)));
    f_check('a click on the back sheet chooses a window as well', (await f_o_state()).s_own === 'Window 5 of 24');
    await o_page.f_click_on('[name=s_sheet__shown][value=front] + span');
    await o_page.f_click(await f_a_n__px(a_n__after));
    await o_page.f_fill('own__n_mm__size_x', 40);
    await o_page.f_fill('own__s_shape', 'round');
    await o_page.f_fill('own__s_door', 'top');
    o_state = await f_o_state();
    f_check('a window\'s own size, shape and door', JSON.stringify(o_state.o_setting.a_o_window__own[2]) === JSON.stringify({ n_mm__x: a_n__after[0], n_mm__y: a_n__after[1], n_mm__size_x: 40, s_shape: 'round', s_door: 'top' }), o_state.o_setting.a_o_window__own[2]);
    await o_page.f_click_on('#el_own_reset');
    f_check('Back to the grid drops them', !(await f_o_state()).o_setting.a_o_window__own[2] && f_b_near(await f_a_n__window(2), a_n__before, 0));
    await o_page.f_click(await f_a_n__px([4, 4]));
    o_state = await f_o_state();
    f_check('a click beside the windows: none chosen', o_state.s_own === 'One window' && !o_state.b_own && o_state.n_hit__selected === 0, o_state.s_own);
    await o_page.f_fill('n_window', 12);
    f_check('12 windows', (await f_o_state()).n_hit === 12 && await o_page.f_v(`document.getElementById('el_size').textContent`) === '12 windows in 2 rows, 41.17 × 80 mm from one to the next.', await o_page.f_v(`document.getElementById('el_size').textContent`));
    await o_page.f_fill('n_window', 24);

    // ---- a picture
    let s_path__front = await f_s_path__picture('front.png', 3000, 2000, `
        let o_gradient = o_context.createLinearGradient(0, 0, n_px__x, n_px__y);
        o_gradient.addColorStop(0, '#31408f'); o_gradient.addColorStop(0.5, '#b0505a'); o_gradient.addColorStop(1, '#e0b040');
        o_context.fillStyle = o_gradient;
        o_context.fillRect(0, 0, n_px__x, n_px__y);
        o_context.strokeStyle = '#ffffff60'; o_context.lineWidth = 3;
        for(let n = 0; n <= n_px__x; n += 100){ o_context.strokeRect(n, -5, 100, n_px__y + 10); o_context.strokeRect(-5, n, n_px__x + 10, 100); }
        o_context.font = 'bold 130px sans-serif'; o_context.textBaseline = 'middle'; o_context.textAlign = 'center';
        for(let [s, s_colour, n_x, n_y] of [['TL', '#ff0000', 0, 0], ['TR', '#00c000', 1, 0], ['BL', '#0040ff', 0, 1], ['BR', '#ffd800', 1, 1]]){
            o_context.fillStyle = s_colour; o_context.fillRect(n_x * (n_px__x - 260), n_y * (n_px__y - 260), 260, 260);
            o_context.fillStyle = '#101010'; o_context.fillText(s, n_x * (n_px__x - 260) + 130, n_y * (n_px__y - 260) + 130);
        }
        o_context.fillStyle = '#ffffff'; o_context.fillText('FRONT PICTURE', n_px__x / 2, n_px__y / 2);`);
    // the back's picture: the calendar and its bleed at 10 pixels a mm, a numbered dot behind every window
    let s_path__back = await f_s_path__picture('back.png', 2810, 1940, `
        o_context.fillStyle = '#f8efcc';
        o_context.fillRect(0, 0, n_px__x, n_px__y);
        o_context.font = 'bold 130px sans-serif'; o_context.textBaseline = 'middle'; o_context.textAlign = 'center';
        ${JSON.stringify(f_a_o_window(o_setting__default).map(function(o_window){ return [o_window.n_mm__x, o_window.n_mm__y]; }))}.forEach(function([n_x, n_y], n_idx){
            o_context.fillStyle = 'hsl(' + (340 - n_idx * 7) + ' 55% 50%)';
            o_context.beginPath(); o_context.arc((n_x + 2) * 10, (n_y + 2) * 10, 150, 0, 7); o_context.fill();
            o_context.fillStyle = '#ffffff'; o_context.fillText(n_idx + 1, (n_x + 2) * 10, (n_y + 2) * 10 + 8);
        });`);
    let s_path__text = `${o_page.s_path__work}/text.txt`;
    await Deno.writeTextFile(s_path__text, 'no picture');
    // whether two pictures lie the same way, to a millionth by default
    let f_b_same_picture = function(o_picture, o_picture__other, n_tolerance = 1e-6){
        return ['n_mm__x', 'n_mm__y', 'n_mm__size_x', 'n_ratio__stretch', 'n_deg', 'n_deg__skew', 'a_n_ratio__crop'].every(function(s_name){ return f_b_near(o_picture[s_name], o_picture__other[s_name], n_tolerance); })
            && o_picture.b_flip_x === o_picture__other.b_flip_x && o_picture.b_flip_y === o_picture__other.b_flip_y && o_picture.n_px__x === o_picture__other.n_px__x && o_picture.n_px__y === o_picture__other.n_px__y;
    };
    // a sheet's first picture, its only one in most of what follows
    let f_o_picture = async function(s_sheet = 'front'){ return (await f_o_state()).o_setting[`a_o_picture__${s_sheet}`][0] ?? null; };

    await f_step('picture');
    o_state = await f_o_state();
    f_check('step Picture, none yet: Load pictures is the thing to press', o_state.s_load === 'Load pictures, main' && !o_state.b_picture && o_state.s_hint.startsWith('None yet.') && o_state.s_title === 'Pictures of the front sheet' && o_state.n_hit === 0, o_state);
    await f_load(s_path__front, 'front');
    o_state = await f_o_state();
    let o_picture = o_state.o_setting.a_o_picture__front[0];
    f_check('a picture loaded: it fills the calendar and its bleed', o_picture.n_px__x === 3000 && o_picture.n_px__y === 2000 && String([o_picture.n_mm__x, o_picture.n_mm__y, o_picture.n_mm__size_x]) === '138.5,95,291', o_picture);
    f_check('the panel shows its tools, its size, and which sheet has one', o_state.b_picture && o_state.s_load === 'Add pictures' && o_state.s_hint === '3000 × 2000 pixels, shown 291 × 194 mm: 262 pixels per inch.' && o_state.s_sheet__has === 'front' && o_state.n_handle === 9 && o_state.s_status === '', o_state);
    let f_a_n__image = async function(s_sheet = 'front'){
        // Chrome's own box of the picture, in the sheet's mm
        let a_n = await o_page.f_v(`(function(){ let o = document.querySelector('#el_sheet__${s_sheet} use').getBoundingClientRect(); let o_sheet = document.querySelector('#el_sheet__${s_sheet} > svg').getBoundingClientRect(); return [o.left - o_sheet.left, o.top - o_sheet.top, o.right - o_sheet.left, o.bottom - o_sheet.top]; })()`);
        let n_px__per_mm__now = await f_n_px__per_mm();
        return a_n.map(function(n){ return n / n_px__per_mm__now; });
    };
    f_check('Chrome draws it there', f_b_near(await f_a_n__image(), [3, 8, 294, 202], 0.05), await f_a_n__image());
    f_check('with a picture\'s tools the panel needs no scrolling sideways', o_state.a_n__panel_scroll[0] <= o_state.a_n__panel_scroll[1], o_state.a_n__panel_scroll);
    a_n__from = await f_a_n__px([100, 60]);
    await o_page.f_drag(a_n__from, [a_n__from[0] + 30, a_n__from[1] - 20]);
    let o_picture__moved = await f_o_picture();
    f_check('a drag moves it', f_b_near([o_picture__moved.n_mm__x, o_picture__moved.n_mm__y], [138.5 + 30 / n_px__per_mm, 95 - 20 / n_px__per_mm], 0.011) && o_picture__moved.n_mm__size_x === 291, o_picture__moved);
    await o_page.f_click_on('[data-picture=contain]');
    o_picture = await f_o_picture();
    f_check('Fit: as large as fits into the calendar, and the calendar is said to stay blank in part', f_b_near([o_picture.n_mm__x, o_picture.n_mm__y, o_picture.n_mm__size_x], [138.5, 95, 277], 1e-9) && (await f_o_state()).s_status === 'The front picture leaves a part of the calendar blank', o_picture);
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture, [1, 1]));
    await o_page.f_drag(a_n__from, [a_n__from[0] - 90, a_n__from[1] - 60]);
    let o_picture__sized = await f_o_picture();
    f_check('a corner sizes it: the corner across stays, nothing is stretched', f_b_near(f_a_n__handle(o_picture__sized, [-1, -1]), f_a_n__handle(o_picture, [-1, -1]), 0.011) && f_b_near(o_picture__sized.n_mm__size_x, 277 - 90 / n_px__per_mm, 0.02)
        && f_b_near(f_a_n__size(o_picture__sized)[0] / f_a_n__size(o_picture__sized)[1], 1.5, 1e-9), o_picture__sized);
    f_check('one picture on the sheet is the chosen one: no order to change, its handles say what they do', await o_page.f_v(`[...document.querySelectorAll('[data-order]')].every(function(el){ return el.disabled; }) && [...document.querySelectorAll('.sheet.shown .handle title')].map(function(el){ return el.textContent; }).filter(function(s, n_idx, a_s){ return a_s.indexOf(s) === n_idx; }).join(' | ')`)
        === 'Drag to size, with Shift out of its shape | Drag to stretch, with Ctrl to skew | Drag to turn, with Shift in steps of 15°');
    // Crop on: the handles cut off
    await o_page.f_click_on('#el_crop');
    f_check('Crop on: the frame is dashed, every handle but the ring says crop', await o_page.f_v(`document.getElementById('el_crop').getAttribute('aria-pressed') === 'true' && document.querySelector('.sheet.shown polygon.frame').classList.contains('crop') && [...document.querySelectorAll('.sheet.shown .handle[data-sign] title')].every(function(el){ return el.textContent === 'Drag to crop'; })`));
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture__sized, [1, 0]));
    await o_page.f_drag(a_n__from, [a_n__from[0] - 50, a_n__from[1]]);
    let o_picture__cropped = await f_o_picture();
    f_check('a side crops it: the other side stays, and what is left stays where it is', f_b_near(f_a_n__handle(o_picture__cropped, [-1, 0]), f_a_n__handle(o_picture__sized, [-1, 0]), 0.011) && f_b_near(o_picture__cropped.a_n_ratio__crop[2], 50 / n_px__per_mm / o_picture__sized.n_mm__size_x, 0.001)
        && f_b_near(f_a_n__from_px(o_picture__cropped, [600, 900]), f_a_n__from_px(o_picture__sized, [600, 900]), 0.011), o_picture__cropped);
    f_check('the crop\'s field shows it in %', f_b_near(Number(await o_page.f_v(`document.getElementById('el_panel').elements.picture__crop_2.value`)), o_picture__cropped.a_n_ratio__crop[2] * 100, 0.006));
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture__cropped, [-1, -1]));
    await o_page.f_drag(a_n__from, [a_n__from[0] + 40, a_n__from[1] + 30]);
    let o_picture__cornered = await f_o_picture();
    f_check('a corner crops at both its sides: left and top cut off by what the pointer moved, the corner across and what is left stay', f_b_near([o_picture__cornered.a_n_ratio__crop[0] * 3000, o_picture__cornered.a_n_ratio__crop[1] * 2000].map(function(n_px, n_idx){ return n_px * f_a_n__size(o_picture__cropped)[n_idx] / f_a_n__left(o_picture__cropped)[2 + n_idx]; }), [40 / n_px__per_mm, 30 / n_px__per_mm], 0.03)
        && f_b_near(f_a_n__handle(o_picture__cornered, [1, 1]), f_a_n__handle(o_picture__cropped, [1, 1]), 0.02) && f_b_near(f_a_n__from_px(o_picture__cornered, [1500, 1200]), f_a_n__from_px(o_picture__cropped, [1500, 1200]), 0.02) && o_picture__cornered.a_n_ratio__crop[2] === o_picture__cropped.a_n_ratio__crop[2], o_picture__cornered);
    await o_page.f_fill('picture__crop_0', 0);
    await o_page.f_fill('picture__crop_1', 0);
    await o_page.f_click_on('#el_crop');
    f_check('Crop off: the handles size and stretch again', await o_page.f_v(`document.getElementById('el_crop').getAttribute('aria-pressed') === 'false' && !document.querySelector('.sheet.shown polygon.frame').classList.contains('crop')`) && f_b_same_picture(await f_o_picture(), o_picture__cropped, 0.01), await f_o_picture());
    o_picture__cropped = await f_o_picture();
    // a corner with Shift: both its sides follow the pointer
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture__cropped, [1, 1]));
    await o_page.f_drag(a_n__from, [a_n__from[0] - 30, a_n__from[1] + 24], 8);
    let o_picture__free = await f_o_picture();
    f_check('a corner with Shift: 30 pixels narrower and 24 higher, out of its shape, the corner across stays, nothing cut off', f_b_near(f_a_n__size(o_picture__free), [f_a_n__size(o_picture__cropped)[0] - 30 / n_px__per_mm, f_a_n__size(o_picture__cropped)[1] + 24 / n_px__per_mm], 0.03)
        && f_b_near(f_a_n__handle(o_picture__free, [-1, -1]), f_a_n__handle(o_picture__cropped, [-1, -1]), 0.02) && String(o_picture__free.a_n_ratio__crop) === String(o_picture__cropped.a_n_ratio__crop) && o_picture__free.n_ratio__stretch > 1.05, o_picture__free);
    await o_page.f_fill('picture__stretch', 100);
    await o_page.f_fill('picture__n_mm__size_x', o_picture__cropped.n_mm__size_x);
    await o_page.f_fill('picture__n_mm__x', o_picture__cropped.n_mm__x);
    await o_page.f_fill('picture__n_mm__y', o_picture__cropped.n_mm__y);
    f_check('by the fields as it was', f_b_same_picture(await f_o_picture(), o_picture__cropped), await f_o_picture());
    await o_page.f_wheel(await f_a_n__px([60, 70]), -200, 2);
    let o_picture__scaled = await f_o_picture();
    f_check('Ctrl and the wheel size it under the pointer', f_b_near(o_picture__scaled.n_mm__size_x / o_picture__cropped.n_mm__size_x, Math.exp(0.2), 0.001) && f_b_near(f_a_n__to_px(o_picture__scaled, [60, 70]), f_a_n__to_px(o_picture__cropped, [60, 70]), 0.6), [f_a_n__to_px(o_picture__scaled, [60, 70]), f_a_n__to_px(o_picture__cropped, [60, 70])]);
    await o_page.f_click_on('[data-picture=turn_right]');
    await o_page.f_click_on('[data-picture=flip_x]');
    o_picture = await f_o_picture();
    f_check('Turn and Mirror', o_picture.n_deg === 90 && o_picture.b_flip_x && !o_picture.b_flip_y, o_picture);
    await o_page.f_click_on('[data-picture=turn_left]');
    await o_page.f_click_on('[data-picture=flip_x]');
    await o_page.f_click_on('[data-picture=flip_y]');
    o_picture = await f_o_picture();
    f_check('and back, top for bottom', o_picture.n_deg === 0 && !o_picture.b_flip_x && o_picture.b_flip_y, o_picture);
    await o_page.f_click_on('[data-picture=flip_y]');
    // the ring at the picture's top turns it: as far as the pointer goes around the picture's middle
    o_picture = await f_o_picture();
    a_n__from = await o_page.f_v(`(function(){ let o = document.querySelector('.sheet.shown .handle.turn').getBoundingClientRect(); return [(o.left + o.right) / 2, (o.top + o.bottom) / 2]; })()`);
    let a_n__middle = await f_a_n__px([o_picture.n_mm__x, o_picture.n_mm__y]);
    let f_n_deg__around = function(a_n){ return Math.atan2(a_n[1] - a_n__middle[1], a_n[0] - a_n__middle[0]) * 180 / Math.PI; };
    await o_page.f_drag(a_n__from, [a_n__from[0] + 6, a_n__from[1] + 1]);
    let o_picture__turned = await f_o_picture();
    let n_deg__turned = f_n_deg__around([a_n__from[0] + 6, a_n__from[1] + 1]) - f_n_deg__around(a_n__from);
    f_check('the ring at its top turns it slightly: 6 pixels of the pointer, about a degree, its middle and size stay', f_b_near(o_picture__turned.n_deg, n_deg__turned, 0.006) && n_deg__turned > 0.5 && n_deg__turned < 3
        && o_picture__turned.n_mm__x === o_picture.n_mm__x && o_picture__turned.n_mm__y === o_picture.n_mm__y && o_picture__turned.n_mm__size_x === o_picture.n_mm__size_x, [o_picture__turned.n_deg, n_deg__turned]);
    f_check('the field shows the turn', Number(await o_page.f_v(`document.getElementById('el_panel').elements.picture__n_deg.value`)) === o_picture__turned.n_deg);
    a_n__from = await o_page.f_v(`(function(){ let o = document.querySelector('.sheet.shown .handle.turn').getBoundingClientRect(); return [(o.left + o.right) / 2, (o.top + o.bottom) / 2]; })()`);
    await o_page.f_drag(a_n__from, [a_n__from[0] + 150, a_n__from[1] + 30], 8);
    let n_deg__free = o_picture__turned.n_deg + f_n_deg__around([a_n__from[0] + 150, a_n__from[1] + 30]) - f_n_deg__around(a_n__from);
    f_check('the ring with Shift: turned in steps of 15°, to the step nearest to where the pointer went', (await f_o_picture()).n_deg % 15 === 0 && (await f_o_picture()).n_deg >= 15 && Math.abs((await f_o_picture()).n_deg - n_deg__free) <= 7.5, [(await f_o_picture()).n_deg, n_deg__free]);
    await o_page.f_fill('picture__crop_2', 0);
    await o_page.f_fill('picture__crop_1', 10);
    await o_page.f_fill('picture__n_mm__x', 120);
    await o_page.f_fill('picture__n_mm__size_x', 300);
    await o_page.f_fill('picture__n_deg', 15);
    o_picture = await f_o_picture();
    f_check('the fields set middle, width, turn and crop', String(o_picture.a_n_ratio__crop) === '0,0.1,0,0' && o_picture.n_mm__x === 120 && o_picture.n_mm__size_x === 300 && o_picture.n_deg === 15, o_picture);
    await o_page.f_fill('picture__crop_1', 0);
    await o_page.f_fill('picture__n_deg', 0);
    await o_page.f_click_on('[data-picture=cover]');
    o_picture = await f_o_picture();
    f_check('Fill: over the calendar and its bleed again, nothing wrong', String([o_picture.n_mm__x, o_picture.n_mm__y, o_picture.n_mm__size_x]) === '138.5,95,291' && (await f_o_state()).s_status === '', o_picture);
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview.png`); }
    // the handles stay in view: a picture far larger than the sheet, then a sheet far larger than its place
    let f_a_o_handle = function(){
        return o_page.f_v(`(function(){
            let o_view = document.getElementById('el_scroll').getBoundingClientRect();
            return [...document.querySelectorAll('.sheet.shown .handle')].map(function(el){
                let o = el.getBoundingClientRect();
                let a_n = [(o.left + o.right) / 2, (o.top + o.bottom) / 2];
                return { s_sign: el.dataset.sign, a_n, b_in: o.left >= o_view.left && o.top >= o_view.top && o.right <= o_view.right && o.bottom <= o_view.bottom, b_hit: document.elementFromPoint(a_n[0], a_n[1]) === el };
            });
        })()`);
    };
    // eight on the frame and the one that turns, each whole in the view, to be taken hold of, and apart from the others
    let f_b_handles = function(a_o_handle){
        return a_o_handle.length === 9 && a_o_handle.every(function(o_handle){ return o_handle.b_in && o_handle.b_hit; })
            && new Set(a_o_handle.map(function(o_handle){ return o_handle.a_n.map(Math.round).join(); })).size === 9;
    };
    let a_o_handle = await f_a_o_handle();
    f_check('a picture in view: its handles sit on its corners and sides', f_b_handles(a_o_handle) && f_b_near(a_o_handle.find(function(o_handle){ return o_handle.s_sign === '1,1'; }).a_n, await f_a_n__px(f_a_n__handle(o_picture, [1, 1])), 0.6), a_o_handle);
    await o_page.f_fill('picture__n_mm__size_x', 900);
    o_picture = await f_o_picture();
    a_o_handle = await f_a_o_handle();
    f_check('a picture of 900 × 600 mm, its corners far outside the sheet: all nine handles in view', f_b_handles(a_o_handle), a_o_handle);
    a_n__from = a_o_handle.find(function(o_handle){ return o_handle.s_sign === '1,1'; }).a_n;
    await o_page.f_drag(a_n__from, [a_n__from[0] - 90, a_n__from[1] - 60]);
    o_picture__sized = await f_o_picture();
    f_check('a corner taken where its handle is drawn sizes the picture by what the pointer moves', f_b_near(o_picture__sized.n_mm__size_x, 900 - 90 / n_px__per_mm, 0.02) && f_b_near(f_a_n__handle(o_picture__sized, [-1, -1]), f_a_n__handle(o_picture, [-1, -1]), 0.011), o_picture__sized);
    await o_page.f_click_on('[name=n_zoom][value="4"] + span');
    await o_page.f_v(`document.getElementById('el_scroll').scrollBy(700, 400)`);
    await o_page.f_settle();
    a_o_handle = await f_a_o_handle();
    f_check('zoom 4, the sheet moved in its place: all nine handles in view', f_b_handles(a_o_handle) && (await f_o_state()).a_n__sheet[0] < -500, a_o_handle);
    await o_page.f_click_on('[name=n_zoom][value="1"] + span');
    await o_page.f_click_on('[data-picture=cover]');

    // stretched and skewed: by the button, by a side's handle, by the fields. The calendar lies 10 mm from the sheet's left and top.
    let f_a_n__on_sheet = function(o_picture, a_n__sign){ return f_a_n__handle(o_picture, a_n__sign).map(function(n){ return n + 10; }); };
    await o_page.f_click_on('[data-picture=spread]');
    o_picture = await f_o_picture();
    f_check('Stretch: the picture is the calendar and its bleed, 281 × 194 mm, out of its shape, and Chrome draws it there', f_b_near(f_a_n__size(o_picture), [281, 194], 1e-9) && f_b_near([o_picture.n_mm__x, o_picture.n_mm__y], [138.5, 95], 1e-9)
        && f_b_near(await f_a_n__image(), [8, 8, 289, 202], 0.05) && (await f_o_state()).s_status === '', [o_picture, await f_a_n__image()]);
    f_check('its height is said in % of what its shape gives, and how fine it is at the least', f_b_near(Number(await o_page.f_v(`document.getElementById('el_panel').elements.picture__stretch.value`)), 194 / (281 / 1.5) * 100, 0.006)
        && (await f_o_state()).s_hint === '3000 × 2000 pixels, shown 281 × 194 mm: at least 262 pixels per inch.', (await f_o_state()).s_hint);
    await o_page.f_click_on('[data-picture=contain]');
    o_picture = await f_o_picture();
    f_check('Fit keeps it stretched: 190 high, as much less wide', f_b_near(f_a_n__size(o_picture), [281 * 190 / 194, 190], 1e-9), f_a_n__size(o_picture));
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture, [1, 0]));
    await o_page.f_drag(a_n__from, [a_n__from[0] - 60, a_n__from[1] + 15]);
    let o_picture__stretched = await f_o_picture();
    f_check('a side stretches it: the right side follows the pointer, the left side and the height stay, nothing is cut off', f_b_near(f_a_n__size(o_picture__stretched), [f_a_n__size(o_picture)[0] - 60 / n_px__per_mm, 190], 0.03)
        && f_b_near(f_a_n__handle(o_picture__stretched, [-1, 0]), f_a_n__handle(o_picture, [-1, 0]), 0.02) && String(o_picture__stretched.a_n_ratio__crop) === '0,0,0,0', o_picture__stretched);
    f_check('Chrome draws it so', f_b_near(await f_a_n__image(), [...f_a_n__on_sheet(o_picture__stretched, [-1, -1]), ...f_a_n__on_sheet(o_picture__stretched, [1, 1])], 0.05), await f_a_n__image());
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture__stretched, [0, -1]));
    await o_page.f_drag(a_n__from, [a_n__from[0] + 80, a_n__from[1] - 10], 2);
    let o_picture__skewed = await f_o_picture();
    let n_deg__skew = Math.atan(80 / n_px__per_mm / 190) * 180 / Math.PI;
    f_check('a side with Ctrl skews it: the top side slides as far as the pointer goes along it, the bottom side stays, the upright sides lean to the right', f_b_near(o_picture__skewed.n_deg__skew, n_deg__skew, 0.02) && n_deg__skew > 5
        && f_b_near(f_a_n__handle(o_picture__skewed, [-1, 1]), f_a_n__handle(o_picture__stretched, [-1, 1]), 0.02) && f_b_near(f_a_n__handle(o_picture__skewed, [1, 1]), f_a_n__handle(o_picture__stretched, [1, 1]), 0.02)
        && f_b_near(f_a_n__size(o_picture__skewed), f_a_n__size(o_picture__stretched), 0.02) && o_picture__skewed.n_deg === 0, [o_picture__skewed, n_deg__skew]);
    f_check('Chrome draws it leaning: its box reaches from its bottom left corner to its top right one', f_b_near(await f_a_n__image(), [f_a_n__on_sheet(o_picture__skewed, [-1, 1])[0], f_a_n__on_sheet(o_picture__skewed, [1, -1])[1], f_a_n__on_sheet(o_picture__skewed, [1, -1])[0], f_a_n__on_sheet(o_picture__skewed, [-1, 1])[1]], 0.05), await f_a_n__image());
    // the right side, which leans now: 40 pixels down the screen are 40 cos of the lean along it
    a_n__from = await f_a_n__px(f_a_n__handle(o_picture__skewed, [1, 0]));
    await o_page.f_drag(a_n__from, [a_n__from[0], a_n__from[1] + 40], 2);
    let o_picture__leaning = await f_o_picture();
    let n_rad__skew = o_picture__skewed.n_deg__skew * Math.PI / 180;
    let n_mm__along = 40 / n_px__per_mm * Math.cos(n_rad__skew);
    f_check('the right side slid along itself: the left side stays, the right side\'s ends go that far along it, top and bottom lean', f_b_near(f_a_n__handle(o_picture__leaning, [-1, -1]), f_a_n__handle(o_picture__skewed, [-1, -1]), 0.03) && f_b_near(f_a_n__handle(o_picture__leaning, [-1, 1]), f_a_n__handle(o_picture__skewed, [-1, 1]), 0.03)
        && f_b_near(f_a_n__handle(o_picture__leaning, [1, -1]), [f_a_n__handle(o_picture__skewed, [1, -1])[0] - n_mm__along * Math.sin(n_rad__skew), f_a_n__handle(o_picture__skewed, [1, -1])[1] + n_mm__along * Math.cos(n_rad__skew)], 0.03)
        && f_b_near(f_a_n__handle(o_picture__leaning, [1, 1]), [f_a_n__handle(o_picture__skewed, [1, 1])[0] - n_mm__along * Math.sin(n_rad__skew), f_a_n__handle(o_picture__skewed, [1, 1])[1] + n_mm__along * Math.cos(n_rad__skew)], 0.03)
        && o_picture__leaning.n_deg > 1, o_picture__leaning);
    a_o_handle = await f_a_o_handle();
    f_check('skewed, it has its nine handles', f_b_handles(a_o_handle), a_o_handle);
    await o_page.f_fill('picture__n_deg__skew', 85);
    f_check('a skew of 85°: said, not taken', (await f_o_state()).s_status.startsWith('Picture, Skew: ') && (await f_o_picture()).n_deg__skew === o_picture__leaning.n_deg__skew, (await f_o_state()).s_status);
    await o_page.f_fill('picture__n_deg__skew', 0);
    await o_page.f_fill('picture__stretch', 100);
    await o_page.f_fill('picture__n_deg', 0);
    o_picture = await f_o_picture();
    f_check('Height 100 % and Skew 0°: the shape its file has', o_picture.n_ratio__stretch === 1 && o_picture.n_deg__skew === 0 && f_b_near(f_a_n__size(o_picture)[0] / f_a_n__size(o_picture)[1], 1.5, 1e-9) && (await f_o_state()).s_hint.endsWith('pixels per inch.'), o_picture);
    await o_page.f_click_on('[data-picture=cover]');
    await o_page.f_choose('#el_picture_file', [s_path__text]);
    o_state = await f_o_state();
    f_check('a file that is no picture: said, the picture stays', o_state.s_hint.startsWith('text.txt is not a picture this browser can show.') && o_state.s_sheet__picture === 'front' && o_state.o_setting.a_o_picture__front[0].n_px__x === 3000, o_state.s_hint);
    await f_step('pattern');
    s_setting = JSON.stringify((await f_o_state()).o_setting);
    await o_page.f_drag(await f_a_n__px([138.5, 95]), await f_a_n__px([150, 100]));
    f_check('step Windows: a drag between the windows leaves the picture alone', JSON.stringify((await f_o_state()).o_setting) === s_setting && (await f_o_state()).n_handle === 0);

    // the back's picture, by the panel's own choice of sheet
    await f_step('picture');
    await o_page.f_click_on('[name=s_sheet__picture][value=back] + span');
    o_state = await f_o_state();
    f_check('Back sheet in the panel: the back sheet shown, no picture yet, the other file\'s note gone', o_state.s_sheet === 'back' && o_state.s_sheet__checked === 'back,back' && o_state.s_title === 'Pictures of the back sheet' && o_state.s_hint.startsWith('None yet.') && !o_state.b_picture, o_state);
    await f_load(s_path__back, 'back');
    o_state = await f_o_state();
    f_check('the back\'s picture: both sheets have one, and nothing is wrong: the back has no marks at its windows unless asked for', o_state.s_sheet__has === 'front,back' && o_state.s_sheet__picture === 'front,back' && o_state.s_status === '' && o_state.o_setting.b_mark === false, o_state.s_status);
    f_check('Chrome draws it on the calendar and its bleed', f_b_near(await f_a_n__image('back'), [8, 8, 289, 202], 0.05), await f_a_n__image('back'));
    await o_page.f_open('#project');
    o_state = await f_o_state();
    f_check('a reload keeps both pictures, their files and their places', o_state.s_sheet__picture === 'front,back' && o_state.s_step__open === 'picture' && o_state.s_sheet === 'back' && o_state.n_handle === 9 && f_b_near(o_state.o_setting.a_o_picture__front[0].n_mm__size_x, 291, 1e-9)
        && await o_page.f_v(`Promise.all([...document.querySelectorAll('.sheet image')].map(function(el){ return fetch(el.href.baseVal).then(function(o){ return o.blob(); }).then(function(o){ return o.size; }); })).then(function(a_n){ return a_n.length === 2 && a_n.every(function(n){ return n > 10000; }); })`), o_state);
    // as the page kept pictures before: one a sheet, its place under the sheet's name without stretch and skew, its file under the sheet's name too
    await o_page.f_v(`(async function(){
        let o_setting = JSON.parse(localStorage.getItem('paper_advent_calendar'));
        let o_db = await new Promise(function(f_resolve){ let o_request = indexedDB.open('paper_advent_calendar', 1); o_request.onsuccess = function(){ f_resolve(o_request.result); }; });
        let f_v = function(s_do, ...a_v){ return new Promise(function(f_resolve){ let o_request = o_db.transaction('picture', 'readwrite').objectStore('picture')[s_do](...a_v); o_request.onsuccess = function(){ f_resolve(o_request.result); }; }); };
        for(let s_sheet of ['front', 'back']){
            let { s_file, n_ratio__stretch, n_deg__skew, ...o_picture } = o_setting['a_o_picture__' + s_sheet][0];
            await f_v('put', await f_v('get', s_file), s_sheet);
            await f_v('delete', s_file);
            o_setting['o_picture__' + s_sheet] = o_picture;
            delete o_setting['a_o_picture__' + s_sheet];
        }
        localStorage.setItem('paper_advent_calendar', JSON.stringify(o_setting));
    })()`);
    await o_page.f_open('#project');
    o_state = await f_o_state();
    f_check('pictures kept before a sheet could have several, and before stretch and skew: each is its sheet\'s one picture, neither stretched nor skewed, drawn where it was', o_state.s_sheet__picture === 'front,back' && o_state.o_setting.a_o_picture__back.length === 1 && o_state.o_setting.a_o_picture__back[0].s_file === 'back' && o_state.o_setting.a_o_picture__front[0].s_file === 'front'
        && o_state.o_setting.a_o_picture__back[0].n_ratio__stretch === 1 && o_state.o_setting.a_o_picture__back[0].n_deg__skew === 0 && o_state.o_setting.a_o_picture__front[0].n_ratio__stretch === 1 && !('o_picture__front' in o_state.o_setting)
        && o_state.n_handle === 9 && f_b_near(await f_a_n__image('back'), [8, 8, 289, 202], 0.05), [o_state.o_setting.a_o_picture__back, await f_a_n__image('back')]);
    await f_step('cut');
    o_state = await f_o_state();
    let f_s_id__back = function(o_setting){ return [...f_s_svg(o_setting, 'back').matchAll(/<path id="([a-z_]+)"/g)].map(function(o_found){ return o_found[1]; }).join(); };
    f_check('Cuts: Marks on the back is off at first, their length grey, and no logo chosen: the back\'s file holds the paper\'s corners and the calendar\'s edge', await o_page.f_v(`!document.getElementById('el_panel').elements.b_mark.checked && document.getElementById('el_panel').elements.n_mm__mark.disabled && document.getElementById('el_panel').elements.s_logo.value === 'none'`)
        && f_s_id__back(o_state.o_setting) === 'back_sheet,back_outline' && await o_page.f_v(`document.querySelectorAll('#el_sheet__back .line .cut path').length`) === 2, f_s_id__back(o_state.o_setting));
    await o_page.f_click_on('[name=b_mark]');
    o_state = await f_o_state();
    f_check('switched on: the marks are in the back\'s file and on the sheet, their length can be set, and with a picture on the back it is said that they cut into it', o_state.o_setting.b_mark === true && f_s_id__back(o_state.o_setting) === 'back_sheet,back_mark,back_outline'
        && await o_page.f_v(`document.querySelectorAll('#el_sheet__back .line .cut path').length === 3 && !document.getElementById('el_panel').elements.n_mm__mark.disabled`) && o_state.s_status === 'The marks on the back are cut into its picture: leave them out, under Cuts', o_state.s_status);
    await o_page.f_click_on('[name=b_mark]');
    o_state = await f_o_state();
    f_check('Cuts: the marks switched off, their length with them, nothing wrong', o_state.o_setting.b_mark === false && o_state.s_status === '' && await o_page.f_v(`document.getElementById('el_panel').elements.n_mm__mark.disabled`), o_state.s_status);
    let n_bridge = f_a_o_window(o_state.o_setting).reduce(function(n, o_window){
        let o_door = f_o_door(o_window, o_state.o_setting);
        return n + o_door.a_a_o_seg__cut.length - o_door.a_a_o_seg__chain.length;
    }, 0);
    f_check('the bridges are counted', n_bridge > 50 && await o_page.f_v(`document.getElementById('el_bridge').textContent`) === `${n_bridge} bridges in all.`, await o_page.f_v(`document.getElementById('el_bridge').textContent`));
    f_check('Logo on the back: None, VeryOS, TraceTrove or PolyPrints', await o_page.f_v(`[...document.getElementById('el_panel').elements.s_logo.options].map(function(el){ return el.value + ' ' + el.textContent; }).join()`) === 'none None,veryos VeryOS,tracetrove TraceTrove,polyprints PolyPrints');
    // each logo's box on the back sheet, in mm from the sheet's left and top: its longer side 12, 4 from the calendar's right and bottom edge
    for(let [s_logo, n_x, n_y] of [['veryos', 12, 8.54], ['tracetrove', 7.56, 12], ['polyprints', 9.45, 12]]){
        await o_page.f_fill('s_logo', s_logo);
        o_state = await f_o_state();
        let s_d = await o_page.f_v(`document.querySelector('#el_sheet__back #back_logo')?.getAttribute('d') ?? ''`);
        let a_n__logo = await o_page.f_v(`(function(){ let o = document.querySelector('#el_sheet__back #back_logo').getBoundingClientRect(); let o_sheet = document.getElementById('el_sheet__back').getBoundingClientRect(); return [o.left - o_sheet.left, o.top - o_sheet.top, o.right - o_sheet.left, o.bottom - o_sheet.top]; })()`);
        let n_px__per_mm = (o_state.a_n__sheet[2] - o_state.a_n__sheet[0]) / o_state.o_setting.n_mm__sheet_x;
        let [n_right, n_bottom] = [o_state.o_setting.n_mm__left + o_state.o_setting.n_mm__calendar_x - 4, o_state.o_setting.n_mm__sheet_y - o_state.o_setting.n_mm__bottom - 4];
        f_check(`the logo ${s_logo} chosen: in the back's file and on the sheet as the module's dots, ${n_x} × ${n_y} mm in the calendar's bottom right corner`, o_state.o_setting.s_logo === s_logo && f_s_id__back(o_state.o_setting) === 'back_sheet,back_logo,back_outline'
            && s_d.length > 500 && s_d === f_s_svg({ ...o_state.o_setting, b_sheet_dot: false }, 'back').match(/id="back_logo"[^>]* d="([^"]*)"/)[1]
            && f_b_near(a_n__logo.map(function(n){ return n / n_px__per_mm; }), [n_right - n_x, n_bottom - n_y, n_right, n_bottom], 0.5), [o_state.o_setting.s_logo, a_n__logo.map(function(n){ return +(n / n_px__per_mm).toFixed(2); }), [n_right, n_bottom]]);
    }
    await o_page.f_fill('s_logo', 'none');
    f_check('None again: no logo in the back\'s file', (await f_o_state()).o_setting.s_logo === 'none' && !f_s_svg((await f_o_state()).o_setting, 'back').includes('back_logo') && await o_page.f_v(`!document.querySelector('#back_logo')`));

    // texts on a pattern of two sheets
    await f_step('text');
    let f_o_text__page = function(){
        return o_page.f_v(`(function(){
            let f_b = function(el){ return Boolean(el) && el.getClientRects().length > 0; };
            let el_panel = document.getElementById('el_panel');
            let o_setting = JSON.parse(localStorage.getItem('paper_advent_calendar'));
            return {
                a_o_text__front: o_setting.a_o_text__front, a_o_text__back: o_setting.a_o_text__back,
                s_title: document.getElementById('el_text_title').textContent,
                s_hint: document.getElementById('el_text_hint').textContent,
                b_field: f_b(document.getElementById('el_text')),
                b_remove: !document.getElementById('el_text_remove').disabled,
                b_add__main: document.getElementById('el_text_add').classList.contains('main'),
                b_choice: f_b(document.getElementById('el_text_sheet')),
                s_has: [...document.querySelectorAll('#el_text_sheet .has input')].map(function(el){ return el.value; }).join(),
                s_field: ['s_text', 'n_mm__x', 'n_mm__y', 'n_mm__size', 'n_deg', 's_colour'].map(function(s_name){ return el_panel.elements['text__' + s_name].value; }).join('|'),
                s_focus: document.activeElement?.name ?? '',
                a_s_text: [...document.querySelectorAll('.sheet.shown .text text')].map(function(el){ return el.textContent; }),
                n_text__own: document.querySelectorAll('.sheet.shown .text text[data-text]').length,
                n_hit: document.querySelectorAll('.sheet.shown .screen rect.hit').length,
                s_hit__selected: [...document.querySelectorAll('.sheet.shown .screen rect.hit.selected')].map(function(el){ return el.dataset.text; }).join(),
                s_sheet: document.querySelector('.sheet.shown').dataset.sheet,
                s_has_print: [...document.querySelectorAll('.sheet.has_print')].map(function(el){ return el.dataset.sheet; }).join()
            };
        })()`);
    };
    // a text's box on the sheet shown, in the window's pixels: left, top, right, bottom, and its middle
    let f_a_n__text = function(n_idx){
        return o_page.f_v(`(function(){ let o = document.querySelector('.sheet.shown .text text[data-text="${n_idx}"]').getBoundingClientRect(); return [o.left, o.top, o.right, o.bottom, (o.left + o.right) / 2, (o.top + o.bottom) / 2]; })()`);
    };
    await o_page.f_click_on('[name=s_sheet__text][value=back] + span');
    let o_text__page = await f_o_text__page();
    f_check('step Text, a calendar: the sheet to choose, the back\'s texts named; none yet, nothing to remove, no fields, no words on the sheet', o_text__page.b_choice && o_text__page.s_sheet === 'back' && o_text__page.s_title === 'Texts of the back sheet' && o_text__page.s_hint === 'None yet.'
        && !o_text__page.b_field && !o_text__page.b_remove && o_text__page.b_add__main && o_text__page.a_s_text.length === 0 && o_text__page.n_hit === 0 && o_text__page.s_has === '', o_text__page);
    await o_page.f_click_on('#el_text_add');
    await o_page.f_type('24');
    o_text__page = await f_o_text__page();
    f_check('Add a text, then typed 24: on the back sheet in the calendar\'s middle, chosen, its fields shown; the back is marked as having a text, the front has none', JSON.stringify(o_text__page.a_o_text__back) === '[{"s_text":"24","n_mm__x":138.5,"n_mm__y":95,"n_mm__size":6,"n_deg":0,"s_colour":"#000000"}]'
        && o_text__page.a_o_text__front.length === 0 && o_text__page.s_has === 'back' && o_text__page.b_field && o_text__page.b_remove && o_text__page.s_field === '24|138.5|95|6|0|#000000' && o_text__page.s_hint === '1 text; the chosen one:'
        && String(o_text__page.a_s_text) === '24' && o_text__page.s_hit__selected === '0', o_text__page);
    await o_page.f_click_on('[name=s_sheet__text][value=front] + span');
    o_text__page = await f_o_text__page();
    f_check('the front sheet chosen: its texts, none; the back still marked', o_text__page.s_sheet === 'front' && o_text__page.s_title === 'Texts of the front sheet' && o_text__page.s_hint === 'None yet.' && !o_text__page.b_field && o_text__page.s_has === 'back' && o_text__page.a_s_text.length === 0, o_text__page);
    await o_page.f_click_on('[name=s_sheet__text][value=back] + span');
    o_text__page = await f_o_text__page();
    f_check('the back again: its text is there, none chosen until it is clicked', o_text__page.s_hint === '1 text. Click one on the sheet to change it.' && !o_text__page.b_field && o_text__page.n_hit === 1 && o_text__page.s_hit__selected === '', o_text__page);
    await o_page.f_click((await f_a_n__text(0)).slice(4));
    f_check('clicked on the sheet: chosen, its fields shown', (await f_o_text__page()).s_hit__selected === '0' && (await f_o_text__page()).s_field === '24|138.5|95|6|0|#000000');
    await o_page.f_click_on('#el_text_remove');
    o_text__page = await f_o_text__page();
    f_check('Remove it: no text left, nothing marked', o_text__page.a_o_text__back.length === 0 && o_text__page.s_has === '' && o_text__page.s_hint === 'None yet.' && !o_text__page.b_field, o_text__page);
    await f_step('picture');
    await o_page.f_click_on('#el_picture_remove');
    await f_until(`!document.getElementById('el_sheet__back').classList.contains('has_picture')`);
    o_state = await f_o_state();
    f_check('Remove it: the back\'s picture is gone, the front\'s stays', o_state.o_setting.a_o_picture__back.length === 0 && o_state.s_sheet__has === 'front' && o_state.s_load === 'Load pictures, main', o_state);

    // ---- several pictures on a sheet: loaded together, chosen by a click, ordered, removed; one split into pieces
    let a_s_path__small = [];
    for(let [n_idx, s_colour] of ['#c02020', '#20a040', '#2040c0'].entries()){
        a_s_path__small.push(await f_s_path__picture(`small_${n_idx}.png`, 300 + 100 * n_idx, 300, `o_context.fillStyle = '${s_colour}'; o_context.fillRect(0, 0, n_px__x, n_px__y);`));
    }
    let f_a_o_back = async function(){ return (await f_o_state()).o_setting.a_o_picture__back; };
    let f_s_field = function(s_name){ return o_page.f_v(`document.getElementById('el_panel').elements[${JSON.stringify(s_name)}].value`); };
    await o_page.f_choose('#el_picture_file', a_s_path__small);
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__back.length === 3`);
    o_state = await f_o_state();
    let a_o_small = o_state.o_setting.a_o_picture__back;
    let a_o_window = f_a_o_window(o_state.o_setting);
    f_check('three pictures loaded at once: on windows 1, 2 and 3, each as large as fits into its window and 2 mm around it, 36 wide', a_o_small.every(function(o_small, n_idx){ return f_b_near([o_small.n_mm__x, o_small.n_mm__y, o_small.n_mm__size_x], [a_o_window[n_idx].n_mm__x, a_o_window[n_idx].n_mm__y, 36], 0.006); })
        && String(a_o_small.map(function(o_small){ return f_a_n__size(o_small)[1]; })) === '36,27,21.6' && new Set(a_o_small.map(function(o_small){ return o_small.s_file; })).size === 3, a_o_small);
    f_check('none of them is chosen yet: no handles, no fields, and the panel says what to do', o_state.n_handle === 0 && !o_state.b_picture && o_state.s_hint === '3 pictures. Click one on the sheet to place it.' && o_state.s_load === 'Add pictures' && o_state.s_sheet__has === 'front,back', o_state);
    f_check('each file once in the page, each picture drawn from its file', await o_page.f_v(`document.querySelectorAll('#el_sheet__back defs image').length + ' ' + document.querySelectorAll('#el_sheet__back use').length`) === '3 3');
    f_check('of the back only the windows count: said which of them the pictures do not cover', o_state.s_status === 'The back pictures leave windows 2, 3, 4, 5, 6, 7 and 17 more blank in part', o_state.s_status);
    await o_page.f_click(await f_a_n__px([a_o_window[1].n_mm__x, a_o_window[1].n_mm__y]));
    o_state = await f_o_state();
    f_check('a click on one chooses it: its handles, its fields, its size in the panel', o_state.n_handle === 9 && o_state.b_picture && o_state.s_hint === '3 pictures; the chosen one: 400 × 300 pixels, shown 36 × 27 mm: 282 pixels per inch.' && await f_s_field('picture__n_mm__size_x') === '36'
        && f_b_near(Number(await f_s_field('picture__n_mm__x')), a_o_window[1].n_mm__x, 0.006), o_state.s_hint);
    a_n__from = await f_a_n__px([a_o_window[1].n_mm__x + 5, a_o_window[1].n_mm__y - 4]);
    await o_page.f_drag(a_n__from, [a_n__from[0] + 30, a_n__from[1] + 50]);
    let a_o_back = await f_a_o_back();
    f_check('a drag moves the one under the pointer and no other', f_b_near([a_o_back[1].n_mm__x, a_o_back[1].n_mm__y], [a_o_small[1].n_mm__x + 30 / n_px__per_mm, a_o_small[1].n_mm__y + 50 / n_px__per_mm], 0.011) && JSON.stringify([a_o_back[0], a_o_back[2]]) === JSON.stringify([a_o_small[0], a_o_small[2]]), a_o_back);
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    f_check('a click beside all pictures: none chosen', (await f_o_state()).n_handle === 0 && !(await f_o_state()).b_picture);
    // one more: into the calendar's middle, a third of it at most
    await o_page.f_choose('#el_picture_file', [a_s_path__small[0]]);
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__back.length === 4`);
    o_state = await f_o_state();
    a_o_back = o_state.o_setting.a_o_picture__back;
    f_check('one more picture: in the calendar\'s middle, a third of its height, on top and chosen', f_b_near([a_o_back[3].n_mm__x, a_o_back[3].n_mm__y, a_o_back[3].n_mm__size_x], [138.5, 95, 63.33], 0.006) && o_state.n_handle === 9 && await f_s_field('picture__n_mm__size_x') === '63.33'
        && await o_page.f_v(`[...document.querySelectorAll('[data-order]')].every(function(el){ return !el.disabled; })`), a_o_back[3]);
    // laid over window 1's picture: a click there takes the upper one; To back puts it under
    await o_page.f_fill('picture__n_mm__x', a_o_window[0].n_mm__x);
    await o_page.f_fill('picture__n_mm__y', a_o_window[0].n_mm__y);
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    await o_page.f_click(await f_a_n__px([a_o_window[0].n_mm__x, a_o_window[0].n_mm__y]));
    f_check('where two pictures lie on each other a click chooses the upper one', await f_s_field('picture__n_mm__size_x') === '63.33');
    await o_page.f_click_on('[data-order=back]');
    a_o_back = await f_a_o_back();
    f_check('To back: it is the first of the sheet\'s pictures now, still the chosen one', a_o_back.length === 4 && a_o_back[0].n_mm__size_x === 63.33 && a_o_back[1].s_file === a_o_small[0].s_file && await f_s_field('picture__n_mm__size_x') === '63.33' && (await f_o_state()).n_handle === 9, a_o_back);
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    await o_page.f_click(await f_a_n__px([a_o_window[0].n_mm__x, a_o_window[0].n_mm__y]));
    f_check('and the click there chooses the other one, 36 wide', await f_s_field('picture__n_mm__size_x') === '36');
    await o_page.f_click_on('[data-order=back]');
    await o_page.f_click_on('[data-order=front]');
    a_o_back = await f_a_o_back();
    f_check('To back and To front: it is the last of them', a_o_back[3].s_file === a_o_small[0].s_file && a_o_back[3].n_mm__size_x === 36 && a_o_back[0].n_mm__size_x === 63.33, a_o_back);
    await o_page.f_click_on('#el_picture_remove');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__back.length === 3`);
    o_state = await f_o_state();
    await o_page.f_wait(200);
    let f_n_file = function(){ return o_page.f_v(`new Promise(function(f_resolve){ let o_open = indexedDB.open('paper_advent_calendar', 1); o_open.onsuccess = function(){ let o_request = o_open.result.transaction('picture').objectStore('picture').getAllKeys(); o_request.onsuccess = function(){ f_resolve(o_request.result.length); }; }; })`); };
    f_check('Remove it: the chosen one is gone, the others stay; its file has left the browser\'s database, which keeps the front\'s one and the back\'s three', o_state.o_setting.a_o_picture__back.length === 3 && o_state.o_setting.a_o_picture__back[0].n_mm__size_x === 63.33 && o_state.n_handle === 0
        && await o_page.f_v(`document.querySelectorAll('#el_sheet__back defs image').length + ' ' + document.querySelectorAll('#el_sheet__back use').length`) === '3 3' && await f_n_file() === 4, [o_state.o_setting.a_o_picture__back, await f_n_file()]);
    await o_page.f_open('#project');
    o_state = await f_o_state();
    f_check('a reload keeps the sheet\'s pictures, their order and their files', JSON.stringify(o_state.o_setting.a_o_picture__back) === JSON.stringify(a_o_back.slice(0, 3)) && await o_page.f_v(`document.querySelectorAll('#el_sheet__back defs image').length`) === 3 && o_state.n_handle === 0, o_state.o_setting.a_o_picture__back);
    // the front's picture split into 3 x 2 pieces
    await o_page.f_click_on('[name=s_sheet__picture][value=front] + span');
    o_picture = await f_o_picture();
    await o_page.f_fill('split__n_column', 3);
    await o_page.f_fill('split__n_row', 2);
    await o_page.f_click_on('#el_split');
    o_state = await f_o_state();
    let a_o_piece = o_state.o_setting.a_o_picture__front;
    f_check('Split 3 × 2: six pictures of the one file, each 97 × 97 mm with a sixth of the file, where that part lay', a_o_piece.length === 6 && a_o_piece.every(function(o_piece, n_idx){
        return o_piece.s_file === o_picture.s_file && f_b_near(f_a_n__size(o_piece), [97, 97], 1e-9) && f_b_near(f_a_n__left(o_piece), [n_idx % 3 * 1000, Math.floor(n_idx / 3) * 1000, 1000, 1000], 1e-6)
            && f_b_near(f_a_n__from_px(o_piece, [n_idx % 3 * 1000 + 300, Math.floor(n_idx / 3) * 1000 + 700]), f_a_n__from_px(o_picture, [n_idx % 3 * 1000 + 300, Math.floor(n_idx / 3) * 1000 + 700]), 1e-6);
    }), a_o_piece);
    f_check('the first piece is the chosen one, the panel says what was done, and the calendar is still covered', o_state.n_handle === 9 && o_state.s_hint === 'Split into 6 pictures: drag each to its place. 6 pictures; the chosen one: 1000 × 1000 pixels, shown 97 × 97 mm: 262 pixels per inch.'
        && f_b_near([Number(await f_s_field('picture__n_mm__x')), Number(await f_s_field('picture__n_mm__y'))], [41.5, 46.5], 1e-9) && o_state.s_status === 'The back pictures leave windows 2, 3, 4, 5, 6, 7 and 17 more blank in part', [o_state.s_hint, o_state.s_status]);
    // Chrome's box of what each piece draws is the whole file's, where the unsplit picture had it; the file stands once
    let a_a_n__use = await o_page.f_v(`(function(){ let o_sheet = document.querySelector('#el_sheet__front > svg').getBoundingClientRect(); return [...document.querySelectorAll('#el_sheet__front use')].map(function(el){ let o = el.getBoundingClientRect(); return [o.left - o_sheet.left, o.top - o_sheet.top, o.right - o_sheet.left, o.bottom - o_sheet.top]; }); })()`);
    f_check('every piece draws the file where the whole picture had it, and the page holds the file once', a_a_n__use.length === 6 && a_a_n__use.every(function(a_n){ return f_b_near(a_n.map(function(n){ return n / n_px__per_mm; }), [3, 8, 294, 202], 0.05); })
        && await o_page.f_v(`document.querySelectorAll('#el_sheet__front defs image').length`) === 1, a_a_n__use);
    a_n__from = await f_a_n__px([41.5, 46.5]);
    await o_page.f_drag(a_n__from, [a_n__from[0] + 30, a_n__from[1] + 20]);
    o_state = await f_o_state();
    f_check('a piece dragged away: it alone moves, and the calendar is said to be blank in part', f_b_near([o_state.o_setting.a_o_picture__front[0].n_mm__x, o_state.o_setting.a_o_picture__front[0].n_mm__y], [41.5 + 30 / n_px__per_mm, 46.5 + 20 / n_px__per_mm], 0.011)
        && JSON.stringify(o_state.o_setting.a_o_picture__front.slice(1)) === JSON.stringify(a_o_piece.slice(1)) && o_state.s_status.startsWith('The front pictures leave a part of the calendar blank\n'), o_state.s_status);
    await o_page.f_fill('split__n_column', 100);
    f_check('a hundred pieces across: said, as a field that is wrong', (await f_o_state()).s_status.startsWith('Picture, Pieces across: '), (await f_o_state()).s_status);
    await o_page.f_fill('split__n_column', 3);

    // ---- a match by four points: a drawing of the calendar with two squares, as a photo taken at a slant
    let a_a_n__corner = [[420, 330], [2650, 250], [2760, 1930], [330, 2020]];
    let s_path__photo = await f_s_path__picture('photo.png', 3000, 2200, `
        let { f_a_n_h, f_a_n__warped } = await import('/match.module.js');
        // the drawing: the calendar, 277 x 190 mm, at 8 pixels a mm
        let el_drawing = document.createElement('canvas');
        el_drawing.width = 2216;
        el_drawing.height = 1520;
        let o_drawing = el_drawing.getContext('2d');
        o_drawing.fillStyle = '#f8f5ea'; o_drawing.fillRect(0, 0, 2216, 1520);
        o_drawing.strokeStyle = '#909090'; o_drawing.lineWidth = 10; o_drawing.strokeRect(5, 5, 2206, 1510);
        o_drawing.strokeStyle = '#d0d4e0'; o_drawing.lineWidth = 2;
        for(let n = 200; n < 2216; n += 200){ o_drawing.strokeRect(n, -5, 200, 1530); o_drawing.strokeRect(-5, n, 2226, 200); }
        o_drawing.fillStyle = '#ff00ff'; o_drawing.fillRect(800, 400, 160, 160);
        o_drawing.fillStyle = '#00ffff'; o_drawing.fillRect(1600, 960, 200, 120);
        let a_n_h = f_a_n_h(${JSON.stringify(a_a_n__corner)}, [[0, 0], [2216, 0], [2216, 1520], [0, 1520]]);
        let el_photo = document.createElement('canvas');
        el_photo.width = n_px__x;
        el_photo.height = n_px__y;
        el_photo.getContext('2d').putImageData(new ImageData(f_a_n__warped(o_drawing.getImageData(0, 0, 2216, 1520).data, 2216, 1520, a_n_h, n_px__x, n_px__y), n_px__x, n_px__y), 0, 0);
        o_context.fillStyle = '#b0b4b8'; o_context.fillRect(0, 0, n_px__x, n_px__y);
        o_context.drawImage(el_photo, 0, 0);`);
    await o_page.f_click_on('[name=s_sheet__picture][value=front] + span');
    await f_load(s_path__photo, 'front');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]?.n_px__y === 2200`);
    let o_picture__photo = await f_o_picture();
    await o_page.f_click_on('#el_match');
    o_state = await f_o_state();
    o_picture = o_state.o_setting.a_o_picture__front[0];
    f_check('Match 4 points: a bar over the sheet says what to click, the picture is fitted into the calendar, the sheets stay', o_state.b_bar && o_state.s_match === 'Point 1 of 4: click it on the picture, on the front sheet.' && o_state.b_matching && !o_state.b_picture && o_state.s_match__body === 'from'
        && f_b_near(f_a_n__size(o_picture), [190 * 3000 / 2200, 190], 1e-6) && await o_page.f_v(`[...document.querySelectorAll('[name=s_sheet__shown], [name=s_sheet__picture], #el_picture_load, #el_picture_remove')].every(function(el){ return el.disabled; }) && document.getElementById('el_project_box').inert`), o_state);
    await f_check_fit('with the bar over it', 297 / 210);
    await o_page.f_click(await f_a_n__px([2, 95]));
    f_check('a click beside the picture is no point', (await f_o_state()).s_match === 'Point 1 of 4: click it on the picture, on the front sheet. That is beside the picture.');
    let f_click_point = async function(n_idx){ await o_page.f_click(await f_a_n__px(f_a_n__from_px(o_picture, a_a_n__corner[n_idx]))); };
    await f_click_point(0);
    await f_click_point(1);
    await f_click_point(3);
    f_check('three points clicked', (await f_o_state()).s_match === 'Point 4 of 4: click it on the picture, on the front sheet.' && await o_page.f_v(`document.querySelectorAll('.sheet.shown circle.match.from').length`) === 3);
    await o_page.f_click_on('#el_match_back');
    f_check('One point back', (await f_o_state()).s_match === 'Point 3 of 4: click it on the picture, on the front sheet.');
    await f_click_point(2);
    await f_click_point(3);
    o_state = await f_o_state();
    f_check('four points: now their places', o_state.s_match === 'Place 1 of 4: click where point 1 belongs on the cut pattern.' && o_state.s_match__body === 'to', o_state.s_match);
    // the calendar's corners, each clicked 1.5 mm beside it
    let a_a_n__place = [[1.2, 0.9], [277 - 1.2, 0.9], [277 - 1.2, 190 - 0.9], [1.2, 190 - 0.9]];
    let f_a_n__ring = function(){ return o_page.f_v(`(function(){ let el = document.querySelector('.sheet.shown circle.match.next'); return el ? [Number(el.getAttribute('cx')), Number(el.getAttribute('cy'))] : null; })()`); };
    await o_page.f_move(await f_a_n__px(a_a_n__place[0]));
    await o_page.f_settle();
    f_check('the ring shows where a click lands: on the calendar\'s corner', String(await f_a_n__ring()) === '0,0', await f_a_n__ring());
    await o_page.f_send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: (await f_a_n__px(a_a_n__place[0]))[0] + 1, y: (await f_a_n__px(a_a_n__place[0]))[1], modifiers: 1 });
    await o_page.f_settle();
    f_check('with Alt just where the pointer is', f_b_near(await f_a_n__ring(), a_a_n__place[0], 0.6) && (await f_a_n__ring())[0] > 0.5, await f_a_n__ring());
    for(let n_idx of [0, 1, 3, 2]){ await o_page.f_click(await f_a_n__px(a_a_n__place[n_idx])); }
    o_state = await f_o_state();
    f_check('places in another order than the points: said, nothing laid', o_state.s_match.includes('would fold over') && o_state.b_bar && o_state.o_setting.a_o_picture__front[0].n_px__x === 3000, o_state.s_match);
    if(Deno.args[0]){
        await o_page.f_click_on('#el_match_back');
        await o_page.f_move(await f_a_n__px([200, 150]));
        await o_page.f_settle();
        await o_page.f_screenshot(`${Deno.args[0]}/match.png`);
        await o_page.f_click(await f_a_n__px(a_a_n__place[2]));
    }
    await o_page.f_click_on('#el_match_back');
    await o_page.f_click_on('#el_match_back');
    await o_page.f_click(await f_a_n__px(a_a_n__place[2]));
    await o_page.f_click(await f_a_n__px(a_a_n__place[3]));
    await f_until(`!document.getElementById('el_match_bar').getClientRects().length && JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]?.n_px__x !== 3000`);
    o_state = await f_o_state();
    o_picture = o_state.o_setting.a_o_picture__front[0];
    f_check('the fourth place: the picture is laid anew over the calendar and its bleed, the bar is gone, the match can be undone', !o_state.b_bar && !o_state.b_matching && o_state.b_picture && o_state.b_undo && o_state.s_match__body === ''
        && f_b_near([o_picture.n_mm__x, o_picture.n_mm__size_x], [138.5, 281], 1e-9) && await o_page.f_v(`document.getElementById('el_match_note').textContent`) === 'Matched by four points.', [o_picture, o_state]);
    // where the drawing's magenta square lies now: in the new picture's pixels, drawn from 100 to 120 and 50 to 70 mm
    let a_n__square = await o_page.f_v(`(async function(){
        let el_img = new Image();
        el_img.src = document.querySelector('#el_sheet__front image').href.baseVal;
        await el_img.decode();
        let el_canvas = document.createElement('canvas');
        el_canvas.width = el_img.naturalWidth;
        el_canvas.height = el_img.naturalHeight;
        let o_context = el_canvas.getContext('2d');
        o_context.drawImage(el_img, 0, 0);
        let a_n = o_context.getImageData(0, 0, el_canvas.width, el_canvas.height).data;
        let [n_left, n_top, n_right, n_bottom] = [Infinity, Infinity, -1, -1];
        for(let n_y = 0; n_y < el_canvas.height; n_y++){
            for(let n_x = 0; n_x < el_canvas.width; n_x++){
                let n_at = 4 * (n_y * el_canvas.width + n_x);
                if(a_n[n_at] > 200 && a_n[n_at + 1] < 110 && a_n[n_at + 2] > 200){
                    n_left = Math.min(n_left, n_x); n_right = Math.max(n_right, n_x + 1); n_top = Math.min(n_top, n_y); n_bottom = Math.max(n_bottom, n_y + 1);
                }
            }
        }
        return [n_left, n_top, n_right, n_bottom];
    })()`);
    let a_n__square_mm = [f_a_n__from_px(o_picture, a_n__square.slice(0, 2)), f_a_n__from_px(o_picture, a_n__square.slice(2))].flat();
    f_check('the photo\'s square lies where it was drawn, 100 to 120 and 50 to 70 mm, within 0.15', f_b_near(a_n__square_mm, [100, 50, 120, 70], 0.15), f_a_n__round(a_n__square_mm));
    let a_o_print = await o_page.f_a_o_print();
    let a_n__square_print = f_a_n__box(a_o_print[0], function(n_r, n_g, n_b){ return n_r > 200 && n_g < 110 && n_b > 200; });
    f_check('and in the print 10 mm further on the sheet, within 0.15', f_b_near(a_n__square_print, [110, 60, 130, 80], 0.15), f_a_n__round(a_n__square_print));
    console.log(`     the square: ${f_a_n__round(a_n__square_mm)} in the picture, ${f_a_n__round(a_n__square_print)} in the print`);
    await o_page.f_click_on('#el_match_undo');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]?.n_px__x === 3000`);
    o_state = await f_o_state();
    f_check('Undo the match: the photo as it lay before', JSON.stringify(o_state.o_setting.a_o_picture__front[0]) === JSON.stringify(o_picture__photo) && !o_state.b_undo, o_state.o_setting.a_o_picture__front[0]);
    // three points on a line, then cancel; Esc
    await o_page.f_click_on('#el_match');
    o_picture = await f_o_picture();
    for(let a_n of [[600, 600], [1500, 600], [2400, 600], [1500, 1600]]){ await o_page.f_click(await f_a_n__px(f_a_n__from_px(o_picture, a_n))); }
    for(let n_idx of [0, 1, 2, 3]){ await o_page.f_click(await f_a_n__px(a_a_n__place[n_idx])); }
    o_state = await f_o_state();
    f_check('three points on a line: said, nothing laid', o_state.s_match.includes('Three of the points lie on one line') && o_state.b_bar, o_state.s_match);
    await o_page.f_click_on('#el_match_cancel');
    o_state = await f_o_state();
    f_check('Cancel: the picture as it lay before, the tools back', !o_state.b_bar && o_state.b_picture && JSON.stringify(o_state.o_setting.a_o_picture__front[0]) === JSON.stringify(o_picture__photo), o_state);
    await o_page.f_click_on('#el_match');
    for(let s_type of ['keyDown', 'keyUp']){ await o_page.f_send('Input.dispatchKeyEvent', { type: s_type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); }
    await o_page.f_settle();
    o_state = await f_o_state();
    f_check('Esc cancels too', !o_state.b_bar && JSON.stringify(o_state.o_setting.a_o_picture__front[0]) === JSON.stringify(o_picture__photo), o_state);

    // ---- projects: what is on screen saved under a name by the app's server, opened again, changed, deleted
    let s_path__project = `${o_page.s_path__work}/project`;
    // the panel in the bar, in one look
    let f_o_project = function(){
        return o_page.f_v(`(function(){
            let el_state = document.getElementById('el_project_state');
            return {
                // a closed panel still has a place when asked for one
                b_shown: document.getElementById('el_project_box').open,
                s_title: document.getElementById('el_project_title').textContent,
                b_dirty: document.getElementById('el_project_title').dataset.state === 'dirty',
                s_name: document.getElementById('el_project_name').value,
                s_state: el_state.textContent,
                s_kind: el_state.dataset.state,
                s_tool: [...document.querySelectorAll('#el_project_tool .tool_row button, #el_project_new .project__name')].map(function(el){ return el.textContent; }).join(),
                s_question: document.querySelector('#el_project_tool .question p')?.textContent ?? '',
                a_s_row: [...document.querySelectorAll('#el_project_list li')].map(function(el){
                    return [...el.querySelectorAll('.project__name, small, p')].map(function(el){ return el.textContent; }).join(' | ') + (el.getAttribute('aria-current') ? ' | open' : '') || el.textContent;
                })
            };
        })()`);
    };
    // the panel opened, with the server's list of the moment
    let f_show_projects = async function(){
        if(!(await f_o_project()).b_shown){ await o_page.f_click_on('#el_project_box summary'); }
        await o_page.f_wait(150);
        await o_page.f_settle();
    };
    // a press on the panel's button of that name; s_project: on that saved project's row, 'open' it or 'delete' it
    let f_press = async function(s_text, s_project = ''){
        let a_n = await o_page.f_v(`(function(){
            let el_within = ${JSON.stringify(s_project)} ? [...document.querySelectorAll('#el_project_list li')].find(function(el){ return el.querySelector('.project__name')?.textContent === ${JSON.stringify(s_project)}; }) : document.getElementById('el_project');
            let el = ['open', 'delete'].includes(${JSON.stringify(s_text)}) ? el_within.querySelector('.project__' + ${JSON.stringify(s_text)}) : [...el_within.querySelectorAll('button')].find(function(el){ return el.textContent === ${JSON.stringify(s_text)}; });
            el.scrollIntoView({ block: 'nearest' });
            let o = el.getBoundingClientRect();
            return [(o.left + o.right) / 2, (o.top + o.bottom) / 2];
        })()`);
        await o_page.f_click(a_n);
    };
    // a press on the button for a new project of a kind, by the kind's name
    let f_press_new = async function(s_kind){
        let a_n = await o_page.f_v(`(function(){
            let el = [...document.querySelectorAll('#el_project_new button')].find(function(el){ return el.querySelector('.project__name').textContent === ${JSON.stringify(s_kind)}; });
            el.scrollIntoView({ block: 'nearest' });
            let o = el.getBoundingClientRect();
            return [(o.left + o.right) / 2, (o.top + o.bottom) / 2];
        })()`);
        await o_page.f_click(a_n);
    };
    let f_until_state = function(s_state){ return f_until(`document.getElementById('el_project_state').textContent === ${JSON.stringify(s_state)}`); };
    // a saved project in the server's folder: its files' names, and what its settings' file holds
    let f_a_s_file = async function(s_name){
        let a_s = [];
        try{
            for await(let o_entry of Deno.readDir(`${s_path__project}/${s_name}`)){ a_s.push(o_entry.name); }
        } catch(o_error){
            return null;
        }
        return a_s.sort();
    };
    let f_o_kept = async function(s_name){ return JSON.parse(await Deno.readTextFile(`${s_path__project}/${s_name}/project.json`)); };
    // whether a saved project's folder holds its settings' file and one PNG for each of the n_file picture files its settings name, and nothing else
    let f_b_folder = async function(s_name, n_file){
        let o_setting = (await f_o_kept(s_name)).o_setting;
        let a_s = [...new Set(['front', 'back'].flatMap(function(s_sheet){ return o_setting[`a_o_picture__${s_sheet}`].map(function(o_picture){ return `${o_picture.s_file}.png`; }); }))];
        return a_s.length === n_file && String(await f_a_s_file(s_name)) === String([...a_s, 'project.json'].sort());
    };
    // where a saved project keeps the file of a sheet's first picture
    let f_s_path__kept = async function(s_name, s_sheet){ return `${s_path__project}/${s_name}/${(await f_o_kept(s_name)).o_setting[`a_o_picture__${s_sheet}`][0].s_file}.png`; };
    let f_b_same_file = async function(s_path, s_path__other){ return String(await Deno.readFile(s_path)) === String(await Deno.readFile(s_path__other)); };

    let o_project = await f_o_project();
    f_check('in the bar: Project, not saved, marked as having changes; its panel closed', o_project.s_title === 'not saved' && o_project.b_dirty && !o_project.b_shown && await o_page.f_v(`document.querySelector('#el_project_box summary').textContent`) === 'Projectnot saved', o_project);
    await f_show_projects();
    o_project = await f_o_project();
    f_check('opened: a name to give, Save and a new project of each kind, no saved projects yet', o_project.b_shown && o_project.s_name === '' && o_project.s_state === 'Not saved yet' && o_project.s_tool === 'Save,Advent calendar,Flextangle,Origami letter' && String(o_project.a_s_row) === 'None yet.', o_project);
    let a_n__panel_box = await o_page.f_v(`(function(){ let o = document.getElementById('el_project').getBoundingClientRect(); return [o.left, o.top, o.right, o.bottom]; })()`);
    f_check('the panel lies in the window', a_n__panel_box[0] >= 0 && a_n__panel_box[2] <= 1500 && a_n__panel_box[3] <= 950 && a_n__panel_box[3] - a_n__panel_box[1] > 100, a_n__panel_box);
    await f_press('Save');
    o_project = await f_o_project();
    f_check('Save without a name: asks for one, nothing saved', o_project.s_state === 'Give this project a name first.' && o_project.s_kind === 'note' && (await f_a_s_file('.')).length === 0, o_project);
    await o_page.f_click_on('#el_project_name');
    await o_page.f_type('Winter 2026');
    await f_press('Save');
    await f_until_state('All changes saved');
    o_project = await f_o_project();
    o_state = await f_o_state();
    f_check('named and saved: a folder of that name with the settings as the page has them and the four pictures\' files, the front\'s the file that was loaded', await f_b_folder('Winter 2026', 4)
        && JSON.stringify((await f_o_kept('Winter 2026')).o_setting) === JSON.stringify(o_state.o_setting) && Object.keys(await f_o_kept('Winter 2026')).join() === 'o_setting' && await f_b_same_file(await f_s_path__kept('Winter 2026', 'front'), s_path__photo), await f_a_s_file('Winter 2026'));
    f_check('the bar names it, no changes; it is in the list, marked as the open one', o_project.s_title === 'Winter 2026' && !o_project.b_dirty && o_project.s_kind === 'clean' && String(o_project.a_s_row) === 'Winter 2026 | Advent calendar · 24 windows · 277 × 190 mm · pictures: 1 front, 3 back | open', o_project);
    await o_page.f_fill('n_window', 12);
    o_project = await f_o_project();
    f_check('a setting changed: Unsaved changes, marked in the bar', o_project.s_state === 'Unsaved changes' && o_project.s_kind === 'dirty' && o_project.b_dirty && (await f_o_kept('Winter 2026')).o_setting.n_window === 24, o_project);
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    f_check('a press beside the panel closes it', !(await f_o_project()).b_shown);
    await o_page.f_key('s', 2);
    await f_until_state('All changes saved');
    f_check('Ctrl and S saves it again: 12 windows in its file, the panel stays closed', (await f_o_kept('Winter 2026')).o_setting.n_window === 12 && !(await f_o_project()).b_dirty && !(await f_o_project()).b_shown && String(await f_a_s_file('.')) === 'Winter 2026', await f_a_s_file('.'));
    await o_page.f_open('#project');
    await f_until(`document.getElementById('el_project_title').textContent === 'Winter 2026'`);
    o_project = await f_o_project();
    f_check('a reload: the same project open, no changes, its picture there', !o_project.b_dirty && o_project.s_name === 'Winter 2026' && (await f_o_state()).s_sheet__picture === 'front,back', o_project);
    // another picture file of the same size comes to lie at the same place: the settings are the saved ones, the file is not
    let s_path__other = await f_s_path__picture('other.png', 3000, 2200, `o_context.fillStyle = '#804020'; o_context.fillRect(0, 0, n_px__x, n_px__y);`);
    await f_load(s_path__other, 'front');
    await f_until(`document.getElementById('el_project_title').dataset.state === 'dirty'`);
    f_check('another picture file at the same place: Unsaved changes, though nothing but the file is another', (await f_o_project()).b_dirty && f_b_same_picture((await f_o_kept('Winter 2026')).o_setting.a_o_picture__front[0], await f_o_picture())
        && (await f_o_kept('Winter 2026')).o_setting.a_o_picture__front[0].s_file !== (await f_o_picture()).s_file, await f_o_project());
    await o_page.f_open('#project');
    await f_until(`document.getElementById('el_project_list') && document.getElementById('el_project_title').textContent === 'Winter 2026'`);
    f_check('which is kept over a reload', (await f_o_project()).b_dirty);
    await o_page.f_click_on('[name=s_sheet__picture][value=back] + span');
    await f_load(s_path__back, 'back');
    await o_page.f_key('s', 2);
    await f_until(`document.getElementById('el_project_title').dataset.state === 'clean'`);
    f_check('saved: the front\'s new file and the back\'s one picture in the folder, the files of the pictures that left are gone from it', await f_b_folder('Winter 2026', 2) && await f_b_same_file(await f_s_path__kept('Winter 2026', 'front'), s_path__other) && await f_b_same_file(await f_s_path__kept('Winter 2026', 'back'), s_path__back)
        && (await f_o_kept('Winter 2026')).o_setting.a_o_picture__back[0].n_px__x === 2810, await f_a_s_file('Winter 2026'));
    // under another name: a second project, the first stays
    await f_show_projects();
    await o_page.f_fill('el_project_name', 'Second');
    o_project = await f_o_project();
    f_check('another name typed: Save will make a new project', o_project.s_state === 'Save makes a new project, “Winter 2026” stays as saved', o_project.s_state);
    await f_press('Save');
    await f_until_state('All changes saved');
    o_project = await f_o_project();
    f_check('saved under it: two projects, each with both pictures, the second the open one', String(await f_a_s_file('.')) === 'Second,Winter 2026' && await f_b_folder('Second', 2) && await f_b_same_file(await f_s_path__kept('Second', 'front'), s_path__other)
        && String(o_project.a_s_row) === 'Second | Advent calendar · 12 windows · 277 × 190 mm · pictures: 1 front, 1 back | open,Winter 2026 | Advent calendar · 12 windows · 277 × 190 mm · pictures: 1 front, 1 back' && o_project.s_title === 'Second', o_project);
    // the second changed: no back picture, 6 windows; the first opened over it
    await o_page.f_click_on('#el_picture_remove');
    await f_until(`!document.getElementById('el_sheet__back').classList.contains('has_picture')`);
    await o_page.f_fill('n_window', 6);
    await f_show_projects();
    await f_press('open', 'Winter 2026');
    o_project = await f_o_project();
    f_check('another project opened over unsaved changes: asks first', o_project.s_question === '“Second” has unsaved changes.' && o_project.s_tool === 'Save first,Discard,Cancel' && o_project.s_title === 'Second', o_project);
    await f_press('Cancel');
    o_project = await f_o_project();
    f_check('Cancel: all as it was', o_project.s_tool === 'Save,Advent calendar,Flextangle,Origami letter' && o_project.s_title === 'Second' && o_project.b_dirty && (await f_o_state()).o_setting.n_window === 6, o_project);
    await f_press('open', 'Winter 2026');
    await f_press('Save first');
    await f_until(`document.getElementById('el_project_title').textContent === 'Winter 2026' && document.querySelectorAll('.sheet.has_picture').length === 2`);
    o_project = await f_o_project();
    o_state = await f_o_state();
    f_check('Save first: the second is saved as it was, without its back picture, 6 windows', await f_b_folder('Second', 1) && (await f_o_kept('Second')).o_setting.n_window === 6 && (await f_o_kept('Second')).o_setting.a_o_picture__back.length === 0, await f_a_s_file('Second'));
    f_check('and the first is on screen: its settings, both its pictures, the panel closed, the step as it was', o_project.s_title === 'Winter 2026' && !o_project.b_dirty && !o_project.b_shown && JSON.stringify(o_state.o_setting) === JSON.stringify((await f_o_kept('Winter 2026')).o_setting)
        && o_state.o_setting.n_window === 12 && o_state.s_sheet__picture === 'front,back' && o_state.s_step__open === 'picture' && o_state.n_hit === 0, [o_project, o_state.s_sheet__picture]);
    f_check('the pictures on screen are the project\'s files', await o_page.f_v(`Promise.all(['front', 'back'].map(function(s_sheet){ return fetch(document.querySelector('#el_sheet__' + s_sheet + ' image').href.baseVal).then(function(o){ return o.blob(); }).then(function(o){ return o.size + ' ' + o.type; }); })).then(String)`)
        === `${(await Deno.stat(s_path__other)).size} image/png,${(await Deno.stat(s_path__back)).size} image/png`);
    // changed and opened again: back to what was saved
    await o_page.f_fill('n_window', 20);
    await o_page.f_click_on('[name=s_sheet__picture][value=front] + span');
    await o_page.f_click_on('#el_picture_remove');
    await f_until(`!document.getElementById('el_sheet__front').classList.contains('has_picture')`);
    await f_show_projects();
    await f_press('open', 'Winter 2026');
    await f_press('Discard');
    // the panel closes when all of the project is on screen
    await f_until(`document.querySelectorAll('.sheet.has_picture').length === 2 && !document.getElementById('el_project_box').open`);
    o_state = await f_o_state();
    f_check('the open project opened again, Discard: as it was saved, the removed picture back', o_state.o_setting.n_window === 12 && o_state.s_sheet__picture === 'front,back' && !(await f_o_project()).b_dirty && await f_b_folder('Winter 2026', 2), o_state.s_sheet__picture);
    await f_show_projects();
    await f_press('open', 'Second');
    await f_until(`document.getElementById('el_project_title').textContent === 'Second'`);
    o_state = await f_o_state();
    f_check('without changes another project opens at once: the second, 6 windows, the front\'s picture alone', o_state.o_setting.n_window === 6 && o_state.s_sheet__picture === 'front' && o_state.o_setting.a_o_picture__back.length === 0 && !(await f_o_project()).b_dirty, o_state.s_sheet__picture);
    // names that will not do
    await f_show_projects();
    await o_page.f_fill('el_project_name', 'a/b');
    await f_press('Save');
    await f_until(`document.getElementById('el_project_state').dataset.state === 'note'`);
    f_check('a name with a slash: said, nothing saved', (await f_o_project()).s_state === '“a/b” is not a valid name: use letters, digits, spaces, _ and -, 64 at most.' && String(await f_a_s_file('.')) === 'Second,Winter 2026', (await f_o_project()).s_state);
    await o_page.f_fill('el_project_name', 'Winter 2026');
    f_check('the name of another saved project: said', (await f_o_project()).s_state === '“Winter 2026” is another project’s name', (await f_o_project()).s_state);
    await f_press('Save');
    await f_until(`document.getElementById('el_project_state').dataset.state === 'note'`);
    f_check('and Save does not write over that one', (await f_o_project()).s_state === 'A project “Winter 2026” already exists.' && (await f_o_kept('Winter 2026')).o_setting.n_window === 12, (await f_o_project()).s_state);
    await o_page.f_fill('el_project_name', 'Second');
    // delete
    await f_press('delete', 'Winter 2026');
    o_project = await f_o_project();
    f_check('the cross on a saved project: asks first', o_project.a_s_row[1] === 'Delete “Winter 2026” for good, with its folder?' && Boolean(await f_a_s_file('Winter 2026')), o_project.a_s_row);
    await f_press('Keep');
    f_check('Keep: it stays', (await f_o_project()).a_s_row.length === 2 && (await f_o_project()).a_s_row[1].startsWith('Winter 2026 | ') && Boolean(await f_a_s_file('Winter 2026')));
    await f_press('delete', 'Winter 2026');
    await f_press('Delete');
    await f_until(`document.querySelectorAll('#el_project_list li').length === 1`);
    f_check('Delete: its folder is gone, the open project stays', String(await f_a_s_file('.')) === 'Second' && (await f_o_project()).s_title === 'Second' && !(await f_o_project()).b_dirty, await f_a_s_file('.'));
    await f_press('delete', 'Second');
    await f_press('Delete');
    await f_until(`document.getElementById('el_project_state').dataset.state === 'note'`);
    o_project = await f_o_project();
    f_check('the open project deleted: gone from the folder, still on screen, and Save brings it back', String(await f_a_s_file('.')) === '' && o_project.s_state === 'Deleted “Second”. Save brings it back.' && o_project.s_title === 'not saved' && o_project.s_name === 'Second' && (await f_o_state()).s_sheet__picture === 'front', o_project);
    await f_press('Save');
    await f_until_state('All changes saved');
    f_check('saved again: its folder with its picture', await f_b_folder('Second', 1) && (await f_o_kept('Second')).o_setting.n_window === 6 && (await f_o_project()).s_title === 'Second', await f_a_s_file('Second'));
    // deleted behind the page's back, as another window would
    await Deno.remove(`${s_path__project}/Second`, { recursive: true });
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    await f_show_projects();
    await f_until(`document.getElementById('el_project_state').dataset.state === 'note'`);
    f_check('a project deleted elsewhere: said when the panel opens', (await f_o_project()).s_state === '“Second” is not among the saved projects any more. Save brings it back.' && (await f_o_project()).s_title === 'not saved', (await f_o_project()).s_state);
    await f_press('Save');
    await f_until_state('All changes saved');
    // its picture split in two: two pictures in its settings, one file in its folder
    await o_page.f_click(await f_a_n__px([138.5, 95]));
    await o_page.f_fill('split__n_column', 2);
    await o_page.f_fill('split__n_row', 1);
    await o_page.f_click_on('#el_split');
    await o_page.f_key('s', 2);
    await f_until(`document.getElementById('el_project_title').dataset.state === 'clean'`);
    f_check('a picture split in two and saved: two pictures in the project\'s settings, their one file in its folder', (await f_o_kept('Second')).o_setting.a_o_picture__front.length === 2 && await f_b_folder('Second', 1) && await f_b_same_file(await f_s_path__kept('Second', 'front'), s_path__other), await f_a_s_file('Second'));

    // the server, spoken to without the page
    let f_o_answer = async function(s_path, o_option = {}){
        let o_response = await fetch(`${o_page.s_url}${s_path}`, o_option);
        let a_n = new Uint8Array(await o_response.arrayBuffer());
        let v = null;
        try{ v = JSON.parse(new TextDecoder().decode(a_n)); } catch(o_error){ /* no JSON */ }
        return { n_status: o_response.status, s_type: o_response.headers.get('content-type'), a_n, v };
    };
    let o_option__json = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ o_setting: { n_window: 3 }, s_more: 'not kept' }) };
    let o_answer = await f_o_answer('/api/project');
    f_check('the server lists the saved projects with their settings', o_answer.n_status === 200 && o_answer.v.length === 1 && o_answer.v[0].s_name === 'Second' && o_answer.v[0].o_setting.n_window === 6, o_answer.v);
    o_answer = await f_o_answer('/api/project/Second', { headers: { origin: 'http://127.0.0.1:9999' } });
    f_check('a page of another address is turned away', o_answer.n_status === 403 && o_answer.v.s_message === 'Only the app itself can use this.', [o_answer.n_status, o_answer.v]);
    for(let s_name of ['..%2F..%2Fserve', '.hidden', 'a%2Fb', '%20x', 'x'.repeat(65)]){
        o_answer = await f_o_answer(`/api/project/${s_name}`, o_option__json);
        f_check(`a name that could leave the folder or is too long is refused: ${s_name.slice(0, 20)}`, o_answer.n_status === 400 && o_answer.v.s_message.includes('is not a valid name'), [o_answer.n_status, o_answer.v]);
    }
    for(let s_name of ['CON', 'nul', 'Com1', 'LPT¹']){
        o_answer = await f_o_answer(`/api/project/${encodeURIComponent(s_name)}`, o_option__json);
        f_check(`a name Windows keeps for a device is refused for a new project: ${s_name}`, o_answer.n_status === 400 && o_answer.v.s_message === `“${s_name}” is a name Windows keeps for a device: choose another.`, [o_answer.n_status, o_answer.v]);
    }
    o_answer = await f_o_answer('/api/project/By%20hand', o_option__json);
    f_check('a new project by POST: its settings alone are kept', o_answer.n_status === 201 && JSON.stringify(await f_o_kept('By hand')) === '{"o_setting":{"n_window":3}}', [o_answer.n_status, o_answer.v]);
    f_check('a second POST of the name, a PUT of a name that is not there, a body without settings: refused',
        (await f_o_answer('/api/project/By%20hand', o_option__json)).n_status === 409 && (await f_o_answer('/api/project/Nowhere', { ...o_option__json, method: 'PUT' })).n_status === 404
        && (await f_o_answer('/api/project/By%20hand', { ...o_option__json, method: 'PUT', body: '{"o_setting":[]}' })).n_status === 400 && (await f_o_answer('/api/project/By%20hand', { ...o_option__json, method: 'PUT', body: 'x' })).n_status === 400);
    let a_n__picture = await Deno.readFile(s_path__back);
    o_answer = await f_o_answer('/api/project/By%20hand', { ...o_option__json, method: 'PUT', body: JSON.stringify({ o_setting: { a_o_picture__front: [{ s_file: 'back' }, { s_file: 'other_1' }, { s_file: 'back' }, { s_file: '../x' }], a_o_picture__back: 'none' } }) });
    f_check('a save answers with the picture files its settings name and the folder has not got', o_answer.n_status === 200 && String(o_answer.v.a_s_file__missing) === 'back,other_1', o_answer.v);
    f_check('a picture file by PUT and GET: the same bytes, of its kind', (await f_o_answer('/api/project/By%20hand/back', { method: 'PUT', headers: { 'content-type': 'image/png' }, body: a_n__picture })).n_status === 200
        && String((await f_o_answer('/api/project/By%20hand/back')).a_n) === String(a_n__picture) && (await f_o_answer('/api/project/By%20hand/back')).s_type === 'image/png' && String(await f_a_s_file('By hand')) === 'back.png,project.json');
    f_check('a picture of another kind takes its place', (await f_o_answer('/api/project/By%20hand/back', { method: 'PUT', headers: { 'content-type': 'image/jpeg' }, body: new Uint8Array([1, 2, 3]) })).n_status === 200
        && String(await f_a_s_file('By hand')) === 'back.jpg,project.json' && (await f_o_answer('/api/project/By%20hand/back')).s_type === 'image/jpeg', await f_a_s_file('By hand'));
    o_answer = await f_o_answer('/api/project/By%20hand/other_1', { method: 'PUT', headers: { 'content-type': 'text/plain' }, body: 'no picture' });
    f_check('a file that is no picture is not kept', o_answer.n_status === 415 && o_answer.v.s_message.startsWith('One of the pictures is a file of a kind a project does not keep.') && String(await f_a_s_file('By hand')) === 'back.jpg,project.json', [o_answer.n_status, o_answer.v]);
    f_check('a picture file\'s name that could leave the folder is refused', (await f_o_answer('/api/project/By%20hand/a.b', { method: 'PUT', headers: { 'content-type': 'image/png' }, body: a_n__picture })).n_status === 400
        && (await f_o_answer('/api/project/By%20hand/..%2Fx', { method: 'PUT', headers: { 'content-type': 'image/png' }, body: a_n__picture })).n_status === 400 && (await f_o_answer('/api/project/By%20hand/project')).n_status === 404 && String(await f_a_s_file('.')) === 'By hand,Second');
    o_answer = await f_o_answer('/api/project/By%20hand', { ...o_option__json, method: 'PUT' });
    f_check('saved with settings that name it no longer: the picture file leaves the folder; asked for, it is not there, nor is one of a project that is not there', o_answer.n_status === 200 && String(o_answer.v.a_s_file__missing) === '' && String(await f_a_s_file('By hand')) === 'project.json'
        && (await f_o_answer('/api/project/By%20hand/back')).n_status === 404 && (await f_o_answer('/api/project/Nowhere/back')).n_status === 404, await f_a_s_file('By hand'));
    f_check('a project\'s files are not served as pages', (await f_o_answer('/project/By%20hand/project.json')).n_status === 404 && (await f_o_answer(`/project/Second/${(await f_a_s_file('Second')).find(function(s){ return s.endsWith('.png'); })}`)).n_status === 404);
    f_check('deleted: its folder is gone; a second time: not there', (await f_o_answer('/api/project/By%20hand', { method: 'DELETE' })).n_status === 204 && (await f_a_s_file('By hand')) === null && (await f_o_answer('/api/project/By%20hand', { method: 'DELETE' })).n_status === 404);

    // ---- a new project, then the print: a one-coloured picture, measured from Chrome's PDF at 300 dots per inch
    await f_show_projects();
    await f_press_new('Advent calendar');
    await f_until(`!document.querySelector('.sheet.has_picture')`);
    o_state = await f_o_state();
    o_project = await f_o_project();
    f_check('New, without changes at once: the first step, the settings of the first start, no pictures, no name, the panel closed', o_state.s_step__open === 'paper' && o_state.s_sheet === 'front' && JSON.stringify(o_state.o_setting) === JSON.stringify(o_setting__default) && o_state.s_sheet__has === ''
        && o_project.s_title === 'new' && !o_project.b_dirty && o_project.s_name === '' && !o_project.b_shown, [o_state.s_step__open, o_project]);
    f_check('the project that was open stays as saved', (await f_o_kept('Second')).o_setting.n_window === 6 && await f_b_folder('Second', 1) && (await f_o_kept('Second')).o_setting.a_o_picture__front.length === 2);
    await o_page.f_fill('n_window', 10);
    await f_show_projects();
    o_project = await f_o_project();
    f_check('a new project changed: Not saved yet; the saved one is in the list, not marked', o_project.s_state === 'Not saved yet' && o_project.s_title === 'not saved' && String(o_project.a_s_row) === 'Second | Advent calendar · 6 windows · 277 × 190 mm · pictures: 2 front', o_project);
    await f_press_new('Advent calendar');
    f_check('New over it: asks first', (await f_o_project()).s_question === 'This project is not saved yet.');
    await f_press('Discard');
    await f_until(`document.getElementById('el_project_title').textContent === 'new'`);
    f_check('Discard: the settings of the first start again', JSON.stringify((await f_o_state()).o_setting) === JSON.stringify(o_setting__default));
    await f_show_projects();
    await f_press('open', 'Second');
    await f_until(`document.getElementById('el_project_title').textContent === 'Second' && Boolean(document.querySelector('.sheet.has_picture'))`);
    o_state = await f_o_state();
    f_check('the project with the split picture opened: both pieces on screen, drawn from the one file, no changes', o_state.o_setting.a_o_picture__front.length === 2 && o_state.o_setting.a_o_picture__front[0].s_file === o_state.o_setting.a_o_picture__front[1].s_file && !(await f_o_project()).b_dirty
        && await o_page.f_v(`document.querySelectorAll('#el_sheet__front defs image').length + ' ' + document.querySelectorAll('#el_sheet__front use').length`) === '1 2', o_state.o_setting.a_o_picture__front);
    await f_show_projects();
    await f_press_new('Advent calendar');
    await f_until(`!document.querySelector('.sheet.has_picture')`);
    await o_page.f_wait(200);
    f_check('New again: the first step, nothing of the project left', (await f_o_state()).s_step__open === 'paper' && JSON.stringify((await f_o_state()).o_setting) === JSON.stringify(o_setting__default) && await f_n_file() === 0, await f_n_file());
    let s_path__green = await f_s_path__picture('green.png', 600, 400, `o_context.fillStyle = '#00a050'; o_context.fillRect(0, 0, n_px__x, n_px__y);`);
    // the picture's green, not the green of the dots in the paper's corners
    let f_b_green = function(n_r, n_g, n_b){ return n_r < 40 && n_g > 135 && n_g < 185 && n_b > 60 && n_b < 100; };
    let f_b_red = function(n_r, n_g, n_b){ return n_r > 180 && n_g < 90 && n_b < 90; };
    let f_b_ink = function(n_r, n_g, n_b){ return n_r < 230 || n_g < 230 || n_b < 230; };
    await f_step('picture');
    await f_load(s_path__green, 'front');
    await f_step('output');
    f_check('step Print and cut: the dialog\'s settings and the files\' place are said', await o_page.f_v(`document.getElementById('el_print_note').textContent`) === 'In the print dialog: paper 297 × 210 mm, scale 100 %, margins none; and no fitting to the page in the printer\'s own settings.'
        && await o_page.f_v(`document.getElementById('el_file').textContent`) === 'In the cutter\'s software both files: 297 × 210 mm, the sheet of paper itself, corner on corner.', await o_page.f_v(`document.getElementById('el_file').textContent`));
    a_o_print = await o_page.f_a_o_print();
    f_check('the print: two pages of the sheet\'s size', a_o_print.length === 2 && a_o_print.every(function(o_print){ return f_b_near([o_print.n_px__x, o_print.n_px__y], [297 / 25.4 * 300, 210 / 25.4 * 300], 2); }), a_o_print.map(function(o_print){ return [o_print.n_px__x, o_print.n_px__y]; }));
    let a_n__green = f_a_n__box(a_o_print[0], f_b_green);
    f_check('the pictures: page 1 the picture with 2 of bleed, 8 to 289 and 8 to 202 mm, no cut line on it', f_b_near(a_n__green, [8, 8, 289, 202], 0.1) && !f_a_n__box(a_o_print[0], f_b_red), f_a_n__round(a_n__green));
    console.log(`     the picture: ${f_a_n__round(a_n__green)}`);
    let a_n__red = f_a_n__box(a_o_print[1], f_b_red);
    f_check('page 2, no picture: the back\'s cut lines, the calendar\'s edge 9.9 to 287.1 and 9.9 to 200.1', f_b_near(a_n__red, [9.9, 9.9, 287.1, 200.1], 0.1) && !f_a_n__box(a_o_print[1], f_b_green), f_a_n__round(a_n__red));
    f_check('crop marks and ruler line outside the calendar, from 2 to 295 mm', f_b_near(f_a_n__box(a_o_print[0], f_b_ink), [2, 2, 295, 208], 0.3), f_a_n__round(f_a_n__box(a_o_print[0], f_b_ink)));
    await o_page.f_click_on('.pick label:has([value=both])');
    a_o_print = await o_page.f_a_o_print();
    a_n__red = f_a_n__box(a_o_print[0], f_b_red);
    f_check('pictures with cut lines: the edge on the picture, 9.9 to 287.1 and 9.9 to 200.1', (await f_o_state()).o_setting.s_print === 'both' && f_b_near(a_n__red, [9.9, 9.9, 287.1, 200.1], 0.1) && Boolean(f_a_n__box(a_o_print[0], f_b_green)), f_a_n__round(a_n__red ?? []));
    console.log(`     the edge: ${f_a_n__round(a_n__red ?? [])}`);
    await o_page.f_click_on('.pick label:has([value=cut])');
    a_o_print = await o_page.f_a_o_print();
    f_check('cut lines only: no picture', !f_a_n__box(a_o_print[0], f_b_green) && Boolean(f_a_n__box(a_o_print[0], f_b_red)));
    await o_page.f_click_on('.pick label:has([value=picture])');
    await o_page.f_fill('n_mm__print_x', 1.5);
    await o_page.f_fill('n_mm__print_y', 2.5);
    a_o_print = await o_page.f_a_o_print();
    a_n__green = f_a_n__box(a_o_print[0], f_b_green);
    f_check('shift 1.5 right, 2.5 up: 9.5 to 290.5 and 5.5 to 199.5', f_b_near(a_n__green, [9.5, 5.5, 290.5, 199.5], 0.1), f_a_n__round(a_n__green));
    console.log(`     shifted: ${f_a_n__round(a_n__green)}`);
    await o_page.f_fill('n_mm__print_x', 0);
    await o_page.f_fill('n_mm__print_y', 0);
    await o_page.f_fill('n_mm__bleed', 0);
    await o_page.f_click_on('[name=b_print_guide]');
    a_o_print = await o_page.f_a_o_print();
    f_check('no bleed, no guides: the picture on the calendar and nothing else', f_b_near(f_a_n__box(a_o_print[0], f_b_ink), [10, 10, 287, 200], 0.1) && f_b_near(f_a_n__box(a_o_print[0], f_b_green), [10, 10, 287, 200], 0.1), f_a_n__round(f_a_n__box(a_o_print[0], f_b_ink)));
    await o_page.f_click_on('[name=b_print_guide]');
    await o_page.f_fill('n_mm__bleed', 2);

    // ---- the print's pages as files: read back, the PDF by pdftoppm, the PNG by a reader of its own
    let f_o_print__file = async function(s_sheet, s_type){
        let s_name = `advent_calendar_${s_sheet}_veryos.${s_type}`;
        let a_n = await o_page.f_a_n__download(`[data-page=${s_sheet}][data-type=${s_type}]`, s_name);
        if(!a_n){ return null; }
        if(s_type === 'png'){ return f_o_print__png(a_n); }
        let a_o_page = await o_page.f_a_o_print__pdf(`${o_page.s_path__work}/${s_name}`);
        return { ...a_o_page[0], n_page: a_o_page.length };
    };
    let s_note__page = 'A file is one sheet\'s page of the print, with what is chosen under Print: the sheet of paper, 297 × 210 mm, as a picture of 3508 × 2480 pixels, 300 an inch. Print it at 100 %, without margins.';
    f_check('Print files: four buttons, and what a file is', await o_page.f_v(`[...document.querySelectorAll('[data-page]')].map(function(el){ return el.textContent; }).join()`) === 'Front PDF,Back PDF,Front PNG,Back PNG'
        && await o_page.f_v(`document.getElementById('el_page_note').textContent`) === s_note__page, await o_page.f_v(`document.getElementById('el_page_note').textContent`));
    a_o_print = await o_page.f_a_o_print();
    for(let s_type of ['pdf', 'png']){
        let o_file = await f_o_print__file('front', s_type);
        f_check(`Front ${s_type.toUpperCase()}: the sheet at 300 pixels an inch, 3508 × 2480` + (s_type === 'pdf' ? ', one page of 297 × 210 mm' : ', and the file says 11811 pixels a metre'), Boolean(o_file) && f_b_near([o_file.n_px__x, o_file.n_px__y], [3508, 2480], s_type === 'pdf' ? 2 : 0)
            && (s_type === 'pdf' ? o_file.n_page === 1 : String(o_file.a_n__per_m) === '11811,11811,1'), o_file && [o_file.n_px__x, o_file.n_px__y, o_file.n_page, o_file.a_n__per_m]);
        a_n__green = f_a_n__box(o_file, f_b_green);
        f_check(`Front ${s_type.toUpperCase()}: the picture with 2 of bleed, 8 to 289 and 8 to 202 mm, no cut line on it, crop marks and ruler line from 2 to 295`, f_b_near(a_n__green, [8, 8, 289, 202], 0.1) && !f_a_n__box(o_file, f_b_red) && f_b_near(f_a_n__box(o_file, f_b_ink), [2, 2, 295, 208], 0.3), [f_a_n__round(a_n__green), f_a_n__round(f_a_n__box(o_file, f_b_ink))]);
        f_check(`Front ${s_type.toUpperCase()}: the picture where the print has it, within 0.1 mm`, f_b_near(a_n__green, f_a_n__box(a_o_print[0], f_b_green), 0.1), [f_a_n__round(a_n__green), f_a_n__round(f_a_n__box(a_o_print[0], f_b_green))]);
        console.log(`     the picture in the ${s_type.toUpperCase()}: ${f_a_n__round(a_n__green)}`);
        o_file = await f_o_print__file('back', s_type);
        a_n__red = f_a_n__box(o_file, f_b_red);
        f_check(`Back ${s_type.toUpperCase()}, no picture: the back's cut lines, the calendar's edge 9.9 to 287.1 and 9.9 to 200.1`, Boolean(o_file) && f_b_near(a_n__red, [9.9, 9.9, 287.1, 200.1], 0.1) && !f_a_n__box(o_file, f_b_green), f_a_n__round(a_n__red ?? []));
        console.log(`     the edge in the ${s_type.toUpperCase()}: ${f_a_n__round(a_n__red ?? [])}`);
    }
    // ---- light and colour: the chosen picture's sliders, on the screen, in the print and in the print's files
    // What a colour comes to: lightness, then contrast around middle grey, then saturation
    // around the colour's grey, each cut off at black and white.
    let f_a_n__look = function(a_n__rgb, n_light, n_contrast, n_saturation){
        let f_n = function(n){ return Math.min(255, Math.max(0, n)); };
        let a_n = a_n__rgb.map(function(n){ return f_n(n * n_light); }).map(function(n){ return f_n((n - 127.5) * n_contrast + 127.5); });
        let n_grey = 0.213 * a_n[0] + 0.715 * a_n[1] + 0.072 * a_n[2];
        return a_n.map(function(n){ return f_n(n_grey + (n - n_grey) * n_saturation); });
    };
    // a page's dot at a place in mm, and the screen's at a place of the window
    let f_a_n__dot = function(o_print, a_n__mm){
        let n_at = 3 * (Math.round(a_n__mm[1] / 25.4 * 300) * o_print.n_px__x + Math.round(a_n__mm[0] / 25.4 * 300));
        return [...o_print.a_n__rgb.subarray(n_at, n_at + 3)];
    };
    let f_a_n__screen = async function(a_n){
        await o_page.f_screenshot(`${o_page.s_path__work}/screen.png`);
        let o_screen = await f_o_print__png(await Deno.readFile(`${o_page.s_path__work}/screen.png`));
        let n_at = 3 * (Math.round(a_n[1]) * o_screen.n_px__x + Math.round(a_n[0]));
        return [...o_screen.a_n__rgb.subarray(n_at, n_at + 3)];
    };
    let f_o_look = function(){
        return o_page.f_v(`(function(){
            let el_panel = document.getElementById('el_panel');
            return {
                s_slider: ['light', 'contrast', 'saturation'].map(function(s){ let el = el_panel.elements['look__n_ratio__' + s]; return el.value + ' ' + el.nextElementSibling.textContent; }).join(),
                b_plain: !document.getElementById('el_look_plain').disabled,
                s_filter: [...document.querySelectorAll('#el_sheet__front filter')].map(function(el){ return el.id + ' ' + [...el.children].map(function(el){ return el.tagName; }).join('+'); }).join(),
                o_picture: JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]
            };
        })()`);
    };
    let f_set_look = async function(a_n){
        for(let [n_idx, s_name] of ['light', 'contrast', 'saturation'].entries()){ await o_page.f_fill(`look__n_ratio__${s_name}`, a_n[n_idx]); }
    };
    let a_n__file = [0, 160, 80];
    // a place of the calendar that no cut line crosses: in its margin, before the windows
    let a_n__plain = [6, 6];
    await f_step('picture');
    let o_look = await f_o_look();
    f_check('Light and colour: three sliders at 100 %, nothing for As the file is to do, the picture drawn without a filter', o_look.s_slider === '100 100 %,100 100 %,100 100 %' && !o_look.b_plain && o_look.s_filter === ''
        && o_look.o_picture.n_ratio__light === 1 && o_look.o_picture.n_ratio__contrast === 1 && o_look.o_picture.n_ratio__saturation === 1, o_look);
    let a_n__seen = await f_a_n__screen(await f_a_n__px(a_n__plain));
    f_check('the screen shows the file\'s colour there', f_b_near(a_n__seen, a_n__file, 1), a_n__seen);
    let a_s_seen = [];
    let b_look = true;
    for(let a_n of [[150, 100, 100], [30, 100, 100], [100, 50, 100], [100, 180, 100], [100, 100, 0], [100, 100, 170], [125, 80, 50]]){
        await f_set_look(a_n);
        o_look = await f_o_look();
        a_n__seen = await f_a_n__screen(await f_a_n__px(a_n__plain));
        let a_n__meant = f_a_n__look(a_n__file, a_n[0] / 100, a_n[1] / 100, a_n[2] / 100);
        a_s_seen.push(`${a_n.join(' / ')}: ${a_n__seen} for ${a_n__meant.map(Math.round)}`);
        b_look = b_look && f_b_near(a_n__seen, a_n__meant, 2) && o_look.s_slider === a_n.map(function(n){ return `${n} ${n} %`; }).join() && o_look.b_plain
            && String([o_look.o_picture.n_ratio__light, o_look.o_picture.n_ratio__contrast, o_look.o_picture.n_ratio__saturation]) === String(a_n.map(function(n){ return n / 100; }));
    }
    f_check('lightness 150 and 30, contrast 50 and 180, saturation 0 and 170, and 125 / 80 / 50 together: the picture has the numbers, the sliders say them, the screen shows each colour as reckoned, to 2 of 255', b_look, a_s_seen);
    console.log(`     light and colour on the screen:\n       ${a_s_seen.join('\n       ')}`);
    f_check('drawn through one filter of its own: lightness, contrast, saturation', o_look.s_filter === 'front_look_0 feComponentTransfer+feComponentTransfer+feColorMatrix', o_look.s_filter);
    // in the print and in the files: the same colour, the picture as large and as sharp at its edge as without
    let a_n__meant = f_a_n__look(a_n__file, 1.25, 0.8, 0.5);
    let f_b_meant = function(n_r, n_g, n_b){ return f_b_near([n_r, n_g, n_b], a_n__meant, 12); };
    await f_step('output');
    a_o_print = await o_page.f_a_o_print();
    a_n__seen = f_a_n__dot(a_o_print[0], [148.5, 105]);
    f_check('125 / 80 / 50 in the print: the sheet\'s middle has the colour reckoned, to 6 of 255, and the picture reaches from 8 to 289 and 8 to 202 mm as before', f_b_near(a_n__seen, a_n__meant, 6) && f_b_near(f_a_n__box(a_o_print[0], f_b_meant) ?? [0, 0, 0, 0], [8, 8, 289, 202], 0.1) && !f_a_n__box(a_o_print[0], f_b_green),
        [a_n__seen, a_n__meant.map(Math.round), f_a_n__round(f_a_n__box(a_o_print[0], f_b_meant) ?? [])]);
    console.log(`     125 / 80 / 50 in the print: ${a_n__seen} for ${a_n__meant.map(Math.round)}, the picture ${f_a_n__round(f_a_n__box(a_o_print[0], f_b_meant) ?? [])}`);
    for(let s_type of ['pdf', 'png']){
        let o_file = await f_o_print__file('front', s_type);
        a_n__seen = f_a_n__dot(o_file, [148.5, 105]);
        f_check(`and in the ${s_type.toUpperCase()}: the colour to ${s_type === 'pdf' ? 6 : 2} of 255, the picture where the print has it`, f_b_near(a_n__seen, a_n__meant, s_type === 'pdf' ? 6 : 2) && f_b_near(f_a_n__box(o_file, f_b_meant) ?? [0, 0, 0, 0], [8, 8, 289, 202], 0.1), [a_n__seen, f_a_n__round(f_a_n__box(o_file, f_b_meant) ?? [])]);
        console.log(`     125 / 80 / 50 in the ${s_type.toUpperCase()}: ${a_n__seen}, the picture ${f_a_n__round(f_a_n__box(o_file, f_b_meant) ?? [])}`);
    }
    // kept over a reload; laid anew by a match and after its undo; taken back
    await o_page.f_open('#project');
    await f_step('picture');
    o_look = await f_o_look();
    f_check('a reload keeps it: the sliders, the filter, the colour on the screen', o_look.s_slider === '125 125 %,80 80 %,50 50 %' && o_look.s_filter.startsWith('front_look_0 ') && f_b_near(await f_a_n__screen(await f_a_n__px(a_n__plain)), a_n__meant, 2), o_look);
    let o_picture__look = o_look.o_picture;
    await o_page.f_click_on('#el_match');
    for(let a_n of [[40, 30], [240, 30], [240, 160], [40, 160], [40, 30], [240, 30], [240, 160], [40, 160]]){ await o_page.f_click(await f_a_n__px(a_n), 1); }
    await f_until(`document.getElementById('el_match_bar').hidden`);
    o_look = await f_o_look();
    f_check('matched by four points: a new file, laid anew from the file as it is, with the picture\'s light and colour still its own', o_look.o_picture.s_file !== o_picture__look.s_file && o_look.s_slider === '125 125 %,80 80 %,50 50 %'
        && String([o_look.o_picture.n_ratio__light, o_look.o_picture.n_ratio__contrast, o_look.o_picture.n_ratio__saturation]) === '1.25,0.8,0.5' && f_b_near(await f_a_n__screen(await f_a_n__px([138.5, 6])), a_n__meant, 2), [o_look, await f_a_n__screen(await f_a_n__px([138.5, 6]))]);
    await o_page.f_click_on('#el_match_undo');
    o_look = await f_o_look();
    f_check('Undo the match: the picture as it was, light and colour too', JSON.stringify(o_look.o_picture) === JSON.stringify(o_picture__look), o_look.o_picture);
    await o_page.f_click_on('#el_look_plain');
    o_look = await f_o_look();
    f_check('As the file is: the sliders at 100 again, no filter, the file\'s colour on the screen', o_look.s_slider === '100 100 %,100 100 %,100 100 %' && !o_look.b_plain && o_look.s_filter === '' && o_look.o_picture.n_ratio__light === 1 && o_look.o_picture.n_ratio__contrast === 1 && o_look.o_picture.n_ratio__saturation === 1
        && f_b_near(await f_a_n__screen(await f_a_n__px(a_n__plain)), a_n__file, 1), o_look);
    await f_step('output');

    // the picture split into 3 x 2 pieces, and a second picture on it: the files show both, the pieces as one picture
    let s_path__magenta = await f_s_path__picture('magenta.png', 600, 400, `o_context.fillStyle = '#ff00ff'; o_context.fillRect(0, 0, n_px__x, n_px__y);`);
    let f_b_magenta = function(n_r, n_g, n_b){ return n_r > 200 && n_g < 110 && n_b > 200; };
    await f_step('picture');
    await o_page.f_fill('split__n_column', 3);
    await o_page.f_fill('split__n_row', 2);
    await o_page.f_click_on('#el_split');
    await o_page.f_choose('#el_picture_file', [s_path__magenta]);
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front.length === 7`);
    await f_step('output');
    a_o_print = await o_page.f_a_o_print();
    f_check('six pieces and a picture on them, in the print: the pieces as the one picture they were, 8 to 289 and 8 to 202 around the other, which lies 102.3 to 194.7 and 74.2 to 135.8', f_b_near(f_a_n__box(a_o_print[0], f_b_green), [8, 8, 289, 202], 0.1) && f_b_near(f_a_n__box(a_o_print[0], f_b_magenta), [102.33, 74.22, 194.67, 135.78], 0.1), [f_a_n__round(f_a_n__box(a_o_print[0], f_b_green)), f_a_n__round(f_a_n__box(a_o_print[0], f_b_magenta) ?? [])]);
    for(let s_type of ['pdf', 'png']){
        let o_file = await f_o_print__file('front', s_type);
        // dots of the calendar that are neither picture: where two pieces meet the paper must not show
        let n_other = 0;
        for(let n_y = Math.round(12 / 25.4 * 300); n_y < Math.round(198 / 25.4 * 300); n_y++){
            for(let n_x = Math.round(12 / 25.4 * 300); n_x < Math.round(285 / 25.4 * 300); n_x++){
                let n_at = 3 * (n_y * o_file.n_px__x + n_x);
                if(!f_b_green(o_file.a_n__rgb[n_at], o_file.a_n__rgb[n_at + 1], o_file.a_n__rgb[n_at + 2]) && !f_b_magenta(o_file.a_n__rgb[n_at], o_file.a_n__rgb[n_at + 1], o_file.a_n__rgb[n_at + 2]) && Math.abs(n_x - 102.33 / 25.4 * 300) > 3 && Math.abs(n_x - 194.67 / 25.4 * 300) > 3 && Math.abs(n_y - 74.22 / 25.4 * 300) > 3 && Math.abs(n_y - 135.78 / 25.4 * 300) > 3){ n_other++; }
            }
        }
        f_check(`and in the ${s_type.toUpperCase()}`, f_b_near(f_a_n__box(o_file, f_b_green), [8, 8, 289, 202], 0.1) && f_b_near(f_a_n__box(o_file, f_b_magenta), [102.33, 74.22, 194.67, 135.78], 0.15), [f_a_n__round(f_a_n__box(o_file, f_b_green)), f_a_n__round(f_a_n__box(o_file, f_b_magenta) ?? [])]);
        console.log(`     the pieces in the ${s_type.toUpperCase()}: ${n_other} dots of the calendar where two pieces meet are neither picture's colour`);
    }
    // the one-coloured picture alone again
    await f_step('picture');
    await f_load(s_path__green, 'front');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front.length === 1`);
    await f_step('output');
    f_check('the note is as before, the buttons are to be pressed again', await o_page.f_v(`document.getElementById('el_page_note').textContent`) === s_note__page && (await f_o_state()).n_page__disabled === 0);
    // what is chosen under Print holds for the files: cut lines on the picture, shifted; then the lines alone
    await o_page.f_click_on('.pick label:has([value=both])');
    await o_page.f_fill('n_mm__print_x', 1.5);
    await o_page.f_fill('n_mm__print_y', 2.5);
    for(let s_type of ['pdf', 'png']){
        let o_file = await f_o_print__file('front', s_type);
        f_check(`Front ${s_type.toUpperCase()}, pictures with cut lines, shift 1.5 right, 2.5 up: the picture 9.5 to 290.5 and 5.5 to 199.5, the edge 11.4 to 288.6 and 7.4 to 197.6`, f_b_near(f_a_n__box(o_file, f_b_green), [9.5, 5.5, 290.5, 199.5], 0.1) && f_b_near(f_a_n__box(o_file, f_b_red), [11.4, 7.4, 288.6, 197.6], 0.1), [f_a_n__round(f_a_n__box(o_file, f_b_green)), f_a_n__round(f_a_n__box(o_file, f_b_red) ?? [])]);
    }
    await o_page.f_fill('n_mm__print_x', 0);
    await o_page.f_fill('n_mm__print_y', 0);
    await o_page.f_click_on('.pick label:has([value=cut])');
    let o_file__cut = await f_o_print__file('front', 'png');
    f_check('Front PNG, cut lines only: no picture', !f_a_n__box(o_file__cut, f_b_green) && f_b_near(f_a_n__box(o_file__cut, f_b_red), [9.9, 9.9, 287.1, 200.1], 0.1));
    await o_page.f_click_on('.pick label:has([value=picture])');
    // a photo that says it lies turned, as a phone's does: 1200 × 600 in the file, a quarter turn with the clock to show it, so its first corner comes to lie top right
    let s_url__turned = await o_page.f_v(`(function(){
        let el_canvas = document.createElement('canvas');
        el_canvas.width = 1200;
        el_canvas.height = 600;
        let o_context = el_canvas.getContext('2d');
        o_context.fillStyle = '#00a050'; o_context.fillRect(0, 0, 1200, 600);
        o_context.fillStyle = '#ff00ff'; o_context.fillRect(0, 0, 300, 300);
        return el_canvas.toDataURL('image/jpeg', 1);
    })()`);
    let a_n__jpeg = Uint8Array.from(atob(s_url__turned.split(',')[1]), function(s){ return s.charCodeAt(0); });
    // behind the file's first two bytes: Exif, with the one entry "orientation 6"
    let a_n__exif = [0xFF, 0xE1, 0x00, 0x22, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00, 0x4D, 0x4D, 0x00, 0x2A, 0x00, 0x00, 0x00, 0x08, 0x00, 0x01, 0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00, 0x06, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00];
    await Deno.writeFile(`${o_page.s_path__work}/turned.jpg`, Uint8Array.from([...a_n__jpeg.subarray(0, 2), ...a_n__exif, ...a_n__jpeg.subarray(2)]));
    let o_picture__green = await f_o_picture();
    await f_step('picture');
    await f_load(`${o_page.s_path__work}/turned.jpg`, 'front');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]?.n_px__x === 600`);
    await o_page.f_click_on('[data-picture=contain]');
    o_picture = await f_o_picture();
    f_check('a JPEG of 1200 × 600 that says it lies turned: taken as 600 × 1200, fitted 95 × 190 mm', o_picture.n_px__x === 600 && o_picture.n_px__y === 1200 && f_b_near(f_a_n__size(o_picture), [95, 190], 1e-9), o_picture);
    await f_step('output');
    a_o_print = await o_page.f_a_o_print();
    f_check('in the print its first corner lies top right: 148.5 to 196 and 10 to 57.5 mm', f_b_near(f_a_n__box(a_o_print[0], f_b_magenta), [148.5, 10, 196, 57.5], 0.5), f_a_n__round(f_a_n__box(a_o_print[0], f_b_magenta) ?? []));
    for(let s_type of ['pdf', 'png']){
        let o_file = await f_o_print__file('front', s_type);
        f_check(`and in the ${s_type.toUpperCase()}, the picture 101 to 196 and 10 to 200`, f_b_near(f_a_n__box(o_file, f_b_magenta), [148.5, 10, 196, 57.5], 0.5) && f_b_near(f_a_n__box(o_file, function(n_r, n_g, n_b){ return f_b_green(n_r, n_g, n_b) || f_b_magenta(n_r, n_g, n_b); }), [101, 10, 196, 200], 0.5), f_a_n__round(f_a_n__box(o_file, f_b_magenta) ?? []));
    }
    // a sheet too large for 300 pixels an inch
    await f_step('paper');
    await o_page.f_fill('n_mm__sheet_x', 1500);
    await o_page.f_fill('n_mm__sheet_y', 1000);
    await f_step('output');
    f_check('a sheet of 1500 × 1000 mm: its file is 8192 pixels wide, 139 an inch, and says so', (await o_page.f_v(`document.getElementById('el_page_note').textContent`)).includes('1500 × 1000 mm, as a picture of 8192 × 5461 pixels, 139 an inch.'), await o_page.f_v(`document.getElementById('el_page_note').textContent`));
    let a_n__large = await o_page.f_a_n__download('[data-page=back][data-type=png]', 'advent_calendar_back_veryos.png');
    let o_view__large = a_n__large && new DataView(a_n__large.buffer);
    f_check('Back PNG of that sheet: 8192 × 5461 pixels, 5461 a metre', Boolean(a_n__large) && o_view__large.getUint32(16) === 8192 && o_view__large.getUint32(20) === 5461 && o_view__large.getUint32(41) === 5461, a_n__large && [o_view__large.getUint32(16), o_view__large.getUint32(20), o_view__large.getUint32(41)]);
    await f_step('paper');
    await o_page.f_fill('el_format', '297 210');
    // the one-coloured picture again
    await f_step('picture');
    await f_load(s_path__green, 'front');
    await f_until(`JSON.parse(localStorage.getItem('paper_advent_calendar')).a_o_picture__front[0]?.n_px__y === 400`);
    f_check('the one-coloured picture again, where it lay', f_b_same_picture(await f_o_picture(), o_picture__green), await f_o_picture());
    // a stretched and skewed picture in the print: 100 wide, half as high again as its shape, so 100 high, leaning by 20°, around 148.5 / 105 of the sheet
    await f_step('picture');
    for(let [s_name, n] of [['picture__n_mm__size_x', 100], ['picture__stretch', 150], ['picture__n_deg__skew', 20]]){ await o_page.f_fill(s_name, n); }
    a_o_print = await o_page.f_a_o_print();
    a_n__green = f_a_n__box(a_o_print[0], f_b_green);
    let n_mm__lean = 50 * Math.tan(20 * Math.PI / 180);
    f_check('stretched and skewed, the print\'s picture is 100 high and reaches 18.2 further to both sides: 80.3 to 216.7 and 55 to 155', f_b_near(a_n__green, [98.5 - n_mm__lean, 55, 198.5 + n_mm__lean, 155], 0.15), f_a_n__round(a_n__green));
    // the picture's left and right end in the row of dots n_mm__y from the page's top
    let f_a_n__row = function(n_mm__y){
        let n_y = Math.round(n_mm__y / 25.4 * 300);
        let a_n_x = [];
        for(let n_x = 0; n_x < a_o_print[0].n_px__x; n_x++){
            let n_at = 3 * (n_y * a_o_print[0].n_px__x + n_x);
            if(f_b_green(a_o_print[0].a_n__rgb[n_at], a_o_print[0].a_n__rgb[n_at + 1], a_o_print[0].a_n__rgb[n_at + 2])){ a_n_x.push(n_x); }
        }
        return [a_n_x[0] * 25.4 / 300, (a_n_x[a_n_x.length - 1] + 1) * 25.4 / 300];
    };
    let n_mm__lean_row = 45 * Math.tan(20 * Math.PI / 180);
    f_check('it leans to the right at the top: 100 wide in every row, 45 above its middle 16.4 further right, 45 below it as far left', f_b_near(f_a_n__row(60), [98.5 + n_mm__lean_row, 198.5 + n_mm__lean_row], 0.2) && f_b_near(f_a_n__row(150), [98.5 - n_mm__lean_row, 198.5 - n_mm__lean_row], 0.2), [f_a_n__round(f_a_n__row(60)), f_a_n__round(f_a_n__row(150))]);
    console.log(`     stretched and skewed: ${f_a_n__round(a_n__green)}; the row at 60: ${f_a_n__round(f_a_n__row(60))}, at 150: ${f_a_n__round(f_a_n__row(150))}`);
    await o_page.f_fill('picture__stretch', 100);
    await o_page.f_fill('picture__n_deg__skew', 0);
    await o_page.f_click_on('[data-picture=cover]');
    await f_step('output');
    await o_page.f_open('#project');
    f_check('a reload keeps what is printed', (await f_o_state()).o_setting.s_print === 'picture' && await o_page.f_v(`document.querySelector('[name=s_print]:checked').value`) === 'picture');
    // A4 standing, the calendar off its middle
    await o_page.f_click_on('.pick label:has([value=both])');
    await f_step('paper');
    await o_page.f_fill('el_format', '210 297');
    for(let [s_name, n] of [['n_mm__calendar_x', 150], ['n_mm__calendar_y', 200], ['n_mm__left', 12.5], ['n_mm__bottom', 30]]){ await o_page.f_fill(s_name, n); }
    await f_check_fit('A4 portrait', 210 / 297);
    a_o_print = await o_page.f_a_o_print();
    a_n__red = f_a_n__box(a_o_print[0], f_b_red);
    f_check('A4 portrait, calendar 150 x 200 at 12.5 / 30: pages 210 x 297, the edge 12.4 to 162.6 and 66.9 to 267.1', f_b_near([a_o_print[0].n_px__x, a_o_print[0].n_px__y], [210 / 25.4 * 300, 297 / 25.4 * 300], 2) && f_b_near(a_n__red, [12.4, 66.9, 162.6, 267.1], 0.1), f_a_n__round(a_n__red));
    console.log(`     the edge: ${f_a_n__round(a_n__red)}`);

    // ---- the cutting files
    await f_step('output');
    o_state = await f_o_state();
    for(let s_sheet of ['front', 'back']){
        await o_page.f_click_on(`#el_download__${s_sheet}`);
        let s_svg = '';
        for(let n_try = 0; n_try < 100 && !s_svg; n_try++){
            await o_page.f_wait(50);
            s_svg = await Deno.readTextFile(`${o_page.s_path__work}/advent_calendar_${s_sheet}_veryos.svg`).catch(function(){ return ''; });
        }
        f_check(`${s_sheet} SVG: the file the module makes of the page's settings, the sheet's size`, s_svg === f_s_svg(o_state.o_setting, s_sheet) && s_svg.includes('width="210mm" height="297mm"'), s_svg.slice(0, 200));
    }

    // ---- another kind of pattern: a flextangle, of one sheet
    let f_o_flex = function(){
        return o_page.f_v(`(function(){
            let f_b = function(el){ return el.getClientRects().length > 0; };
            let f_a_n = function(el){ let o = el.getBoundingClientRect(); return [o.left, o.top, o.right, o.bottom]; };
            let f_s = function(s_id){ return document.getElementById(s_id)?.textContent ?? null; };
            let el_outline = document.querySelector('.sheet.shown #front_outline');
            return {
                o_setting: JSON.parse(localStorage.getItem('paper_advent_calendar')),
                s_kind: f_s('el_kind'),
                s_step: [...document.querySelectorAll('#el_step button')].map(function(el){ return el.textContent; }).join(),
                s_step__open: [...document.querySelectorAll('.step')].filter(f_b).map(function(el){ return el.dataset.step; }).join(),
                s_step__bad: [...document.querySelectorAll('#el_step .bad')].map(function(el){ return el.dataset.step; }).join(),
                s_sheet: [...document.querySelectorAll('.sheet')].filter(f_b).map(function(el){ return el.dataset.sheet; }).join(),
                n_choice: [...document.querySelectorAll('.sheet_choice')].filter(f_b).length,
                s_status: f_s('el_status'),
                s_place: f_s('el_place'),
                s_size: f_s('el_net_size'),
                s_net: f_s('el_net'),
                s_fold: f_s('el_fold'),
                s_title: f_s('el_picture_title'),
                s_print: f_s('el_print'),
                s_file: f_s('el_file'),
                s_button: [...document.querySelectorAll('[data-page], [data-download]')].map(function(el){ return el.textContent; }).join(),
                s_id: [...document.querySelectorAll('.sheet.shown .cut path')].map(function(el){ return el.id; }).join(),
                // the words the net writes itself, and how high their letters are
                s_glue: [...document.querySelectorAll('.sheet.shown .text text:not([data-text])')].map(function(el){ return el.textContent; }).join(),
                s_glue__size: [...new Set([...document.querySelectorAll('.sheet.shown .text text:not([data-text])')].map(function(el){ return el.getAttribute('font-size'); }))].join(),
                s_glue__note: f_s('el_glue'),
                s_width: [...new Set([...document.querySelectorAll('.sheet.shown .cut path')].map(function(el){ return el.getAttribute('stroke-width'); }))].join(),
                s_d__valley: document.querySelector('.sheet.shown #front_fold_valley')?.getAttribute('d') ?? '',
                a_n__sheet: f_a_n(document.querySelector('.sheet.shown')),
                a_n__outline: el_outline ? f_a_n(el_outline) : null,
                a_n__window: [innerWidth, innerHeight, document.documentElement.scrollWidth, document.documentElement.scrollHeight],
                a_n__panel_scroll: [document.getElementById('el_panel').scrollWidth, document.getElementById('el_panel').clientWidth]
            };
        })()`);
    };
    // the outline as the sheet shows it, in mm: from the sheet's left, from its bottom, its width and height
    let f_a_n__outline = function(o_flex){
        let n_px__per_mm = (o_flex.a_n__sheet[2] - o_flex.a_n__sheet[0]) / o_flex.o_setting.n_mm__sheet_x;
        return [o_flex.a_n__outline[0] - o_flex.a_n__sheet[0], o_flex.a_n__sheet[3] - o_flex.a_n__outline[3], o_flex.a_n__outline[2] - o_flex.a_n__outline[0], o_flex.a_n__outline[3] - o_flex.a_n__outline[1]].map(function(n){ return n / n_px__per_mm; });
    };
    // a place of the net, in its mm, in the window's pixels
    let f_a_n__px__net = async function(a_n){
        let { o_setting, a_n__sheet } = await f_o_flex();
        let n_px__per_mm = (a_n__sheet[2] - a_n__sheet[0]) / o_setting.n_mm__sheet_x;
        return [a_n__sheet[0] + (o_setting.n_mm__left + a_n[0]) * n_px__per_mm, a_n__sheet[1] + (o_setting.n_mm__sheet_y - o_setting.n_mm__bottom - f_o_net(o_setting).n_mm__y + a_n[1]) * n_px__per_mm];
    };
    let f_d__valley = function(o_setting){ return f_s_svg({ ...o_setting, b_sheet_dot: false }, 'front').match(/id="front_fold_valley"[^>]* d="([^"]*)"/)[1]; };
    await f_show_projects();
    await f_press_new('Flextangle');
    f_check('a new project of another kind asks first over what is not saved', (await f_o_project()).s_question === 'This project is not saved yet.', (await f_o_project()).s_question);
    await f_press('Discard');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle'`);
    let o_flex = await f_o_flex();
    f_check('New, Flextangle: named in the bar, step 2 is Shape, the first step open, one sheet and no choice of sheets', o_flex.s_kind === 'Flextangle' && o_flex.s_step === '1Paper,2Shape,3Picture,4Text,5Cuts,6Print and cut' && o_flex.s_step__open === 'paper'
        && o_flex.s_sheet === 'front' && o_flex.n_choice === 0 && (await f_o_project()).s_title === 'new', o_flex);
    f_check('its settings are a flextangle\'s of the first start', JSON.stringify(o_flex.o_setting) === JSON.stringify(f_o_setting__default('flextangle')), o_flex.o_setting);
    a_s_name__missing = await o_page.f_v(`${JSON.stringify(Object.keys(f_o_setting__default('flextangle')))}.filter(function(s_name){ return !document.getElementById('el_panel').elements[s_name]; })`);
    f_check('every setting of it has a field but the kind, the pictures and the texts, and every field lies in a step', String(a_s_name__missing) === 's_kind,a_o_picture__front,a_o_picture__back,a_o_text__front,a_o_text__back'
        && await o_page.f_v(`[...document.getElementById('el_panel').elements].every(function(el){ return el.closest('.step'); })`), a_s_name__missing);
    f_check('nothing of the calendar is left in the page', await o_page.f_v(`!document.getElementById('el_own_title') && !document.getElementById('el_panel').elements.n_window && !document.getElementById('el_download__back') && !document.querySelector('.hit, .opening')`));
    f_check('step Paper: the net\'s size from its shape, and what its place leaves', o_flex.s_size === 'Size 248 × 100 mm, by its triangles: step 2, Shape.' && o_flex.s_place === 'That leaves 39 mm to the sheet\'s right edge and 100 mm to its top.' && o_flex.s_status === '', [o_flex.s_size, o_flex.s_place, o_flex.s_status]);
    f_check('the sheet shows the net: the paper\'s corners, folds, no logo, the outline last; the outline 248 × 100 mm, 10 from the sheet\'s left and bottom; \'glue\' on its 8 tabs', o_flex.s_id === 'front_sheet,front_fold_valley,front_fold_mountain,front_outline'
        && f_b_near(f_a_n__outline(o_flex), [10, 10, 248, 100], 0.5) && o_flex.s_glue === 'glue,glue,glue,glue,glue,glue,glue,glue', [o_flex.s_id, f_a_n__round(f_a_n__outline(o_flex)), o_flex.s_glue]);
    await o_page.f_click_on('#el_legend_box summary');
    f_check('Line colours: 6 kinds of line', await o_page.f_v(`document.querySelectorAll('#el_legend li').length`) === 6);
    await o_page.f_click(await f_a_n__px__net([124, 50]));
    for(let s_step of ['pattern', 'picture', 'text', 'cut', 'output', 'paper']){
        await f_step(s_step);
        o_flex = await f_o_flex();
        f_check(`flextangle, step ${s_step}: its settings alone, nothing to scroll sideways`, o_flex.s_step__open === s_step && o_flex.a_n__panel_scroll[0] <= o_flex.a_n__panel_scroll[1] && o_flex.a_n__window[2] <= o_flex.a_n__window[0] && o_flex.a_n__window[3] <= o_flex.a_n__window[1], o_flex.a_n__window);
    }
    await f_step('pattern');
    await o_page.f_fill('n_mm__base', 30);
    o_flex = await f_o_flex();
    f_check('step Shape, base 30: the net is 188 × 75 mm, on the sheet too', o_flex.o_setting.n_mm__base === 30 && o_flex.s_net === 'The net is 188 × 75 mm: 6 × the height and the end tab wide, 2.5 × the base high.' && f_b_near(f_a_n__outline(o_flex), [10, 10, 188, 75], 0.5), [o_flex.s_net, f_a_n__round(f_a_n__outline(o_flex))]);
    await o_page.f_fill('n_mm__tab', 20);
    o_flex = await f_o_flex();
    f_check('an end tab longer than half the base: said with its step, the step marked', o_flex.s_status.startsWith('Shape, End tab: ') && o_flex.s_step__bad === 'pattern' && o_flex.o_setting.n_mm__tab === 8, o_flex.s_status);
    await o_page.f_fill('n_mm__tab', 8);
    await o_page.f_fill('n_mm__base', 40);
    await f_step('cut');
    // each logo's box on the first glue tab, in the net's mm: in the tab's square corner at 40 / 0, 2 mm from the top edge and from the fold
    for(let [s_logo, n_x, n_y] of [['veryos', 12.18, 8.67], ['tracetrove', 7.07, 11.23], ['polyprints', 8.34, 10.59]]){
        await o_page.f_fill('s_logo', s_logo);
        o_flex = await f_o_flex();
        let a_n__logo = await o_page.f_v(`(function(){ let o = document.querySelector('.sheet.shown #front_logo').getBoundingClientRect(); let o_net = document.querySelector('.sheet.shown #front_outline').getBoundingClientRect(); return [o.left - o_net.left, o.top - o_net.top, o.right - o_net.left, o.bottom - o_net.top]; })()`);
        let n_px__per_mm = (o_flex.a_n__sheet[2] - o_flex.a_n__sheet[0]) / 297;
        f_check(`Logo on a glue tab, ${s_logo}: dotted in the first tab's corner, ${n_x} × ${n_y} mm, as the module has it; that tab has no word, the other 7 have`, o_flex.o_setting.s_logo === s_logo && o_flex.s_id === 'front_sheet,front_fold_valley,front_fold_mountain,front_logo,front_outline'
            && f_b_near(a_n__logo.map(function(n){ return n / n_px__per_mm; }), [38 - n_x, 2, 38, 2 + n_y], 0.3) && o_flex.s_glue === 'glue,glue,glue,glue,glue,glue,glue' && o_flex.s_fold === ''
            && await o_page.f_v(`document.querySelector('.sheet.shown #front_logo').getAttribute('d')`) === f_s_svg({ ...o_flex.o_setting, b_sheet_dot: false }, 'front').match(/id="front_logo"[^>]* d="([^"]*)"/)[1], [o_flex.s_id, a_n__logo.map(function(n){ return +(n / n_px__per_mm).toFixed(2); }), o_flex.s_glue]);
    }
    await o_page.f_fill('s_logo', 'veryos');
    await o_page.f_fill('n_mm__base', 20);
    o_flex = await f_o_flex();
    f_check('base 20: the glue tab is too small for the logo, said, and it is left out; its tab says glue again, the words 2.11 and 2.87 mm high, as their tabs leave', o_flex.s_fold === 'The glue tab leaves the logo 6.09 mm at its longer side, less than 8: left out.' && o_flex.s_id === 'front_sheet,front_fold_valley,front_fold_mountain,front_outline'
        && o_flex.s_glue.split(',').length === 8 && o_flex.s_glue__size === '2.1098,2.8661', [o_flex.s_fold, o_flex.s_id, o_flex.s_glue, o_flex.s_glue__size]);
    await o_page.f_fill('n_mm__base', 40);
    await o_page.f_fill('s_logo', 'none');
    o_flex = await f_o_flex();
    f_check('base 40, no logo: the net without it, 8 words of 4 mm', o_flex.o_setting.s_logo === 'none' && o_flex.s_id === 'front_sheet,front_fold_valley,front_fold_mountain,front_outline' && o_flex.s_glue.split(',').length === 8 && o_flex.s_glue__size === '4' && o_flex.s_fold === '', [o_flex.s_id, o_flex.s_glue__size]);
    let s_setting__flex = JSON.stringify((await f_o_flex()).o_setting);
    await f_step('pattern');
    await o_page.f_drag(await f_a_n__px__net([40, 20]), await f_a_n__px__net([90, 60]));
    f_check('step Shape: a drag on the sheet changes nothing', JSON.stringify((await f_o_flex()).o_setting) === s_setting__flex && s_setting__flex === JSON.stringify(f_o_setting__default('flextangle')));
    await f_step('cut');
    await o_page.f_fill('n_mm__dash', 1.4);
    await o_page.f_fill('n_mm__gap', 3.9);
    await o_page.f_fill('n_mm__line', 0.45);
    o_flex = await f_o_flex();
    f_check('step Cuts, dash 1.4, gap 3.9, line 0.45: the sheet\'s folds are the module\'s, the lines 0.45 wide', o_flex.s_d__valley === f_d__valley(o_flex.o_setting) && o_flex.s_d__valley.startsWith('M 40 4 L 40 5.4 M 40 9.3 L 40 10.7 ') && o_flex.s_width === '0.45' && o_flex.s_fold === '', [o_flex.s_d__valley.slice(0, 60), o_flex.s_width]);

    // texts on the net, and its own words
    await f_step('text');
    o_text__page = await f_o_text__page();
    f_check('step Text, a flextangle: no sheet to choose, no text of the project\'s own; the net\'s 8 words are on the sheet and none of them is to take hold of; the switch for them is on', !o_text__page.b_choice && o_text__page.s_title === 'Texts' && o_text__page.s_hint === 'None yet.'
        && o_text__page.a_s_text.length === 8 && o_text__page.n_text__own === 0 && o_text__page.n_hit === 0 && o_text__page.s_has_print === 'front' && await o_page.f_v(`document.getElementById('el_panel').elements.b_glue.checked`) && (await f_o_flex()).s_glue__note === '', o_text__page);
    await o_page.f_click(await f_a_n__px__net([26.67, 6.67]));
    f_check('a click on one of the net\'s words chooses nothing', !(await f_o_text__page()).b_field && (await f_o_text__page()).n_hit === 0);
    await o_page.f_click_on('[name=b_glue]');
    o_flex = await f_o_flex();
    f_check('\'glue\' on the tabs switched off: no word on the sheet, nothing to print but the cut lines', o_flex.o_setting.b_glue === false && o_flex.s_glue === '' && (await f_o_text__page()).s_has_print === '', [o_flex.o_setting.b_glue, o_flex.s_glue]);
    await o_page.f_click_on('[name=b_glue]');
    await o_page.f_click_on('#el_text_add');
    o_text__page = await f_o_text__page();
    f_check('Add a text: Text, 6 mm high, black, in the net\'s middle at 124 / 50, chosen; its words marked in their field to be typed over', JSON.stringify(o_text__page.a_o_text__front) === '[{"s_text":"Text","n_mm__x":124,"n_mm__y":50,"n_mm__size":6,"n_deg":0,"s_colour":"#000000"}]' && o_text__page.s_field === 'Text|124|50|6|0|#000000'
        && o_text__page.s_focus === 'text__s_text' && await o_page.f_v(`document.activeElement.selectionStart === 0 && document.activeElement.selectionEnd === 4`) && o_text__page.n_text__own === 1 && o_text__page.s_hit__selected === '0' && o_text__page.a_s_text.length === 9, o_text__page);
    await o_page.f_type('Tom & <Ida>');
    o_text__page = await f_o_text__page();
    let a_n__text = await f_a_n__text(0);
    let a_n__net_middle = await f_a_n__px__net([124, 50]);
    f_check('typed over with Tom & <Ida>: the sheet shows the words as typed, their middle on 124 / 50 of the net', o_text__page.a_o_text__front[0].s_text === 'Tom & <Ida>' && o_text__page.a_s_text.at(-1) === 'Tom & <Ida>' && f_b_near(a_n__text.slice(4), a_n__net_middle, 1.5)
        && a_n__text[2] - a_n__text[0] > 4 * (a_n__text[3] - a_n__text[1]), [o_text__page.a_o_text__front, a_n__text, a_n__net_middle]);
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview_text.png`); }
    await o_page.f_drag(a_n__text.slice(4), await f_a_n__px__net([60, 70]));
    o_text__page = await f_o_text__page();
    f_check('dragged on the sheet: its middle goes with the pointer to 60 / 70, in hundredths of a mm, and its fields follow', f_b_near([o_text__page.a_o_text__front[0].n_mm__x, o_text__page.a_o_text__front[0].n_mm__y], [60, 70], 0.4)
        && o_text__page.a_o_text__front[0].n_mm__x === Math.round(o_text__page.a_o_text__front[0].n_mm__x * 100) / 100 && o_text__page.s_field === `Tom & <Ida>|${o_text__page.a_o_text__front[0].n_mm__x}|${o_text__page.a_o_text__front[0].n_mm__y}|6|0|#000000`
        && f_b_near((await f_a_n__text(0)).slice(4), await f_a_n__px__net([60, 70]), 2), [o_text__page.a_o_text__front, o_text__page.s_field]);
    await o_page.f_fill('text__n_mm__x', 124);
    await o_page.f_fill('text__n_mm__y', 50);
    await o_page.f_fill('text__n_mm__size', 12);
    await o_page.f_fill('text__n_deg', -90);
    await o_page.f_fill('text__s_colour', '#ff00ff');
    o_text__page = await f_o_text__page();
    a_n__text = await f_a_n__text(0);
    f_check('set by its fields: back to 124 / 50, 12 mm high, turned to read upwards, magenta: on the sheet higher than wide around the same middle, in that colour', JSON.stringify(o_text__page.a_o_text__front) === '[{"s_text":"Tom & <Ida>","n_mm__x":124,"n_mm__y":50,"n_mm__size":12,"n_deg":-90,"s_colour":"#ff00ff"}]'
        && f_b_near(a_n__text.slice(4), a_n__net_middle, 2.5) && a_n__text[3] - a_n__text[1] > 3 * (a_n__text[2] - a_n__text[0])
        && await o_page.f_v(`document.querySelector('.sheet.shown .text text[data-text]').getAttribute('fill') + ' ' + document.querySelector('.sheet.shown .text text[data-text]').getAttribute('font-size')`) === '#ff00ff 12', [o_text__page.a_o_text__front, a_n__text]);
    await o_page.f_fill('text__n_mm__size', 0.5);
    o_text__page = await f_o_text__page();
    f_check('a letter height below 1 mm: said with its step, the step marked, the text as it was', (await f_o_flex()).s_status.startsWith('Text, Letter height: ') && (await f_o_flex()).s_step__bad === 'text' && o_text__page.a_o_text__front[0].n_mm__size === 12, (await f_o_flex()).s_status);
    await o_page.f_fill('text__n_mm__size', 12);
    await o_page.f_click_on('#el_text_add');
    await o_page.f_type('second');
    o_text__page = await f_o_text__page();
    f_check('a second text: over the first in the net\'s middle, the chosen one; two to take hold of', o_text__page.a_o_text__front.length === 2 && o_text__page.a_o_text__front[1].s_text === 'second' && o_text__page.s_hit__selected === '1' && o_text__page.n_hit === 2
        && o_text__page.s_hint === '2 texts; the chosen one:' && o_text__page.s_field === 'second|124|50|6|0|#000000', o_text__page);
    await o_page.f_drag(await f_a_n__px__net([124, 50]), await f_a_n__px__net([180, 30]));
    await o_page.f_click(await f_a_n__px__net([20, 90]));
    o_text__page = await f_o_text__page();
    f_check('the second dragged away, then a click beside both: none chosen, no fields, both still there', o_text__page.s_hit__selected === '' && !o_text__page.b_field && !o_text__page.b_remove && o_text__page.s_hint === '2 texts. Click one on the sheet to change it.'
        && f_b_near([o_text__page.a_o_text__front[1].n_mm__x, o_text__page.a_o_text__front[1].n_mm__y], [180, 30], 0.4) && o_text__page.a_o_text__front[0].n_mm__x === 124, o_text__page);
    // the words field has the keyboard while another text is clicked: it shows that one's words
    await o_page.f_click(await f_a_n__px__net([180, 30]));
    await o_page.f_click_on('[name=text__s_text]');
    await o_page.f_click(await f_a_n__px__net([124, 50]));
    o_text__page = await f_o_text__page();
    f_check('a click on the first while the second\'s words are being typed: the first is chosen and its words stand in the field', o_text__page.s_hit__selected === '0' && o_text__page.s_field === 'Tom & <Ida>|124|50|12|-90|#ff00ff' && o_text__page.a_o_text__front[1].s_text === 'second', o_text__page);
    await o_page.f_click(await f_a_n__px__net([180, 30]));
    await o_page.f_fill('text__s_text', '');
    o_text__page = await f_o_text__page();
    f_check('the second\'s words deleted: said, and a square on the sheet stands for it, 7 mm with what is around it', o_text__page.s_hint === '2 texts; the chosen one has no words: a square on the sheet stands for it:'
        && f_b_near(await o_page.f_v(`(function(){ let el = document.querySelector('.sheet.shown .screen rect.hit.selected'); return [Number(el.getAttribute('width')), Number(el.getAttribute('height'))]; })()`), [7, 7], 1e-9), o_text__page.s_hint);
    await o_page.f_click_on('#el_text_remove');
    o_text__page = await f_o_text__page();
    f_check('Remove it: the first is left, none chosen', o_text__page.a_o_text__front.length === 1 && o_text__page.a_o_text__front[0].s_text === 'Tom & <Ida>' && !o_text__page.b_field && o_text__page.n_hit === 1, o_text__page);
    for(let s_step of ['picture', 'pattern']){
        await f_step(s_step);
        let s_text = JSON.stringify((await f_o_text__page()).a_o_text__front);
        await o_page.f_drag(await f_a_n__px__net([124, 50]), await f_a_n__px__net([150, 60]));
        f_check(`step ${s_step}: a drag on the text moves nothing, and nothing of it is to take hold of`, JSON.stringify((await f_o_text__page()).a_o_text__front) === s_text && (await f_o_text__page()).n_hit === 0);
    }

    // the print of a sheet with words and no picture: the words, without the cut lines
    await f_step('output');
    await o_page.f_click_on('[name=b_print_guide]');
    let f_b_pink = function(n_r, n_g, n_b){ return n_r > 200 && n_g < 60 && n_b > 200; };
    let f_b_dark = function(n_r, n_g, n_b){ return n_r < 60 && n_g < 60 && n_b < 60; };
    let f_b_fold = function(n_r, n_g, n_b){ return (n_r < 60 && n_g < 60 && n_b > 200) || (n_r > 200 && n_g < 60 && n_b < 60); };
    a_o_print = await o_page.f_a_o_print();
    let a_n__magenta = f_a_n__box(a_o_print[0], f_b_pink);
    let a_n__glue = f_a_n__box(a_o_print[0], f_b_dark);
    // the text: its middle at 134 / 150 of the sheet, upwards: about 9 mm wide, and long. The net's words: from the first tab's at 36.7 / 106.7 to the end tabs' at 254 / 120 and 254 / 160
    f_check('the print, The pictures, of a net with words and no picture: one page, the text in magenta around 134 / 150 mm reading upwards, the 8 black words from the first tab to the end tabs, and no fold, no outline', a_o_print.length === 1
        && a_n__magenta && f_b_near([(a_n__magenta[0] + a_n__magenta[2]) / 2, (a_n__magenta[1] + a_n__magenta[3]) / 2], [134, 150], 2) && a_n__magenta[3] - a_n__magenta[1] > 3 * (a_n__magenta[2] - a_n__magenta[0]) && f_b_near(a_n__magenta[2] - a_n__magenta[0], 9, 3)
        && a_n__glue && f_b_near(a_n__glue, [33, 105, 256, 164], 2.5) && !f_a_n__box(a_o_print[0], f_b_fold), [f_a_n__round(a_n__magenta ?? []), f_a_n__round(a_n__glue ?? []), f_a_n__box(a_o_print[0], f_b_fold)]);
    console.log(`     the text: ${f_a_n__round(a_n__magenta ?? [])}, the net's words: ${f_a_n__round(a_n__glue ?? [])}`);
    let a_n__pdf__text = await o_page.f_a_n__download('[data-page=front][data-type=pdf]', 'flextangle_40mm_veryos.pdf');
    let a_o_print__text = a_n__pdf__text ? await o_page.f_a_o_print__pdf(`${o_page.s_path__work}/flextangle_40mm_veryos.pdf`) : [];
    f_check('PDF of that page: the text and the words where the print has them, within 0.2 mm, and no fold', a_o_print__text.length === 1 && f_b_near(f_a_n__box(a_o_print__text[0], f_b_pink), a_n__magenta, 0.2) && f_b_near(f_a_n__box(a_o_print__text[0], f_b_dark), a_n__glue, 0.2)
        && !f_a_n__box(a_o_print__text[0], f_b_fold), a_o_print__text.length && [f_a_n__round(f_a_n__box(a_o_print__text[0], f_b_pink) ?? []), f_a_n__round(f_a_n__box(a_o_print__text[0], f_b_dark) ?? [])]);
    await o_page.f_click_on('.pick label:has([value=both])');
    a_o_print = await o_page.f_a_o_print();
    f_check('the print, with cut lines: the text where it was, and the folds', f_b_near(f_a_n__box(a_o_print[0], f_b_pink), a_n__magenta, 0.1) && Boolean(f_a_n__box(a_o_print[0], f_b_fold)), f_a_n__round(f_a_n__box(a_o_print[0], f_b_pink) ?? []));
    await o_page.f_click_on('.pick label:has([value=cut])');
    a_o_print = await o_page.f_a_o_print();
    f_check('the print, cut lines only: the folds and the outline, no text and no word on a tab', !f_a_n__box(a_o_print[0], f_b_pink) && Boolean(f_a_n__box(a_o_print[0], f_b_fold)) && f_b_near(f_a_n__box(a_o_print[0], f_b_dark), [9.775, 99.775, 258.225, 200.225], 0.12), f_a_n__round(f_a_n__box(a_o_print[0], f_b_dark) ?? []));
    await o_page.f_click_on('.pick label:has([value=picture])');
    await o_page.f_click_on('[name=b_print_guide]');

    // pictures on the net
    await f_step('picture');
    await o_page.f_choose('#el_picture_file', [s_path__green]);
    await f_until(`Boolean(document.querySelector('#el_sheet__front image'))`);
    o_flex = await f_o_flex();
    f_check('a picture loaded: over the net and its bleed, nothing said to be wrong, no sheet named', o_flex.o_setting.a_o_picture__front.length === 1 && f_b_near([o_flex.o_setting.a_o_picture__front[0].n_mm__x, o_flex.o_setting.a_o_picture__front[0].n_mm__y, o_flex.o_setting.a_o_picture__front[0].n_mm__size_x], [124, 50, 252], 1e-6)
        && o_flex.s_status === '' && o_flex.s_title === 'Pictures', [o_flex.o_setting.a_o_picture__front, o_flex.s_status, o_flex.s_title]);
    await o_page.f_choose('#el_picture_file', [s_path__front, s_path__back, s_path__green]);
    await f_until(`document.querySelectorAll('#el_sheet__front defs image').length === 4`);
    let a_o_picture__flex = (await f_o_flex()).o_setting.a_o_picture__front;
    f_check('three more at once: spread over the net, each in its third, as large as fits', a_o_picture__flex.length === 4 && a_o_picture__flex.slice(1).every(function(o_picture, n_idx){
        let [n_x, n_y] = f_a_n__size(o_picture);
        return f_b_near([o_picture.n_mm__x, o_picture.n_mm__y], [(n_idx + 0.5) * 248 / 3, 50], 0.01) && n_x <= 248 / 3 + 0.01 && n_y <= 100.01 && (f_b_near(n_x, 248 / 3, 0.01) || f_b_near(n_y, 100, 0.01));
    }), a_o_picture__flex.map(function(o_picture){ return [o_picture.n_mm__x, o_picture.n_mm__y, ...f_a_n__size(o_picture)]; }));
    // a match: the places snap to the net's corners
    await o_page.f_click(await f_a_n__px__net([124, 5]));
    await o_page.f_click_on('#el_match');
    for(let a_n of [[60, 10], [190, 10], [190, 90], [60, 90]]){ await o_page.f_click(await f_a_n__px__net(a_n)); }
    await o_page.f_move(await f_a_n__px__net([81.2, 40.9]));
    await o_page.f_settle();
    let a_n__ring = await o_page.f_v(`(function(){ let el = document.querySelector('.sheet.shown circle.match.next'); return el ? [Number(el.getAttribute('cx')), Number(el.getAttribute('cy'))] : null; })()`);
    f_check('a match on the net: four points taken, the bar names no sheet, a place snaps to the corner of four triangles at 80 / 40', f_b_near(a_n__ring ?? [0, 0], [80, 40], 1e-9)
        && await o_page.f_v(`document.getElementById('el_match_step').textContent`) === 'Place 1 of 4: click where point 1 belongs on the cut pattern.', [a_n__ring, await o_page.f_v(`document.getElementById('el_match_step').textContent`)]);
    await o_page.f_key('Escape');
    f_check('Esc leaves the match, the pictures as they were', JSON.stringify((await f_o_flex()).o_setting.a_o_picture__front) === JSON.stringify(a_o_picture__flex) && await o_page.f_v(`document.getElementById('el_match_bar').hidden`));
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview_flextangle.png`); }

    // print and files of one sheet
    await f_step('output');
    o_flex = await f_o_flex();
    f_check('step Print and cut: Print, a PDF, a PNG and an SVG, the one file\'s place', o_flex.s_print === 'Print' && o_flex.s_button === 'PDF,PNG,SVG' && o_flex.s_file === 'In the cutter\'s software the file: 297 × 210 mm, the sheet of paper itself, corner on corner.', [o_flex.s_print, o_flex.s_button, o_flex.s_file]);
    await o_page.f_click_on('.pick label:has([value=cut])');
    await o_page.f_click_on('[name=b_print_guide]');
    let f_b_black = function(n_r, n_g, n_b){ return n_r < 60 && n_g < 60 && n_b < 60; };
    a_o_print = await o_page.f_a_o_print();
    let a_n__black = f_a_n__box(a_o_print[0], f_b_black);
    f_check('the print, cut lines only: one page of the sheet\'s size, the outline 0.45 wide from 9.8 to 258.2 and 99.8 to 200.2 mm', a_o_print.length === 1 && f_b_near([a_o_print[0].n_px__x, a_o_print[0].n_px__y], [297 / 25.4 * 300, 210 / 25.4 * 300], 2)
        && f_b_near(a_n__black, [9.775, 99.775, 258.225, 200.225], 0.12) && !f_a_n__box(a_o_print[0], f_b_green), [a_o_print.length, f_a_n__round(a_n__black ?? [])]);
    console.log(`     the net's outline: ${f_a_n__round(a_n__black ?? [])}`);
    let a_n__pdf = await o_page.f_a_n__download('[data-page=front][data-type=pdf]', 'flextangle_40mm_veryos.pdf');
    let a_o_print__pdf = a_n__pdf ? await o_page.f_a_o_print__pdf(`${o_page.s_path__work}/flextangle_40mm_veryos.pdf`) : [];
    f_check('PDF, flextangle_40mm_veryos.pdf: one page, the outline where the print has it, within 0.1 mm', a_o_print__pdf.length === 1 && f_b_near(f_a_n__box(a_o_print__pdf[0], f_b_black), a_n__black, 0.1), a_o_print__pdf.length && f_a_n__round(f_a_n__box(a_o_print__pdf[0], f_b_black) ?? []));
    await o_page.f_click_on('.pick label:has([value=picture])');
    // the folds' blue: no picture of the four has it
    let f_b_blue = function(n_r, n_g, n_b){ return n_r < 50 && n_g < 50 && n_b > 200; };
    let b_blue__cut = Boolean(f_a_n__box(a_o_print[0], f_b_blue));
    a_o_print = await o_page.f_a_o_print();
    f_check('the print, the pictures: the first picture\'s green reaches 2 mm around the net\'s box, 8 to 260 and 98 to 202 mm, and no fold is on the page', f_b_near(f_a_n__box(a_o_print[0], f_b_green), [8, 98, 260, 202], 0.1) && b_blue__cut && !f_a_n__box(a_o_print[0], f_b_blue), [f_a_n__round(f_a_n__box(a_o_print[0], f_b_green) ?? []), b_blue__cut]);
    let a_n__svg = await o_page.f_a_n__download('#el_download__front', 'flextangle_40mm_veryos.svg');
    let s_svg__flex = a_n__svg ? new TextDecoder().decode(a_n__svg) : '';
    f_check('SVG, flextangle_40mm_veryos.svg: the file the module makes of the page\'s settings, the sheet\'s size', s_svg__flex === f_s_svg((await f_o_flex()).o_setting, 'front') && s_svg__flex.includes('width="297mm" height="210mm"') && s_svg__flex.includes('<title>VeryOS flextangle</title>'), s_svg__flex.slice(0, 200));

    // saved, and opened again from among projects of both kinds
    await f_show_projects();
    await o_page.f_click_on('#el_project_name');
    await o_page.f_type('Flex');
    await f_press('Save');
    await f_until_state('All changes saved');
    o_project = await f_o_project();
    let o_kept__flex = await f_o_kept('Flex');
    f_check('saved: its folder holds the kind, the settings and the four pictures\' files; the list names its kind', o_kept__flex.o_setting.s_kind === 'flextangle' && JSON.stringify(o_kept__flex.o_setting) === JSON.stringify((await f_o_flex()).o_setting) && await f_b_folder('Flex', 4)
        && o_project.a_s_row.includes('Flex | Flextangle · base 40 mm · 248 × 100 mm · pictures: 4 | open'), o_project.a_s_row);
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview_project.png`); }
    await f_press_new('Advent calendar');
    await f_until(`document.getElementById('el_kind').textContent === 'Advent calendar'`);
    o_state = await f_o_state();
    f_check('New, Advent calendar, from a flextangle: a calendar\'s page again, both sheets to choose and to save, its settings of the first start, no picture', JSON.stringify(o_state.o_setting) === JSON.stringify(o_setting__default) && o_state.s_own === 'One window'
        && await o_page.f_v(`[...document.querySelectorAll('#el_step button, [data-page], [data-download]')].map(function(el){ return el.textContent; }).join()`) === '1Paper,2Windows,3Picture,4Text,5Cuts,6Print and cut,Front PDF,Back PDF,Front PNG,Back PNG,Front SVG,Back SVG'
        && await o_page.f_v(`[...document.querySelectorAll('.sheet_choice')].every(function(el){ return !el.hidden; }) && !document.getElementById('el_sheet__back').hidden && !document.getElementById('el_net')`) && await f_n_file() === 0, o_state.o_setting);
    await o_page.f_click_on('[name=s_sheet__shown][value=back] + span');
    f_check('its back sheet is shown again, with its lines', (await f_o_state()).s_sheet === 'back' && await o_page.f_v(`[...document.querySelectorAll('.sheet.shown .cut path')].map(function(el){ return el.id; }).join()`) === 'back_sheet,back_outline');
    await f_show_projects();
    await f_press('open', 'Flex');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle' && document.querySelectorAll('#el_sheet__front defs image').length === 4 && document.getElementById('el_project_title').textContent === 'Flex'`);
    o_flex = await f_o_flex();
    f_check('the flextangle opened from a calendar\'s back sheet: its page, its one sheet, its settings and pictures as saved, no changes', o_flex.s_sheet === 'front' && o_flex.n_choice === 0 && JSON.stringify(o_flex.o_setting) === JSON.stringify(o_kept__flex.o_setting)
        && o_flex.s_step === '1Paper,2Shape,3Picture,4Text,5Cuts,6Print and cut' && !(await f_o_project()).b_dirty && (await f_o_project()).s_title === 'Flex', [o_flex.s_sheet, o_flex.s_step, await f_o_project()]);
    await o_page.f_open('#project');
    o_flex = await f_o_flex();
    f_check('a reload keeps the flextangle and its project', o_flex.s_kind === 'Flextangle' && JSON.stringify(o_flex.o_setting) === JSON.stringify(o_kept__flex.o_setting) && (await f_o_project()).s_title === 'Flex' && await o_page.f_v(`document.querySelectorAll('#el_sheet__front defs image').length`) === 4, o_flex.s_kind);

    // ---- the home page with a project on screen, and saved ones
    let f_b_project = async function(){
        let o = await f_o_home();
        return o.s_view === 'project' && o.s_hash === '#project' && o.b_app && !o.b_home;
    };
    let f_b_flex__saved = async function(){
        return (await f_o_flex()).s_kind === 'Flextangle' && JSON.stringify((await f_o_flex()).o_setting) === JSON.stringify(o_kept__flex.o_setting) && !(await f_o_project()).b_dirty && (await f_o_project()).s_title === 'Flex';
    };
    await f_show_projects();
    let a_s_row = (await f_o_project()).a_s_row;
    await o_page.f_click(await f_a_n__px__net([120, 50]));
    await o_page.f_v(`(function(){ window.b_same_page = true; window.el_same = document.querySelector('#el_sheet__front defs image'); })()`);
    await o_page.f_click_on('#el_home_open');
    o_home = await f_o_home();
    f_check('Home, in the bar: the home page at the bare address, the project out of sight', o_home.s_view === 'home' && o_home.s_hash === '' && o_home.b_home && !o_home.b_app && o_home.s_bar === 'el_logo,el_home_title', o_home);
    f_check('on screen: the open project by its name, with its kind, size and pictures, drawn as its net lies', o_home.b_screen && String(o_home.a_o_now.map(f_s_card)) === 'Flex | Flextangle · base 40 mm · 248 × 100 mm · pictures: 4'
        && f_b_near(o_home.a_o_now[0].a_n_ratio, f_a_n_ratio__box(248, 100), 0.01) && !o_home.s_question, o_home.a_o_now);
    f_check('the saved projects as the panel lists them, of both kinds', a_s_row.length > 1 && String(o_home.a_o_project.map(f_s_card)) === String(a_s_row.map(function(s){ return s.replace(' | open', ''); })) && o_home.s_note === ''
        && o_home.a_o_project.some(function(o_card){ return o_card.s_about.startsWith('Advent calendar') && f_b_near(o_card.a_n_ratio[0], 10 / 297, 0.01); }) && o_home.a_s_id__twice.length === 0, [o_home.a_o_project, a_s_row, o_home.a_s_id__twice]);
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview_home.png`); }
    await o_page.f_v(`history.back()`);
    await f_until(`document.body.dataset.view === 'project'`);
    f_check('the browser\'s back: the project as it was, the page not loaded anew', await f_b_project() && await f_b_flex__saved() && await o_page.f_v(`window.b_same_page === true && window.el_same === document.querySelector('#el_sheet__front defs image')`));
    await o_page.f_v(`history.forward()`);
    await f_until(`document.body.dataset.view === 'home'`);
    f_check('its forward: the home page again', (await f_o_home()).b_home && (await f_o_home()).s_hash === '');
    await f_press_home('el_home_now', 'Flex');
    f_check('a press on what is on screen: the project, nothing opened anew', await f_b_project() && await f_b_flex__saved() && await o_page.f_v(`window.el_same === document.querySelector('#el_sheet__front defs image')`));
    await o_page.f_click_on('#el_home_open');
    await f_press_home('el_home_project', 'Flex');
    await o_page.f_wait(200);
    await o_page.f_settle();
    f_check('a press on the open project among the saved ones, without changes: the same', await f_b_project() && await f_b_flex__saved() && await o_page.f_v(`window.el_same === document.querySelector('#el_sheet__front defs image')`));

    // over unsaved changes the home page asks before it replaces what is on screen
    await f_step('pattern');
    await o_page.f_fill('n_mm__base', 30);
    await o_page.f_click_on('#el_home_open');
    o_home = await f_o_home();
    f_check('with a change: what is on screen is said to have unsaved changes, and drawn as it is now', String(o_home.a_o_now.map(f_s_card)) === 'Flex | Flextangle · base 30 mm · 188 × 75 mm · pictures: 4 · unsaved changes' && f_b_near(o_home.a_o_now[0].a_n_ratio, f_a_n_ratio__box(188, 75), 0.01), o_home.a_o_now);
    await f_press_home('el_home_kind', 'Advent calendar');
    o_home = await f_o_home();
    f_check('a new project over it: asked on the home page, under what is on screen, nothing replaced', o_home.s_view === 'home' && o_home.s_question === '“Flex” has unsaved changes.' && o_home.s_answer === 'Save first,Discard,Cancel' && (await f_o_flex()).o_setting.s_kind === 'flextangle', o_home);
    await f_press_home('el_home_ask', 'Cancel');
    o_home = await f_o_home();
    f_check('Cancel: no question, the home page, the flextangle still on screen', o_home.s_view === 'home' && !o_home.s_question && (await f_o_flex()).o_setting.n_mm__base === 30, o_home.s_question);
    await f_press_home('el_home_project', 'Flex');
    f_check('the open project pressed over its changes asks too', (await f_o_home()).s_question === '“Flex” has unsaved changes.' && (await f_o_home()).s_view === 'home', (await f_o_home()).s_question);
    await f_press_home('el_home_ask', 'Cancel');
    await f_press_home('el_home_kind', 'Advent calendar');
    await f_press_home('el_home_ask', 'Discard');
    await f_until(`document.getElementById('el_kind').textContent === 'Advent calendar' && document.getElementById('el_project_title').textContent === 'new'`);
    o_state = await f_o_state();
    f_check('Discard: a new calendar on screen, its settings of the first start, step 1; the saved flextangle as it was', await f_b_project() && JSON.stringify(o_state.o_setting) === JSON.stringify(o_setting__default) && o_state.s_step__open === 'paper'
        && (await f_o_project()).s_title === 'new' && (await f_o_kept('Flex')).o_setting.n_mm__base === 40 && !(await f_o_home()).s_question, [o_state.s_step__open, await f_o_project()]);
    await o_page.f_click_on('#el_home_open');
    o_home = await f_o_home();
    f_check('a new project as it started: nothing on screen to go on with', !o_home.b_screen && o_home.a_o_now.length === 0, o_home.a_o_now);
    await f_press_home('el_home_project', 'Flex');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle' && document.querySelectorAll('#el_sheet__front defs image').length === 4 && document.getElementById('el_project_title').textContent === 'Flex'`);
    f_check('a saved project pressed: opened without a question, as it was saved', await f_b_project() && await f_b_flex__saved(), await f_o_project());

    // a project that has no name yet
    await o_page.f_click_on('#el_home_open');
    await f_press_home('el_home_kind', 'Advent calendar');
    await f_until(`document.getElementById('el_kind').textContent === 'Advent calendar' && document.getElementById('el_project_title').textContent === 'new'`);
    await f_step('pattern');
    await o_page.f_fill('n_window', 12);
    await o_page.f_click_on('#el_home_open');
    o_home = await f_o_home();
    f_check('a changed project without a name: on screen as Not saved yet', String(o_home.a_o_now.map(f_s_card)) === 'Not saved yet | Advent calendar · 12 windows · 277 × 190 mm', o_home.a_o_now);
    await f_press_home('el_home_kind', 'Flextangle');
    f_check('a new project over it asks', (await f_o_home()).s_question === 'This project is not saved yet.', (await f_o_home()).s_question);
    await f_press_home('el_home_ask', 'Save first');
    await o_page.f_settle();
    o_project = await f_o_project();
    f_check('Save first without a name: the project on screen, its panel open and asking for a name, the question still there', await f_b_project() && o_project.b_shown && o_project.s_state === 'Give this project a name first.' && o_project.s_question === 'This project is not saved yet.'
        && await o_page.f_v(`document.activeElement.id`) === 'el_project_name' && (await f_o_state()).o_setting.n_window === 12, o_project);
    await o_page.f_type('From home');
    await f_press('Save first');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle' && document.getElementById('el_project_title').textContent === 'new'`);
    f_check('named, Save first: saved with its 12 windows, then the new flextangle on screen', (await f_o_kept('From home')).o_setting.n_window === 12 && await f_b_project() && JSON.stringify((await f_o_flex()).o_setting) === JSON.stringify(f_o_setting__default('flextangle')) && (await f_o_project()).s_title === 'new', await f_o_project());
    await o_page.f_click_on('#el_home_open');
    await f_press_home('el_home_project', 'From home');
    await f_until(`document.getElementById('el_project_title').textContent === 'From home'`);
    await f_step('pattern');
    await o_page.f_fill('n_window', 10);
    await o_page.f_click_on('#el_home_open');
    await f_press_home('el_home_kind', 'Flextangle');
    await f_press_home('el_home_ask', 'Save first');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle' && document.getElementById('el_project_title').textContent === 'new'`);
    f_check('Save first of a project that has a name, from the home page: saved with the change, then the new project', (await f_o_kept('From home')).o_setting.n_window === 10 && await f_b_project() && (await f_o_project()).s_title === 'new' && !(await f_o_home()).s_question, await f_o_project());

    // a match and the home page
    await o_page.f_click_on('#el_home_open');
    await f_press_home('el_home_project', 'Flex');
    await f_until(`document.getElementById('el_kind').textContent === 'Flextangle' && document.querySelectorAll('#el_sheet__front defs image').length === 4 && document.getElementById('el_project_title').textContent === 'Flex'`);
    await f_step('picture');
    await o_page.f_click(await f_a_n__px__net([120, 50]));
    await o_page.f_click_on('#el_match');
    f_check('while a picture is matched, Home is locked', await o_page.f_v(`document.getElementById('el_home_open').disabled && !document.getElementById('el_match_bar').hidden`));
    await o_page.f_v(`history.back()`);
    await f_until(`document.body.dataset.view === 'home'`);
    await f_press_home('el_home_now', 'Flex');
    f_check('the browser\'s back all the same: the home page, and the match is left, the pictures as they were', await f_b_project() && await o_page.f_v(`document.getElementById('el_match_bar').hidden`) && await f_b_flex__saved(), await f_o_project());

    // the bare address loaded anew, the print from there, a narrow window
    await o_page.f_open();
    await f_until(`document.querySelectorAll('#el_home_project .card').length > 0`);
    o_home = await f_o_home();
    f_check('the bare address loaded anew with a project on screen: the home page, the project there to go on with, the saved ones', o_home.s_view === 'home' && o_home.b_home && !o_home.b_app && String(o_home.a_o_now.map(f_s_card)) === 'Flex | Flextangle · base 40 mm · 248 × 100 mm · pictures: 4'
        && o_home.a_o_project.some(function(o_card){ return o_card.s_name === 'From home' && o_card.s_about === 'Advent calendar · 10 windows · 277 × 190 mm'; }), o_home);
    a_o_print = await o_page.f_a_o_print();
    f_check('a print from the home page is the sheet: one page, the first picture where the project has it', a_o_print.length === 1 && f_b_near(f_a_n__box(a_o_print[0], f_b_green) ?? [0, 0, 0, 0], [8, 98, 260, 202], 0.1), a_o_print.length);
    await o_page.f_size(400, 800);
    o_home = await f_o_home();
    f_check('400 wide: the cards one under the other, nothing wider than the window', o_home.a_n__window[1] <= 400 && o_home.a_n__window[2] <= o_home.a_n__window[3] && o_home.a_o_project.every(function(o_card){ return o_card.a_n__card[0] === o_home.a_o_kind[0].a_n__card[0]; })
        && o_home.a_o_kind[1].a_n__card[1] > o_home.a_o_kind[0].a_n__card[1], o_home.a_n__window);
    await o_page.f_size(1500, 950);

    // ---- the third kind: an origami letter, from the home page
    let f_o_letter__page = async function(){
        return { ...await f_o_flex(), s_size: await o_page.f_v(`document.getElementById('el_letter_size')?.textContent ?? null`), s_letter: await o_page.f_v(`document.getElementById('el_letter')?.textContent ?? null`),
            s_d__fold: await o_page.f_v(`document.querySelector('.sheet.shown #front_fold')?.getAttribute('d') ?? ''`) };
    };
    await f_press_home('el_home_kind', 'Origami letter');
    await f_until(`document.getElementById('el_kind').textContent === 'Origami letter'`);
    let o_letter = await f_o_letter__page();
    f_check('Origami letter from the home page, over a saved flextangle without changes: no question, named in the bar, step 2 is Square, the first step open, one sheet, its settings of the first start', o_letter.s_kind === 'Origami letter' && o_letter.s_step === '1Paper,2Square,3Picture,4Text,5Cuts,6Print and cut' && o_letter.s_step__open === 'paper'
        && o_letter.s_sheet === 'front' && o_letter.n_choice === 0 && JSON.stringify(o_letter.o_setting) === JSON.stringify(f_o_setting__default('origami_letter')), o_letter);
    a_s_name__missing = await o_page.f_v(`${JSON.stringify(Object.keys(f_o_setting__default('origami_letter')))}.filter(function(s_name){ return !document.getElementById('el_panel').elements[s_name]; })`);
    f_check('every setting of it has a field but the kind, the pictures and the texts; nothing of the flextangle is left in the page, its words neither', String(a_s_name__missing) === 's_kind,a_o_picture__front,a_o_picture__back,a_o_text__front,a_o_text__back'
        && await o_page.f_v(`!document.getElementById('el_net_size') && !document.getElementById('el_panel').elements.n_mm__base && !document.getElementById('el_panel').elements.b_glue && !document.querySelector('.sheet .text text') && document.querySelector('[data-slot=text]').innerHTML === ''`), a_s_name__missing);
    f_check('step Paper: the square\'s size, and what its place leaves', o_letter.s_size === 'Size 190 × 190 mm, the square\'s side: step 2, Square.' && o_letter.s_place === 'That leaves 97 mm to the sheet\'s right edge and 10 mm to its top.' && o_letter.s_status === '', [o_letter.s_size, o_letter.s_place, o_letter.s_status]);
    f_check('the sheet shows the square: the paper\'s corners, folds, no logo, the outline last, 190 × 190 mm, 10 from the sheet\'s left and bottom', o_letter.s_id === 'front_sheet,front_fold,front_outline'
        && f_b_near(f_a_n__outline(o_letter), [10, 10, 190, 190], 0.5), [o_letter.s_id, f_a_n__round(f_a_n__outline(o_letter))]);
    f_check('Line colours: 5 kinds of line', await o_page.f_v(`document.querySelectorAll('#el_legend li').length`) === 5);
    for(let s_step of ['pattern', 'picture', 'text', 'cut', 'output', 'paper']){
        await f_step(s_step);
        o_letter = await f_o_letter__page();
        f_check(`origami letter, step ${s_step}: its settings alone, nothing to scroll sideways`, o_letter.s_step__open === s_step && o_letter.a_n__panel_scroll[0] <= o_letter.a_n__panel_scroll[1] && o_letter.a_n__window[2] <= o_letter.a_n__window[0] && o_letter.a_n__window[3] <= o_letter.a_n__window[1], o_letter.a_n__window);
    }
    await f_step('pattern');
    o_letter = await f_o_letter__page();
    f_check('step Square: the folded letter a third of the side; no cross in the middle square; the folds\' 240 dashes of 0.5 mm, 5 apart, are the module\'s', o_letter.s_letter === 'Folded, the letter is 63.33 × 63.33 mm, as large as the middle square.'
        && await o_page.f_v(`document.getElementById('el_panel').elements.b_middle_cross.checked === false`)
        && o_letter.s_d__fold === f_s_svg({ ...o_letter.o_setting, b_sheet_dot: false }, 'front').match(/id="front_fold"[^>]* d="([^"]*)"/)[1] && o_letter.s_d__fold.split('M').length - 1 === 240, [o_letter.s_letter, o_letter.s_d__fold.slice(0, 60)]);
    if(Deno.args[0]){ await o_page.f_screenshot(`${Deno.args[0]}/preview_origami_letter.png`); }
    await o_page.f_click_on('[name=b_middle_cross]');
    o_letter = await f_o_letter__page();
    f_check('Cross in the middle square switched on: 268 dashes, the module\'s', o_letter.o_setting.b_middle_cross === true && o_letter.s_d__fold.split('M').length - 1 === 268
        && o_letter.s_d__fold === f_s_svg({ ...o_letter.o_setting, b_sheet_dot: false }, 'front').match(/id="front_fold"[^>]* d="([^"]*)"/)[1], [o_letter.o_setting.b_middle_cross, o_letter.s_d__fold.split('M').length - 1]);
    await o_page.f_click_on('[name=b_middle_cross]');
    f_check('the cross switched off again', (await f_o_letter__page()).s_d__fold.split('M').length - 1 === 240 && (await f_o_letter__page()).o_setting.b_middle_cross === false);
    // each logo's box in the top left corner square, in the square's mm: its longer side 12, 4 from the top edge and from the diagonal
    for(let [s_logo, n_x, n_y] of [['veryos', 12, 8.54], ['tracetrove', 7.56, 12], ['polyprints', 9.45, 12]]){
        await o_page.f_fill('s_logo', s_logo);
        o_letter = await f_o_letter__page();
        let a_n__logo = await o_page.f_v(`(function(){ let o = document.querySelector('.sheet.shown #front_logo').getBoundingClientRect(); let o_square = document.querySelector('.sheet.shown #front_outline').getBoundingClientRect(); return [o.left - o_square.left, o.top - o_square.top, o.right - o_square.left, o.bottom - o_square.top]; })()`);
        let n_px__per_mm = (o_letter.a_n__sheet[2] - o_letter.a_n__sheet[0]) / 297;
        let n_left = 4 * (1 + Math.SQRT2) + n_y;
        f_check(`Logo in a corner, ${s_logo}: dotted in the top left corner square, ${n_x} × ${n_y} mm, as the module has it`, o_letter.o_setting.s_logo === s_logo && o_letter.s_id === 'front_sheet,front_fold,front_logo,front_outline' && o_letter.s_fold === ''
            && f_b_near(a_n__logo.map(function(n){ return n / n_px__per_mm; }), [n_left, 4, n_left + n_x, 4 + n_y], 0.3)
            && await o_page.f_v(`document.querySelector('.sheet.shown #front_logo').getAttribute('d')`) === f_s_svg({ ...o_letter.o_setting, b_sheet_dot: false }, 'front').match(/id="front_logo"[^>]* d="([^"]*)"/)[1], [o_letter.s_id, a_n__logo.map(function(n){ return +(n / n_px__per_mm).toFixed(2); })]);
    }
    await o_page.f_fill('s_logo', 'veryos');
    await o_page.f_fill('n_mm__square', 90);
    o_letter = await f_o_letter__page();
    f_check('side 90: the square 90 × 90 on the sheet; the corner square too small for the logo, said, and it is left out', f_b_near(f_a_n__outline(o_letter), [10, 10, 90, 90], 0.5) && o_letter.s_letter === 'Folded, the letter is 30 × 30 mm, as large as the middle square.'
        && o_letter.s_fold === 'The corner square is too small for the logo: left out.' && o_letter.s_id === 'front_sheet,front_fold,front_outline', [f_a_n__round(f_a_n__outline(o_letter)), o_letter.s_fold, o_letter.s_id]);
    await o_page.f_fill('n_mm__square', 190);
    await o_page.f_fill('s_logo', 'none');
    await f_step('cut');
    await o_page.f_fill('n_mm__dash', 1);
    await o_page.f_fill('n_mm__gap', 4);
    o_letter = await f_o_letter__page();
    f_check('step Cuts, dash 1, gap 4: the sheet\'s folds are the module\'s', o_letter.s_d__fold === f_s_svg({ ...o_letter.o_setting, b_sheet_dot: false }, 'front').match(/id="front_fold"[^>]* d="([^"]*)"/)[1] && o_letter.o_setting.n_mm__dash === 1 && o_letter.o_setting.n_mm__gap === 4 && o_letter.s_fold === '', o_letter.s_d__fold.slice(0, 60));
    await o_page.f_fill('n_mm__dash', 0.5);
    await o_page.f_fill('n_mm__gap', 5);
    await f_step('output');
    o_letter = await f_o_letter__page();
    let a_n__svg__letter = await o_page.f_a_n__download('#el_download__front', 'origami_letter_190mm_veryos.svg');
    let s_svg__letter = a_n__svg__letter ? new TextDecoder().decode(a_n__svg__letter) : '';
    f_check('step Print and cut: PDF, PNG and SVG; the SVG, origami_letter_190mm_veryos.svg, is the file the module makes of the first start\'s settings, the sheet\'s size', o_letter.s_button === 'PDF,PNG,SVG'
        && s_svg__letter === f_s_svg(f_o_setting__default('origami_letter'), 'front') && s_svg__letter.includes('width="297mm" height="210mm"') && s_svg__letter.includes('<title>VeryOS origami letter</title>'), [o_letter.s_button, s_svg__letter.slice(0, 200)]);

    // what a browser kept before there were kinds of pattern, texts and a choice of logos:
    // a calendar, its lines 0.2 wide, without a text, its logo the VeryOS logo, on
    await o_page.f_v(`(function(){
        let o = ${JSON.stringify({ ...o_setting__default, n_window: 7 })};
        delete o.s_kind;
        delete o.n_mm__line;
        delete o.a_o_text__front;
        delete o.a_o_text__back;
        delete o.s_logo;
        o.b_logo = true;
        localStorage.setItem('paper_advent_calendar', JSON.stringify(o));
        localStorage.setItem('paper_advent_calendar__page', JSON.stringify({ s_step: 'window', s_sheet__shown: 'back', s_name__project: null }));
    })()`);
    await o_page.f_open('#project');
    o_state = await f_o_state();
    f_check('settings kept before there were kinds, texts and a choice of logos: a calendar with what they had, lines 0.2 wide, no text, the logo that was on is the VeryOS logo, on the sheet that was shown; the step that is gone gives way to the first', JSON.stringify(o_state.o_setting) === JSON.stringify({ ...o_setting__default, n_window: 7, s_logo: 'veryos' })
        && await o_page.f_v(`document.getElementById('el_kind').textContent`) === 'Advent calendar' && o_state.s_sheet === 'back' && o_state.s_step__open === 'paper' && await o_page.f_v(`Boolean(document.querySelector('.sheet.shown #back_logo')) && document.getElementById('el_panel').elements.s_logo.value === 'veryos'`), [o_state.o_setting, o_state.s_sheet, o_state.s_step__open]);
    await o_page.f_v(`(function(){
        let o = JSON.parse(localStorage.getItem('paper_advent_calendar'));
        delete o.s_logo;
        o.b_logo = false;
        localStorage.setItem('paper_advent_calendar', JSON.stringify(o));
    })()`);
    await o_page.f_open('#project');
    f_check('kept with the logo switched off: no logo', (await f_o_state()).o_setting.s_logo === 'none' && !('b_logo' in (await f_o_state()).o_setting) && await o_page.f_v(`!document.querySelector('#back_logo')`), (await f_o_state()).o_setting.s_logo);

    // the two saves the server was to refuse stand in Chrome's log as requests that failed
    f_check('nothing went wrong in the page but those two', o_page.a_s_error.length === 2 && o_page.a_s_error.every(function(s){ return /^Failed to load resource: the server responded with a status of (400|409) /.test(s); }), o_page.a_s_error);
} finally {
    await o_page.f_close();
}
console.log(`${n_check - a_s_failed.length} of ${n_check} checks pass`);
if(a_s_failed.length){
    console.log(`failed:\n${a_s_failed.join('\n')}`);
    Deno.exit(1);
}
