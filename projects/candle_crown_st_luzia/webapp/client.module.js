// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The page: measure the head, choose candles, look and printer, see the crown on a dummy
// head or on the printer's plates, download a 3MF or the STLs. Every part comes from the
// server, rendered by the project's OpenSCAD script once per filament; in the 3MF each
// piece is one object with a part per filament, on its plate.

import { el } from './dom.module.js';
import { f_o_viewer } from './viewer.module.js';
import { f_o_mesh__head } from './head.module.js';
import { f_o_mesh__from_stl, f_o_mesh__moved, f_o_blob__3mf, f_o_blob__stl, f_o_blob__zip } from './export.module.js';
import { f_o_layout, f_a_n__plate_corner, f_a_n_u8__layer, f_n_cnt__change, f_n_deg__fit, f_o_box__turned, f_a_a_n__inside } from './plate.module.js';

let a_o_printer = [
    { s_key: 'toolchanger', s_name: '256 × 256 × 256, toolchanger', s_note: 'PLA and TPU in one print: the liner is printed onto the band.', n_w: 256, n_d: 256, b_multi: true },
    { s_key: 'single', s_name: '330 × 320 × 325', s_note: 'One material per print: the TPU liner is printed alone and pressed into the band.', n_w: 330, n_d: 320, b_multi: false }
];
// the script's filaments, in its order
let o_o_material = {
    pla: { s_name: 'PLA', s_role: 'band and screens', s_colour: '#2E7D4F', n_density: 1.24 },
    tpu: { s_name: 'TPU', s_role: 'liner', s_colour: '#4A4A4A', n_density: 1.21 }
};
// the real candles and their flames, in the view only
let s_colour__candle = '#8E1F2F';
let s_colour__flame = '#FFC94A';
let a_o_step = [
    { s_key: 'head', s_title: 'Head', a_s_group: ['Head'] },
    { s_key: 'candles', s_title: 'Candles', a_s_group: ['Candles', 'Holders', 'Wax screen'] },
    { s_key: 'crown', s_title: 'Crown', a_s_group: ['Band', 'Liner'] },
    { s_key: 'print', s_title: 'Print', a_s_group: ['Fits'] }
];
let o_s_label = {
    head_circumference: 'Circumference', head_length: 'Length', head_width: 'Width', ease: 'Ease',
    candle_count: 'Candles', candle_d: 'Diameter', candle_height: 'Height', front: 'In front',
    holder_wall: 'Holder wall', holder_fins: 'Fins', thread_pitch: 'Thread pitch', thread_length: 'Thread length',
    screen_d: 'Screen', screen_wall: 'Screen wall', band_height: 'Band height', band_wall: 'Band wall',
    star_size: 'Star', rays: 'Rays', relief: 'Relief', liner_base: 'Strip', fin_depth: 'Fin depth', fin_pitch: 'Fin pitch',
    fin_width: 'Fin width', liner_gap: 'Liner gap', holder_clearance: 'Holder clearance', holder_grip: 'Grip',
    thread_clearance: 'Thread clearance'
};
// settings the page sets itself, not shown
let o_s_hidden = new Set(['part', 'material', 'liner']);
// layers of the slicer's default height, for counting filament changes
let n_layer = 0.2;
let n_ms__wait = 350;
let s_key__storage = 'o_candle_crown';

let o_state = {
    s_script: '',
    a_o_group: [],
    o_v__default: {},
    o_v__by_name: {},
    s_printer: 'toolchanger',
    b_tpu: true,
    b_nest: true,
    s_step: 'head',
    s_view: 'head',
    b_lit: true,
    n_cnt__generation: 0,
    o_head: null,
    s_key__head: '',
    o_result: null,
    b_framed: false,
    // the open saved crown's name, '' for none, and the crown as it was saved or started,
    // to tell unsaved changes
    s_project: '',
    s_project__saved: '',
    s_name__field: '',
    a_o_project: [],
    b_panel: false,
    // an action that waits for an answer about unsaved changes, a crown to delete
    f_after_ask: null,
    s_delete: '',
    s_panel_message: '',
    b_panel_error: false
};

let f_storage = function(v){
    try{
        if(v === undefined){ return JSON.parse(localStorage.getItem(s_key__storage) ?? 'null'); }
        localStorage.setItem(s_key__storage, JSON.stringify(v));
    } catch(o_error){
        return null;
    }
};

// What is on screen, kept in the browser; a reload shows the same.
let f_save = function(){
    f_storage({
        o_v__by_name: o_state.o_v__by_name, s_printer: o_state.s_printer, b_tpu: o_state.b_tpu, b_nest: o_state.b_nest,
        s_step: o_state.s_step, s_view: o_state.s_view, b_lit: o_state.b_lit,
        s_project: o_state.s_project, s_project__saved: o_state.s_project__saved
    });
    f_render_project_button();
};

let f_a_n__colour = function(s_colour){
    return [1, 3, 5].map(function(n_off){ return parseInt(s_colour.slice(n_off, n_off + 2), 16) / 255; });
};

let f_s_mm = function(n, n_digit = 0){
    return `${n.toFixed(n_digit)} mm`;
};

// The liner the script makes: fused on a printer with both filaments, separate on one
// with one, none without TPU.
let f_s_liner = function(){
    if(!o_state.b_tpu){ return 'none'; }
    return a_o_printer.find(function(o){ return o.s_key === o_state.s_printer; }).b_multi ? 'fused' : 'separate';
};

let f_o_printer = function(){
    return a_o_printer.find(function(o){ return o.s_key === o_state.s_printer; });
};

// The settings that differ from the script's defaults, and the liner.
let f_o_setting__changed = function(){
    let o = Object.fromEntries(Object.entries(o_state.o_v__by_name).filter(function([s_name, v]){
        return !o_s_hidden.has(s_name) && v !== o_state.o_v__default[s_name];
    }));
    o.liner = f_s_liner();
    return o;
};

// The filaments of this crown, in the script's order: TPU only with a liner.
let f_a_s_material = function(){
    return Object.keys(o_o_material).filter(function(s){ return s !== 'tpu' || f_s_liner() !== 'none'; });
};

// ---- page ----

let el_status = el('div', { className: 'status' });
let el_download__3mf = el('button', { textContent: 'Download 3MF', disabled: true, title: 'Every piece on its plate, each part on its filament' });
let el_download__stl = el('button', { className: 'second', textContent: 'STL (zip)', disabled: true, title: 'One STL per part and filament, as each prints' });
let el_reset = el('button', { className: 'quiet', textContent: 'Defaults', title: 'Every setting back to the script\'s default' });
let el_project = el('button', { className: 'quiet project', title: 'Save this crown, open a saved one (Ctrl + S saves)' });
let el_panel = el('div', { className: 'panel' });
let el_nav = el('nav', { className: 'steps' });
let el_step = el('div', { className: 'step' });
let el_next = el('div', { className: 'next' });
let el_canvas = el('canvas', { className: 'view' });
let el_facts = el('div', { className: 'facts' });
let el_legend = el('div', { className: 'legend' });
let el_messages = el('div', { className: 'messages' });
let el_toolbar = el('div', { className: 'toolbar' });
let o_viewer = null;

let f_set_status = function(s, b_error = false){
    el_status.textContent = s;
    el_status.classList.toggle('error', b_error);
};

// A setting as a field: a slider and a number for a range, buttons for up to three
// choices, a list for more, a switch for true or false.
let f_el__setting = function(o_setting){
    let s_name = o_setting.s_name;
    let v = o_state.o_v__by_name[s_name];
    let f_set = function(v_new){
        o_state.o_v__by_name[s_name] = v_new;
        f_save();
        f_schedule();
    };
    let el_input;
    if(o_setting.s_kind === 'number' && o_setting.n_min !== undefined){
        let el_range = el('input', { type: 'range', min: o_setting.n_min, max: o_setting.n_max, step: o_setting.n_step, value: v });
        let el_number = el('input', { type: 'number', min: o_setting.n_min, max: o_setting.n_max, step: o_setting.n_step, value: v });
        el_range.addEventListener('input', function(){ el_number.value = el_range.value; f_set(Number(el_range.value)); });
        el_number.addEventListener('change', function(){
            let n = Math.max(o_setting.n_min, Math.min(o_setting.n_max, Number(el_number.value)));
            if(!Number.isFinite(n)){ n = o_setting.v_default; }
            el_number.value = n;
            el_range.value = n;
            f_set(n);
        });
        let b_count = /count|_fins$/.test(s_name);
        el_input = el('div', { className: 'number' }, [el_range, el_number, el('span', { className: 'unit', textContent: b_count ? '' : 'mm' })]);
    } else if(o_setting.s_kind === 'choice' && o_setting.a_o_option.length <= 3){
        el_input = el('div', { className: 'chips' }, o_setting.a_o_option.map(function(o_option){
            let el_button = el('button', { className: 'chip' + (o_option.v === v ? ' on' : ''), textContent: o_option.s_label });
            el_button.addEventListener('click', function(){
                for(let el_other of el_input.children){ el_other.classList.remove('on'); }
                el_button.classList.add('on');
                f_set(o_option.v);
            });
            return el_button;
        }));
    } else if(o_setting.s_kind === 'choice'){
        el_input = el('select', {}, o_setting.a_o_option.map(function(o_option){ return el('option', { value: String(o_option.v), textContent: o_option.s_label, selected: o_option.v === v }); }));
        el_input.addEventListener('change', function(){
            f_set(o_setting.a_o_option.find(function(o){ return String(o.v) === el_input.value; }).v);
        });
    } else if(o_setting.s_kind === 'bool'){
        let el_check = el('input', { type: 'checkbox', checked: v });
        el_check.addEventListener('change', function(){ f_set(el_check.checked); });
        el_input = el('label', { className: 'switch' }, [el_check, el('span')]);
    } else{
        el_input = el('input', { type: 'text', value: String(v) });
        el_input.addEventListener('change', function(){ f_set(el_input.value); });
    }
    return el('div', { className: 'setting' }, [
        el('label', {}, [el('b', { textContent: o_s_label[s_name] ?? s_name }), el('code', { textContent: s_name })]),
        el_input,
        o_setting.s_help ? el('small', { textContent: o_setting.s_help }) : ''
    ]);
};

let f_el__card = function(s_title, a_el, s_class = ''){
    return el('section', { className: 'card ' + s_class }, [s_title ? el('h3', { textContent: s_title }) : '', ...a_el]);
};

// Top view of a head with the three measurements.
let f_el__measure_guide = function(){
    let s_svg = `<svg viewBox="0 0 260 150" role="img" aria-label="Where to measure the head">
<ellipse cx="120" cy="75" rx="78" ry="62" fill="#efe8df" stroke="#b9ad9f"/>
<path d="M196 66 q14 9 0 18" fill="#efe8df" stroke="#b9ad9f"/>
<ellipse cx="120" cy="75" rx="83" ry="67" fill="none" stroke="#F0B750" stroke-width="3" stroke-dasharray="7 5"/>
<line x1="42" y1="75" x2="198" y2="75" stroke="#2E7D4F" stroke-width="2"/><polygon points="42,75 50,71 50,79" fill="#2E7D4F"/><polygon points="198,75 190,71 190,79" fill="#2E7D4F"/>
<line x1="120" y1="13" x2="120" y2="137" stroke="#3F7CAC" stroke-width="2"/><polygon points="120,13 116,21 124,21" fill="#3F7CAC"/><polygon points="120,137 116,129 124,129" fill="#3F7CAC"/>
<text x="150" y="70" font-size="11" fill="#2E7D4F">length</text><text x="124" y="40" font-size="11" fill="#3F7CAC">width</text>
<text x="206" y="30" font-size="11" fill="#a06d10">tape</text><text x="205" y="102" font-size="10" fill="#777">front</text>
</svg>`;
    let el_figure = el('div', { className: 'guide' });
    el_figure.innerHTML = s_svg;
    return f_el__card('Measure', [
        el_figure,
        el('ol', {}, [
            el('li', { textContent: 'Circumference: a tape round the head above the eyebrows and the ears, where the crown is to sit.' }),
            el('li', { textContent: 'Length: from the forehead to the back of the head, at that height, with a ruler and two books.' }),
            el('li', { textContent: 'Width: from ear to ear just above the ears.' })
        ]),
        el('p', { className: 'hint', textContent: 'Length and width give the band its shape, the circumference its size. The dummy head on the right is made from the same three numbers.' })
    ]);
};

let f_el__printer = function(){
    let el_cards = el('div', { className: 'printers' }, a_o_printer.map(function(o_printer){
        let el_button = el('button', { className: 'printer' + (o_printer.s_key === o_state.s_printer ? ' on' : '') }, [
            el('b', { textContent: o_printer.s_name }), el('small', { textContent: o_printer.s_note })
        ]);
        el_button.addEventListener('click', function(){
            o_state.s_printer = o_printer.s_key;
            f_save();
            f_render_step();
            f_schedule();
        });
        return el_button;
    }));
    let el_tpu = el('input', { type: 'checkbox', checked: o_state.b_tpu });
    el_tpu.addEventListener('change', function(){
        o_state.b_tpu = el_tpu.checked;
        f_save();
        f_render_step();
        f_schedule();
    });
    let a_el = [el_cards, el('label', { className: 'switch wide' }, [el_tpu, el('span'), el('em', { textContent: 'TPU liner with fins inside the band' })])];
    if(f_o_printer().b_multi){
        let el_nest = el('input', { type: 'checkbox', checked: o_state.b_nest });
        el_nest.addEventListener('change', function(){
            o_state.b_nest = el_nest.checked;
            f_save();
            f_lay_out_and_show();
        });
        a_el.push(el('label', { className: 'switch wide' }, [el_nest, el('span'), el('em', { textContent: 'Wax screens inside the band: one plate' })]));
    }
    a_el.push(el('p', { className: 'hint', textContent: f_s_liner() === 'none'
        ? 'Without a liner the band\'s PLA sits on the head: choose ease 0 or a little more.'
        : f_s_liner() === 'fused' ? 'Filaments: 1 PLA for band and screens, 2 TPU for the liner.'
            : 'Each plate holds one filament: print them one after another, then press the liner into the band, fins inwards.' }));
    return f_el__card('Printer', a_el);
};

// The plates' card, filled anew after each layout without touching the fields above it.
let el_plates = el('div');
let f_render_plates = function(){
    let o_result = o_state.o_result;
    if(!o_result?.o_plate){ el_plates.replaceChildren(f_el__card('Plates', [el('p', { className: 'hint', textContent: 'Rendering…' })])); return; }
    let o_plate = o_result.o_plate;
    el_plates.replaceChildren(f_el__card('Plates', [
        el('div', { className: 'plate_list' }, o_plate.a_o_info.map(function(o_info, n_idx){
            return el('div', { className: 'plate' }, [
                el('b', { textContent: `Plate ${n_idx + 1}` }),
                el('span', { textContent: o_info.a_s_piece.join(', ') }),
                el('small', { className: o_info.n_cnt__change ? 'mixed' : '', textContent: o_info.n_cnt__change
                    ? `${o_info.n_cnt__change} ${f_o_printer().b_multi ? 'tool' : 'filament'} changes`
                    : `one filament: ${o_info.a_s_filament.join(', ')}` })
            ]);
        })),
        el('table', { className: 'grams' }, o_result.a_o_filament.map(function(o_filament, n_idx){
            return el('tr', {}, [
                el('td', {}, [el('i', { style: `background:${o_filament.s_colour}` }), `${n_idx + 1} ${o_filament.s_name}`]),
                el('td', { textContent: o_filament.s_role }),
                el('td', { textContent: `${Math.round(o_filament.n_gram)} g` })
            ]);
        })),
        el('p', { className: 'hint', textContent: 'Grams of the solid parts, an upper limit; the slicer\'s infill makes them lighter. The slicer\'s printer must have the bed chosen here, so that the pieces land on their plates.' })
    ]));
};

let f_render_step = function(){
    el_nav.replaceChildren(...a_o_step.map(function(o_step, n_idx){
        let el_button = el('button', { className: 'tab' + (o_step.s_key === o_state.s_step ? ' on' : ''), textContent: `${n_idx + 1} ${o_step.s_title}` });
        el_button.addEventListener('click', function(){
            o_state.s_step = o_step.s_key;
            f_save();
            f_render_step();
        });
        return el_button;
    }));
    let o_step = a_o_step.find(function(o){ return o.s_key === o_state.s_step; });
    let a_el = [];
    if(o_step.s_key === 'head'){ a_el.push(f_el__measure_guide()); }
    if(o_step.s_key === 'candles'){
        a_el.push(f_el__card('Real candles', [el('p', { className: 'hint', textContent:
            'Each holder takes a candle between its fins and carries a wax screen, screwed down onto it until it sits on the collar. '
            + 'PLA softens at about 60 °C: burn the candles only while someone watches, never down to the screens.' })]));
    }
    if(o_step.s_key === 'print'){ a_el.push(f_el__printer()); }
    for(let s_group of o_step.a_s_group){
        if(s_group === 'Liner' && f_s_liner() === 'none'){ continue; }
        let o_group = o_state.a_o_group.find(function(o){ return o.s_title === s_group; });
        if(!o_group){ continue; }
        let a_o_setting = o_group.a_o_setting.filter(function(o){
            return !o_s_hidden.has(o.s_name) && (o.s_name !== 'liner_gap' || f_s_liner() === 'separate');
        });
        a_el.push(f_el__card(s_group === 'Head' ? 'Measurements' : s_group, a_o_setting.map(f_el__setting)));
    }
    if(o_step.s_key === 'print'){
        f_render_plates();
        a_el.push(el_plates);
    }
    el_step.replaceChildren(...a_el);
    let n_idx = a_o_step.indexOf(o_step);
    let a_el__next = [];
    if(n_idx > 0){
        let el_back = el('button', { className: 'quiet', textContent: `← ${a_o_step[n_idx - 1].s_title}` });
        el_back.addEventListener('click', function(){ o_state.s_step = a_o_step[n_idx - 1].s_key; f_save(); f_render_step(); });
        a_el__next.push(el_back);
    }
    if(n_idx < a_o_step.length - 1){
        let el_go = el('button', { className: 'second', textContent: `${a_o_step[n_idx + 1].s_title} →` });
        el_go.addEventListener('click', function(){ o_state.s_step = a_o_step[n_idx + 1].s_key; f_save(); f_render_step(); });
        a_el__next.push(el_go);
    }
    el_next.replaceChildren(...a_el__next);
};

let f_render_toolbar = function(){
    let f_el__toggle = function(s_view, s_label){
        let el_button = el('button', { className: 'chip' + (o_state.s_view === s_view ? ' on' : ''), textContent: s_label });
        el_button.addEventListener('click', function(){
            o_state.s_view = s_view;
            o_state.b_framed = false;
            f_save();
            f_render_toolbar();
            f_show();
        });
        return el_button;
    };
    let a_el = [el('div', { className: 'chips' }, [f_el__toggle('head', 'On the head'), f_el__toggle('plates', 'On the plates')])];
    if(o_state.s_view === 'head'){
        a_el.push(el('div', { className: 'chips' }, [['front', 'Front'], ['side', 'Side'], ['back', 'Back'], ['top', 'Top'], ['three_quarter', '¾']].map(function([s_name, s_label]){
            let el_button = el('button', { className: 'chip', textContent: s_label });
            el_button.addEventListener('click', function(){ o_viewer.f_view(s_name); });
            return el_button;
        })));
        let el_lit = el('input', { type: 'checkbox', checked: o_state.b_lit });
        el_lit.addEventListener('change', function(){ o_state.b_lit = el_lit.checked; f_save(); f_show(); });
        a_el.push(el('label', { className: 'switch dark' }, [el_lit, el('span'), el('em', { textContent: 'lit' })]));
    }
    el_toolbar.replaceChildren(...a_el);
};

// ---- meshes ----

let f_a_n_u8__from_base64 = function(s){
    let s_bin = atob(s);
    let a_n_u8 = new Uint8Array(s_bin.length);
    for(let n_it = 0; n_it < s_bin.length; n_it++){ a_n_u8[n_it] = s_bin.charCodeAt(n_it); }
    return a_n_u8;
};

let f_o_mesh__from_server = async function(o_setting, s_part, s_material){
    let o_response = await fetch('/api/mesh', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ o_setting, s_part, s_material })
    });
    let o_body = await o_response.json();
    if(!o_response.ok){ throw new Error(`${s_part}: ${o_body.s_message}`); }
    return {
        a_s_echo: o_body.a_s_echo,
        o_mesh: o_body.s_stl ? f_o_mesh__from_stl(f_a_n_u8__from_base64(o_body.s_stl).buffer) : null
    };
};

let f_n_volume = function(o_mesh){
    let { a_n_pos: p, a_n_idx: a_n } = o_mesh;
    let n_vol = 0;
    for(let n = 0; n < a_n.length; n += 3){
        let n_i = a_n[n] * 3, n_j = a_n[n + 1] * 3, n_k = a_n[n + 2] * 3;
        n_vol += p[n_i] * (p[n_j + 1] * p[n_k + 2] - p[n_j + 2] * p[n_k + 1])
            - p[n_i + 1] * (p[n_j] * p[n_k + 2] - p[n_j + 2] * p[n_k])
            + p[n_i + 2] * (p[n_j] * p[n_k + 1] - p[n_j + 1] * p[n_k]);
    }
    return n_vol / 6;
};

// The middle of each body of a mesh: the flames' places.
let f_a_a_n__body_middle = function(o_mesh){
    let { a_n_pos, a_n_idx } = o_mesh;
    let a_n_parent = new Int32Array(a_n_pos.length / 3).map(function(_, n){ return n; });
    let f_n_root = function(n){ while(a_n_parent[n] !== n){ a_n_parent[n] = a_n_parent[a_n_parent[n]]; n = a_n_parent[n]; } return n; };
    for(let n = 0; n < a_n_idx.length; n += 3){
        let n_a = f_n_root(a_n_idx[n]);
        a_n_parent[f_n_root(a_n_idx[n + 1])] = n_a;
        a_n_parent[f_n_root(a_n_idx[n + 2])] = n_a;
    }
    let o_box__by_root = new Map();
    for(let n = 0; n < a_n_pos.length / 3; n++){
        let n_root = f_n_root(n);
        let o_box = o_box__by_root.get(n_root) ?? { a_n_lo: [Infinity, Infinity, Infinity], a_n_hi: [-Infinity, -Infinity, -Infinity] };
        for(let n_axis = 0; n_axis < 3; n_axis++){
            o_box.a_n_lo[n_axis] = Math.min(o_box.a_n_lo[n_axis], a_n_pos[n * 3 + n_axis]);
            o_box.a_n_hi[n_axis] = Math.max(o_box.a_n_hi[n_axis], a_n_pos[n * 3 + n_axis]);
        }
        o_box__by_root.set(n_root, o_box);
    }
    return [...o_box__by_root.values()].map(function(o_box){
        return [(o_box.a_n_lo[0] + o_box.a_n_hi[0]) / 2, (o_box.a_n_lo[1] + o_box.a_n_hi[1]) / 2, o_box.a_n_lo[2] + 0.4 * (o_box.a_n_hi[2] - o_box.a_n_lo[2])];
    });
};

let f_a_n__box = function(a_o_mesh){
    let a_n_lo = [Infinity, Infinity, Infinity], a_n_hi = [-Infinity, -Infinity, -Infinity];
    for(let o_mesh of a_o_mesh){
        for(let n_off = 0; n_off < o_mesh.a_n_pos.length; n_off += 3){
            for(let n_axis = 0; n_axis < 3; n_axis++){
                a_n_lo[n_axis] = Math.min(a_n_lo[n_axis], o_mesh.a_n_pos[n_off + n_axis]);
                a_n_hi[n_axis] = Math.max(a_n_hi[n_axis], o_mesh.a_n_pos[n_off + n_axis]);
            }
        }
    }
    return [a_n_lo, a_n_hi];
};

// The meshes of one piece, moved together so that it stands on z = 0, centred on
// x = y = 0. a_o: { s_material, o_mesh }.
let f_o_piece = function(s_name, a_o){
    let a_o_with = a_o.filter(function(o){ return o.o_mesh; });
    let [a_n_lo, a_n_hi] = f_a_n__box(a_o_with.map(function(o){ return o.o_mesh; }));
    let a_n_move = [-(a_n_lo[0] + a_n_hi[0]) / 2, -(a_n_lo[1] + a_n_hi[1]) / 2, -a_n_lo[2]];
    return {
        s_name,
        a_n_move,
        a_n_size: a_n_hi.map(function(v, i){ return v - a_n_lo[i]; }),
        a_o_part: a_o_with.map(function(o){
            let o_mesh = f_o_mesh__moved(o.o_mesh, a_n_move);
            return { s_material: o.s_material, s_name: `${s_name}, ${o_o_material[o.s_material].s_name}`, ...o_mesh, a_n_u8__layer: f_a_n_u8__layer(o_mesh, n_layer) };
        })
    };
};

// The head's semi-axes for the measurements: the ellipse of the head's proportions whose
// perimeter is the circumference, and its height as in the script.
let f_a_n__head = function(){
    let o_v = o_state.o_v__by_name;
    let f_n_perimeter = function(n_a, n_b){ return Math.PI * (3 * (n_a + n_b) - Math.sqrt((3 * n_a + n_b) * (n_a + 3 * n_b))); };
    let n_k = o_v.head_circumference / f_n_perimeter(o_v.head_length / 2, o_v.head_width / 2);
    return [n_k * o_v.head_length / 2, n_k * o_v.head_width / 2, 0.55 * o_v.head_length];
};

// Renders what the settings make, lays it out and shows it; a newer change wins.
let f_update = async function(){
    let n_generation = ++o_state.n_cnt__generation;
    f_set_status('Rendering…');
    el_download__3mf.disabled = el_download__stl.disabled = true;
    let o_setting = f_o_setting__changed();
    let s_liner = o_setting.liner;
    let a_s_material = f_a_s_material();
    try{
        let a_o_job = [
            ...a_s_material.map(function(s_material){ return ['assembly', s_material]; }),
            ['band', 'pla'],
            ...(s_liner === 'fused' ? [['band', 'tpu']] : []),
            ...(s_liner === 'separate' ? [['liner', 'tpu']] : []),
            ['screen', 'pla'],
            ['candles', 'all'],
            ['flames', 'all']
        ];
        let a_o = await Promise.all(a_o_job.map(function([s_part, s_material]){ return f_o_mesh__from_server(o_setting, s_part, s_material); }));
        if(n_generation !== o_state.n_cnt__generation){ return; }
        let f_o_get = function(s_part, s_material){
            let n_idx = a_o_job.findIndex(function(a){ return a[0] === s_part && a[1] === s_material; });
            return n_idx < 0 ? null : a_o[n_idx];
        };
        let a_s_echo = [...new Set(a_o.flatMap(function(o){ return o.a_s_echo; }))];
        let s_crown = a_s_echo.find(function(s){ return s.startsWith('crown = ['); });
        let a_n_crown = s_crown ? JSON.parse(s_crown.slice(8)) : null;
        let o_head__axes = f_a_n__head();
        let s_key__head = JSON.stringify(o_head__axes);
        if(s_key__head !== o_state.s_key__head){
            f_set_status('Shaping the head…');
            await new Promise(function(f){ setTimeout(f, 0); });
            o_state.o_head = f_o_mesh__head(...o_head__axes);
            o_state.s_key__head = s_key__head;
        }
        if(n_generation !== o_state.n_cnt__generation){ return; }
        let o_band = f_o_piece('band', [{ s_material: 'pla', o_mesh: f_o_get('band', 'pla').o_mesh },
            ...(s_liner === 'fused' ? [{ s_material: 'tpu', o_mesh: f_o_get('band', 'tpu').o_mesh }] : [])]);
        o_state.o_result = {
            a_s_echo,
            a_n_crown,
            a_n_head: o_head__axes,
            s_liner,
            o_assembly: Object.fromEntries(a_s_material.map(function(s_material){ return [s_material, f_o_get('assembly', s_material).o_mesh]; })),
            o_band,
            o_liner: s_liner === 'separate' ? f_o_piece('liner', [{ s_material: 'tpu', o_mesh: f_o_get('liner', 'tpu').o_mesh }]) : null,
            o_screen: f_o_piece('screen', [{ s_material: 'pla', o_mesh: f_o_get('screen', 'pla').o_mesh }]),
            o_candles: f_o_get('candles', 'all').o_mesh,
            o_flames: f_o_get('flames', 'all').o_mesh,
            n_cnt__candle: o_state.o_v__by_name.candle_count,
            a_s_material
        };
        f_lay_out_and_show();
        f_set_status(`${o_state.s_script}, rendered`);
        el_download__3mf.disabled = el_download__stl.disabled = false;
    } catch(o_error){
        if(n_generation !== o_state.n_cnt__generation){ return; }
        console.error(o_error);
        f_set_status(o_error.message, true);
        el_messages.replaceChildren(el('p', { className: 'error', textContent: o_error.message }));
    }
};

let n_id__timer = 0;
let f_schedule = function(){
    clearTimeout(n_id__timer);
    n_id__timer = setTimeout(f_update, n_ms__wait);
};

// ---- plates ----

// The pieces on the chosen printer's plates: { n_cnt__plate, a_o_object, a_o_info,
// a_s_problem, n_deg__band }.
let f_o_plate = function(o_result){
    let o_printer = f_o_printer();
    let n_w = o_printer.n_w, n_d = o_printer.n_d;
    let a_s_problem = [];
    let n_filament__by_material = Object.fromEntries(o_result.a_s_material.map(function(s, n_idx){ return [s, n_idx + 1]; }));
    // { o_piece, n_plate, n_x, n_y, n_deg } with plates counted from 0, positions on the plate
    let a_o_place = [];
    let n_cnt__plate = 0;
    let f_place_alone = function(o_piece){
        let a_n_pos = o_piece.a_o_part.flatMap(function(o){ return Array.from(o.a_n_pos); });
        let n_deg = f_n_deg__fit(a_n_pos, n_w, n_d);
        if(n_deg === null){
            a_s_problem.push(`The ${o_piece.s_name}, ${Math.round(o_piece.a_n_size[0])} × ${Math.round(o_piece.a_n_size[1])} mm, does not fit the ${n_w} × ${n_d} bed, not even turned.`);
            n_deg = 0;
        }
        let o_box = f_o_box__turned(a_n_pos, n_deg);
        let o_place = { o_piece, n_plate: n_cnt__plate++, n_x: n_w / 2 - o_box.n_cx, n_y: n_d / 2 - o_box.n_cy, n_deg };
        a_o_place.push(o_place);
        return o_place;
    };
    let f_place_rows = function(a_o_piece){
        if(!a_o_piece.length){ return; }
        let o_layout = f_o_layout(a_o_piece.map(function(o){ return { n_w: o.a_n_size[0], n_d: o.a_n_size[1] }; }), n_w, n_d);
        o_layout.a_o_place.forEach(function(o, n_idx){
            a_o_place.push({ o_piece: a_o_piece[n_idx], n_plate: n_cnt__plate + o.n_plate, n_x: o.n_x, n_y: o.n_y, n_deg: o.b_turn ? 90 : 0 });
        });
        n_cnt__plate += o_layout.n_cnt__plate;
    };
    let n_cnt = o_result.n_cnt__candle;
    let a_o_small = Array.from({ length: n_cnt }, function(){ return o_result.o_screen; });
    let o_place__band = f_place_alone(o_result.o_band);
    if(o_printer.b_multi){
        let a_o_left = a_o_small;
        if(o_state.b_nest && o_result.a_n_crown){
            // inside the fins' tips, in the band's own frame, turned with it
            let o_band = o_result.o_band;
            let a_a_n = f_a_a_n__inside(o_result.a_n_crown[0] / 2, o_result.a_n_crown[1] / 2, a_o_small.map(function(o){ return Math.max(o.a_n_size[0], o.a_n_size[1]) / 2; }));
            let n_cos = Math.cos(o_place__band.n_deg * Math.PI / 180), n_sin = Math.sin(o_place__band.n_deg * Math.PI / 180);
            a_o_left = [];
            a_o_small.forEach(function(o_piece, n_idx){
                let a_n = a_a_n[n_idx];
                if(!a_n){ a_o_left.push(o_piece); return; }
                // the band's centre in its moved frame
                let n_x = a_n[0] + o_band.a_n_move[0], n_y = a_n[1] + o_band.a_n_move[1];
                a_o_place.push({ o_piece, n_plate: o_place__band.n_plate,
                    n_x: o_place__band.n_x + n_x * n_cos - n_y * n_sin, n_y: o_place__band.n_y + n_x * n_sin + n_y * n_cos, n_deg: 0 });
            });
            if(a_o_left.length){ a_s_problem.push(`${a_o_left.length} of the wax screens do not fit inside the band: they get a plate of their own.`); }
        }
        f_place_rows(a_o_left);
    } else{
        if(o_result.o_liner){ f_place_alone(o_result.o_liner); }
        f_place_rows(a_o_small);
    }
    let a_o_object = a_o_place.map(function(o_place){
        let [n_x0, n_y0] = f_a_n__plate_corner(o_place.n_plate, n_cnt__plate, n_w, n_d);
        return {
            s_name: o_place.o_piece.s_name,
            n_plate: o_place.n_plate,
            n_x: n_x0 + o_place.n_x,
            n_y: n_y0 + o_place.n_y,
            n_deg: o_place.n_deg,
            a_o_part: o_place.o_piece.a_o_part.map(function(o_part){ return { ...o_part, n_filament: n_filament__by_material[o_part.s_material] }; })
        };
    });
    let a_o_info = Array.from({ length: n_cnt__plate }, function(_, n_plate){
        let a_o = a_o_object.filter(function(o){ return o.n_plate === n_plate; });
        let o_n_cnt__by_name = {};
        for(let o of a_o){ o_n_cnt__by_name[o.s_name] = (o_n_cnt__by_name[o.s_name] ?? 0) + 1; }
        let a_n_filament = [...new Set(a_o.flatMap(function(o){ return o.a_o_part.map(function(o_part){ return o_part.n_filament; }); }))].sort();
        return {
            a_s_piece: Object.entries(o_n_cnt__by_name).map(function([s_name, n]){ return n > 1 ? `${n} ${s_name}s` : s_name; }),
            a_s_filament: a_n_filament.map(function(n){ return o_o_material[o_result.a_s_material[n - 1]].s_name; }),
            n_cnt__change: f_n_cnt__change(a_o.flatMap(function(o){ return o.a_o_part.map(function(o_part){ return { n_filament: o_part.n_filament, a_n_u8: o_part.a_n_u8__layer }; }); }))
        };
    });
    return { n_cnt__plate, a_o_object, a_o_info, a_s_problem, n_deg__band: o_place__band.n_deg };
};

let f_lay_out_and_show = function(){
    let o_result = o_state.o_result;
    if(!o_result){ return; }
    o_result.o_plate = f_o_plate(o_result);
    o_result.a_o_filament = o_result.a_s_material.map(function(s_material){
        let n_volume = o_result.o_plate.a_o_object.flatMap(function(o){ return o.a_o_part; })
            .filter(function(o_part){ return o_part.s_material === s_material; })
            .reduce(function(n, o_part){ return n + f_n_volume(o_part); }, 0);
        return { ...o_o_material[s_material], n_gram: n_volume / 1000 * o_o_material[s_material].n_density };
    });
    f_render_plates();
    f_show();
};

// ---- view ----

let f_a_n__ellipse_dashes = function(n_a, n_b, n_z){
    let a_n = [];
    let n_cnt = 120;
    for(let n_it = 0; n_it < n_cnt; n_it += 2){
        for(let n_end of [n_it, n_it + 1]){
            let n_t = 2 * Math.PI * n_end / n_cnt;
            a_n.push(n_a * Math.cos(n_t), n_b * Math.sin(n_t), n_z);
        }
    }
    return new Float32Array(a_n);
};

let f_show = function(){
    let o_result = o_state.o_result;
    f_render_toolbar();
    if(!o_result){ return; }
    let o_v = o_state.o_v__by_name;
    if(o_state.s_view === 'head'){
        let b_lit = o_state.b_lit;
        o_viewer.f_set_scene(b_lit ? { a_n_background: [0.16, 0.17, 0.18], n_ambient: 0.55 } : { a_n_background: [0.93, 0.93, 0.91], n_ambient: 1.0 });
        let [n_a, n_b] = o_result.a_n_head;
        let n_z__crown = o_result.a_n_crown ? o_result.a_n_crown[3] - o_result.a_n_crown[2] : 0;
        let a_o_mesh = [{ ...o_state.o_head, a_n_colour: f_a_n__colour('#DCD2C6'), n_spec: 0.08 }];
        for(let [s_material, o_mesh] of Object.entries(o_result.o_assembly)){
            if(!o_mesh){ continue; }
            a_o_mesh.push({ ...o_mesh, a_n_move: [0, 0, n_z__crown], a_n_colour: f_a_n__colour(o_o_material[s_material].s_colour),
                n_spec: s_material === 'pla' ? 0.3 : 0.15 });
        }
        a_o_mesh.push({ ...o_result.o_candles, a_n_move: [0, 0, n_z__crown], a_n_colour: f_a_n__colour(s_colour__candle), n_spec: 0.2 });
        a_o_mesh.push({ ...o_result.o_flames, a_n_move: [0, 0, n_z__crown], a_n_colour: f_a_n__colour(s_colour__flame), n_emit: b_lit ? 1 : 0 });
        o_viewer.f_set_meshes(a_o_mesh);
        o_viewer.f_set_lines([{ a_n_pos: f_a_n__ellipse_dashes(n_a * 1.004 + 0.5, n_b * 1.004 + 0.5, 0), a_n_colour: f_a_n__colour('#F0B750') }]);
        let a_a_n__flame = f_a_a_n__body_middle(o_result.o_flames).map(function(a_n){ return [a_n[0], a_n[1], a_n[2] + n_z__crown]; });
        o_viewer.f_set_flames(b_lit ? a_a_n__flame : [], Math.max(18, 1.8 * o_v.candle_d));
        if(!o_state.b_framed){
            let n_z__top = f_a_n__box([o_result.o_flames])[1][2];
            o_viewer.f_frame([-n_a, -n_b, -1.25 * o_result.a_n_head[2]], [n_a, n_b, n_z__crown + n_z__top + 10], 'three_quarter', 1.6);
            o_state.b_framed = true;
        }
        el_legend.replaceChildren(
            el('span', {}, [el('i', { style: 'background:#F0B750' }), 'measuring line']),
            ...o_result.a_s_material.map(function(s_material){
                return el('span', {}, [el('i', { style: `background:${o_o_material[s_material].s_colour}` }), o_o_material[s_material].s_role]);
            }),
            el('span', {}, [el('i', { style: `background:${s_colour__candle}` }), 'candles, not printed'])
        );
    } else{
        let o_plate = o_result.o_plate;
        let o_printer = f_o_printer();
        o_viewer.f_set_scene({ a_n_background: [0.96, 0.96, 0.95], n_ambient: 1.0 });
        o_viewer.f_set_flames([]);
        let a_n__grid = [], a_n__outline = [];
        let f_line = function(a_n, n_x0, n_y0, n_x1, n_y1){ a_n.push(n_x0, n_y0, 0, n_x1, n_y1, 0); };
        for(let n_idx = 0; n_idx < o_plate.n_cnt__plate; n_idx++){
            let [n_x, n_y] = f_a_n__plate_corner(n_idx, o_plate.n_cnt__plate, o_printer.n_w, o_printer.n_d);
            for(let n = 10; n < o_printer.n_w; n += 10){ f_line(a_n__grid, n_x + n, n_y, n_x + n, n_y + o_printer.n_d); }
            for(let n = 10; n < o_printer.n_d; n += 10){ f_line(a_n__grid, n_x, n_y + n, n_x + o_printer.n_w, n_y + n); }
            f_line(a_n__outline, n_x, n_y, n_x + o_printer.n_w, n_y);
            f_line(a_n__outline, n_x + o_printer.n_w, n_y, n_x + o_printer.n_w, n_y + o_printer.n_d);
            f_line(a_n__outline, n_x + o_printer.n_w, n_y + o_printer.n_d, n_x, n_y + o_printer.n_d);
            f_line(a_n__outline, n_x, n_y + o_printer.n_d, n_x, n_y);
        }
        o_viewer.f_set_lines([
            { a_n_pos: new Float32Array(a_n__grid), a_n_colour: [0.86, 0.86, 0.83] },
            { a_n_pos: new Float32Array(a_n__outline), a_n_colour: [0.45, 0.45, 0.42] }
        ]);
        o_viewer.f_set_meshes(o_plate.a_o_object.flatMap(function(o_object){
            return o_object.a_o_part.map(function(o_part){
                let o_material = o_o_material[o_part.s_material];
                return { ...o_part, n_deg: o_object.n_deg, a_n_move: [o_object.n_x, o_object.n_y, 0], a_n_colour: f_a_n__colour(o_material.s_colour), n_spec: 0.15 };
            });
        }));
        if(!o_state.b_framed){
            let a_a_n = Array.from({ length: o_plate.n_cnt__plate }, function(_, n_idx){ return f_a_n__plate_corner(n_idx, o_plate.n_cnt__plate, o_printer.n_w, o_printer.n_d); });
            let a_n_lo = [Math.min(...a_a_n.map(function(a){ return a[0]; })), Math.min(...a_a_n.map(function(a){ return a[1]; })), 0];
            let a_n_hi = [Math.max(...a_a_n.map(function(a){ return a[0]; })) + o_printer.n_w, Math.max(...a_a_n.map(function(a){ return a[1]; })) + o_printer.n_d, 60];
            o_viewer.f_frame(a_n_lo, a_n_hi, 'three_quarter');
            o_state.b_framed = true;
        }
        el_legend.replaceChildren(...o_result.a_s_material.map(function(s_material, n_idx){
            return el('span', {}, [el('i', { style: `background:${o_o_material[s_material].s_colour}` }), `${n_idx + 1} ${o_o_material[s_material].s_name}`]);
        }));
    }
    o_viewer.f_draw();
    f_render_facts();
};

let f_render_facts = function(){
    let o_result = o_state.o_result;
    let o_v = o_state.o_v__by_name;
    let a_el = [];
    if(o_result.a_n_crown){
        let [n_l, n_w, , n_rise] = o_result.a_n_crown;
        a_el.push(el('div', {}, [el('b', { textContent: 'Inside ' }), `${f_s_mm(n_l)} × ${f_s_mm(n_w)}, round ${f_s_mm(o_v.head_circumference + o_v.ease)}`]));
        a_el.push(el('div', {}, [el('b', { textContent: 'Sits ' }), o_v.ease < 0
            ? `${f_s_mm(n_rise)} above the measuring line`
            : 'on the measuring line or lower: looser than the head, it rests on the ears']));
    }
    let o_band = o_result.o_band;
    a_el.push(el('div', {}, [el('b', { textContent: 'Band ' }), `${f_s_mm(o_band.a_n_size[0])} × ${f_s_mm(o_band.a_n_size[1])}` +
        (o_result.o_plate?.n_deg__band ? `, turned ${o_result.o_plate.n_deg__band}° on the bed` : '')]));
    // the crown alone, then with the candles and their flames
    let n_z__crown = o_v.band_height + o_v.thread_length;
    let n_z__flame = f_a_n__box([o_result.o_flames])[1][2];
    a_el.push(el('div', {}, [el('b', { textContent: 'Height ' }), `${f_s_mm(n_z__crown)} the crown, ${f_s_mm(n_z__flame)} with the flames`]));
    let n_gram = (o_result.a_o_filament ?? []).reduce(function(n, o){ return n + o.n_gram; }, 0);
    a_el.push(el('div', {}, [el('b', { textContent: 'Weight ' }), `at most ${Math.round(n_gram)} g`]));
    el_facts.replaceChildren(...a_el);
    let a_s_problem = o_result.o_plate?.a_s_problem ?? [];
    let a_s_info = o_result.a_s_echo.filter(function(s){ return !s.startsWith('crown = ['); });
    el_messages.replaceChildren(
        ...a_s_problem.map(function(s){ return el('p', { className: 'warn', textContent: s }); }),
        ...a_s_info.map(function(s){ return el('p', { textContent: s }); })
    );
};

// ---- downloads ----

let f_s_file = function(){
    let o_v = o_state.o_v__by_name;
    return `candle_crown_${o_v.head_circumference}mm_${o_v.candle_count}_candles_${o_state.s_printer}`;
};

let f_download = function(o_blob, s_name){
    let el_a = el('a', { href: URL.createObjectURL(o_blob), download: s_name });
    document.body.append(el_a);
    el_a.click();
    el_a.remove();
    setTimeout(function(){ URL.revokeObjectURL(el_a.href); }, 10000);
};

el_download__3mf.addEventListener('click', async function(){
    let o_result = o_state.o_result;
    let o_blob = await f_o_blob__3mf(o_result.o_plate.a_o_object, o_result.a_o_filament.map(function(o){ return { s_name: o.s_name, s_colour: o.s_colour }; }), o_result.o_plate.n_cnt__plate);
    f_download(o_blob, `${f_s_file()}.3mf`);
});

el_download__stl.addEventListener('click', async function(){
    let o_result = o_state.o_result;
    let a_o_piece = [o_result.o_band, o_result.o_liner, o_result.o_screen].filter(Boolean);
    let a_o_file = [];
    for(let o_piece of a_o_piece){
        for(let o_part of o_piece.a_o_part){
            let a_n_u8 = new Uint8Array(await f_o_blob__stl([o_part]).arrayBuffer());
            a_o_file.push({ s_path: `${o_piece.s_name}_${o_part.s_material}.stl`, a_a_n_u8: [a_n_u8] });
        }
    }
    let s_readme = [
        `St. Lucia crown, ${o_state.s_script}`,
        `Each STL stands as it prints. Print ${o_result.n_cnt__candle} wax screens and screw one onto each holder.`,
        o_result.s_liner === 'fused' ? 'band_pla.stl and band_tpu.stl are one object: load both as parts of it, TPU on the TPU filament.' : '',
        o_result.s_liner === 'separate' ? 'Print liner_tpu.stl in TPU and press it into the band, fins inwards.' : '',
        `Settings: ${JSON.stringify(f_o_setting__changed())}`
    ].filter(Boolean).join('\n');
    a_o_file.push({ s_path: 'readme.txt', a_a_n_u8: [new TextEncoder().encode(s_readme + '\n')] });
    f_download(await f_o_blob__zip(a_o_file, 'application/zip'), `${f_s_file()}_stl.zip`);
});

el_reset.addEventListener('click', function(){
    o_state.o_v__by_name = { ...o_state.o_v__default };
    f_save();
    f_render_step();
    f_schedule();
});

// ---- saved crowns ----

let o_regex__name = /^[\p{L}\p{N}_](?:[\p{L}\p{N} _-]{0,62}[\p{L}\p{N}_-])?$/u;

// The crown on screen as it is saved: every setting the page shows, the printer, the
// liner switch and where the wax screens go.
let f_o_crown = function(){
    let o_setting = {};
    for(let o_group of o_state.a_o_group){
        for(let o_one of o_group.a_o_setting){
            if(!o_s_hidden.has(o_one.s_name)){ o_setting[o_one.s_name] = o_state.o_v__by_name[o_one.s_name]; }
        }
    }
    return { s_printer: o_state.s_printer, b_tpu: o_state.b_tpu, b_nest: o_state.b_nest, o_setting };
};

let f_b_changed = function(){
    return JSON.stringify(f_o_crown()) !== o_state.s_project__saved;
};

let f_set_panel_message = function(s, b_error = false){
    o_state.s_panel_message = s;
    o_state.b_panel_error = b_error;
};

let f_render_project_button = function(){
    let b_changed = f_b_changed();
    el_project.replaceChildren(
        el('span', { textContent: o_state.s_project ? `Project: ${o_state.s_project}` : 'Project: not saved' }),
        b_changed ? el('i', { className: 'dot', title: 'Unsaved changes' }) : ''
    );
};

let f_load_projects = async function(){
    let o_response = await fetch('/api/project');
    let o_body = await o_response.json();
    if(!o_response.ok){ throw new Error(o_body.s_message); }
    o_state.a_o_project = o_body;
};

// Saves what is on screen under s_name: the open crown again, or a new one.
let f_save_project = async function(s_name){
    s_name = s_name.trim();
    if(!o_regex__name.test(s_name)){
        f_set_panel_message('A name of letters, digits, spaces, _ and -, 64 at most.', true);
        f_render_panel();
        return false;
    }
    let o_crown = f_o_crown();
    let b_again = s_name === o_state.s_project;
    let o_response = await fetch(`/api/project/${encodeURIComponent(s_name)}`, {
        method: b_again ? 'PUT' : 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(o_crown)
    });
    let o_body = o_response.status === 204 ? {} : await o_response.json();
    if(!o_response.ok){
        f_set_panel_message(o_body.s_message, true);
        f_render_panel();
        return false;
    }
    o_state.s_project = s_name;
    o_state.s_name__field = s_name;
    o_state.s_project__saved = JSON.stringify(o_crown);
    f_set_panel_message('');
    f_save();
    await f_load_projects().catch(function(){});
    f_render_panel();
    return true;
};

// Shows the crown o_crown under s_name ('' for a new one): settings the script no longer
// has, or no longer in that kind, are left at its defaults.
let f_show_crown = function(s_name, o_crown){
    o_state.o_v__by_name = { ...o_state.o_v__default };
    let a_s_left = [];
    for(let [s_setting, v] of Object.entries(o_crown.o_setting ?? {})){
        if(s_setting in o_state.o_v__default && typeof v === typeof o_state.o_v__default[s_setting]){ o_state.o_v__by_name[s_setting] = v; }
        else{ a_s_left.push(s_setting); }
    }
    for(let s_key of ['s_printer', 'b_tpu', 'b_nest']){
        if(typeof o_crown[s_key] === typeof o_state[s_key]){ o_state[s_key] = o_crown[s_key]; }
    }
    if(!a_o_printer.some(function(o){ return o.s_key === o_state.s_printer; })){ o_state.s_printer = a_o_printer[0].s_key; }
    o_state.s_project = s_name;
    o_state.s_name__field = s_name;
    o_state.s_project__saved = JSON.stringify(f_o_crown());
    f_set_panel_message(a_s_left.length ? `${o_state.s_script} has no ${a_s_left.join(', ')}: left out.` : '');
    o_state.b_framed = false;
    f_save();
    f_render_step();
    f_render_panel();
    f_schedule();
};

let f_new_crown = function(){
    f_show_crown('', { o_setting: o_state.o_v__default, s_printer: o_state.s_printer, b_tpu: o_state.b_tpu, b_nest: o_state.b_nest });
};

// Runs f, after asking what to do with unsaved changes if there are any.
let f_ask_first = function(f){
    if(!f_b_changed()){ f(); return; }
    o_state.f_after_ask = f;
    f_render_panel();
};

let f_delete_project = async function(s_name){
    let o_response = await fetch(`/api/project/${encodeURIComponent(s_name)}`, { method: 'DELETE' });
    if(!o_response.ok){
        f_set_panel_message((await o_response.json()).s_message, true);
    } else{
        f_set_panel_message(`“${s_name}” deleted.`);
        // the open one stays on screen, not saved; Save brings it back
        if(s_name === o_state.s_project){
            o_state.s_project = '';
            o_state.s_project__saved = '';
            f_save();
        }
    }
    o_state.s_delete = '';
    await f_load_projects().catch(function(){});
    f_render_panel();
};

let f_s_printer__short = function(s_printer){
    return { toolchanger: 'toolchanger 256', single: '330 × 320' }[s_printer] ?? s_printer;
};

let f_render_panel = function(){
    el_panel.classList.toggle('on', o_state.b_panel);
    if(!o_state.b_panel){ el_panel.replaceChildren(); return; }
    let el_name = el('input', { type: 'text', value: o_state.s_name__field, placeholder: 'a name, e.g. Anna 2026', maxLength: 64 });
    el_name.addEventListener('input', function(){ o_state.s_name__field = el_name.value; });
    el_name.addEventListener('keydown', function(o_event){ if(o_event.key === 'Enter'){ f_save_project(el_name.value); } });
    let el_save = el('button', { textContent: 'Save' });
    el_save.addEventListener('click', function(){ f_save_project(el_name.value); });
    let el_close = el('button', { className: 'link close', textContent: '×', title: 'Close' });
    el_close.addEventListener('click', function(){ o_state.b_panel = false; f_render_panel(); });
    let a_el = [
        el('div', { className: 'panel_head' }, [el('h3', { textContent: 'Project' }), el_close]),
        el('div', { className: 'save_row' }, [el_name, el_save]),
        el('p', { className: 'hint', textContent: o_state.s_project
            ? (f_b_changed() ? `“${o_state.s_project}” has unsaved changes. Save keeps them under the name above; a new name saves a new project.` : `“${o_state.s_project}” is saved.`)
            : 'Not saved yet: give it a name, for the person who wears it.' })
    ];
    if(o_state.s_panel_message){ a_el.push(el('p', { className: o_state.b_panel_error ? 'panel_message error' : 'panel_message', textContent: o_state.s_panel_message })); }
    if(o_state.f_after_ask){
        let f_go = o_state.f_after_ask;
        let f_end = function(){ o_state.f_after_ask = null; f_render_panel(); };
        let el_first = el('button', { textContent: 'Save first' });
        el_first.addEventListener('click', async function(){
            if(!o_state.s_name__field.trim()){ f_set_panel_message('Give it a name first.', true); f_render_panel(); return; }
            if(await f_save_project(o_state.s_name__field)){ o_state.f_after_ask = null; f_go(); }
        });
        let el_discard = el('button', { className: 'second', textContent: 'Discard' });
        el_discard.addEventListener('click', function(){ o_state.f_after_ask = null; f_go(); });
        let el_cancel = el('button', { className: 'quiet', textContent: 'Cancel' });
        el_cancel.addEventListener('click', f_end);
        a_el.push(el('div', { className: 'ask' }, [el('b', { textContent: 'Unsaved changes.' }), el('div', { className: 'ask_row' }, [el_first, el_discard, el_cancel])]));
    }
    let el_new = el('button', { className: 'second', textContent: 'New project' });
    el_new.addEventListener('click', function(){ f_ask_first(f_new_crown); });
    a_el.push(el_new, el('h3', { textContent: 'Saved' }));
    if(!o_state.a_o_project.length){ a_el.push(el('p', { className: 'hint', textContent: 'No saved projects yet.' })); }
    a_el.push(el('div', { className: 'saved_list' }, o_state.a_o_project.map(function(o_crown){
        let o_v = o_crown.o_setting ?? {};
        let el_open = el('button', { className: 'saved' + (o_crown.s_name === o_state.s_project ? ' on' : '') }, [
            el('b', { textContent: o_crown.s_name }),
            el('small', { textContent: [`${o_v.head_circumference ?? '?'} mm round`, `${o_v.candle_count ?? '?'} candles`, f_s_printer__short(o_crown.s_printer),
                o_crown.s_script !== o_state.s_script ? `saved with ${o_crown.s_script}` : ''].filter(Boolean).join(' · ') })
        ]);
        el_open.addEventListener('click', function(){
            f_ask_first(async function(){
                let o_response = await fetch(`/api/project/${encodeURIComponent(o_crown.s_name)}`);
                let o_body = await o_response.json();
                if(!o_response.ok){ f_set_panel_message(o_body.s_message, true); f_render_panel(); return; }
                f_show_crown(o_body.s_name, o_body);
            });
        });
        if(o_state.s_delete === o_crown.s_name){
            let el_yes = el('button', { className: 'danger', textContent: 'Delete' });
            el_yes.addEventListener('click', function(){ f_delete_project(o_crown.s_name); });
            let el_no = el('button', { className: 'quiet', textContent: 'Keep' });
            el_no.addEventListener('click', function(){ o_state.s_delete = ''; f_render_panel(); });
            return el('div', { className: 'saved_row' }, [el_open, el_yes, el_no]);
        }
        let el_delete = el('button', { className: 'link', textContent: '×', title: `Delete “${o_crown.s_name}”` });
        el_delete.addEventListener('click', function(){ o_state.s_delete = o_crown.s_name; f_render_panel(); });
        return el('div', { className: 'saved_row' }, [el_open, el_delete]);
    })));
    el_panel.replaceChildren(...a_el);
};

el_project.addEventListener('click', async function(){
    o_state.b_panel = !o_state.b_panel;
    if(o_state.b_panel){
        o_state.s_name__field = o_state.s_project || o_state.s_name__field;
        f_set_panel_message('');
        await f_load_projects().catch(function(o_error){ f_set_panel_message(o_error.message, true); });
    }
    f_render_panel();
});

document.addEventListener('keydown', function(o_event){
    if((o_event.ctrlKey || o_event.metaKey) && o_event.key.toLowerCase() === 's'){
        o_event.preventDefault();
        if(o_state.s_project){ f_save_project(o_state.s_project).then(f_render_project_button); return; }
        o_state.b_panel = true;
        f_load_projects().catch(function(){}).then(function(){
            f_render_panel();
            el_panel.querySelector('input')?.focus();
        });
    }
    if(o_event.key === 'Escape' && o_state.b_panel){
        o_state.b_panel = false;
        f_render_panel();
    }
});

// ---- start ----

let f_start = async function(){
    document.body.append(
        el('header', {}, [
            el('h1', {}, [el('span', { className: 'mark', textContent: 'VeryOS' }), ' St. Lucia crown']),
            el_status,
            el_project,
            el_reset,
            el_download__stl,
            el_download__3mf
        ]),
        el('div', { className: 'body' }, [
            el('aside', {}, [el_nav, el_step, el_next]),
            el('main', {}, [el_canvas, el_toolbar, el_facts, el('div', { className: 'bottom' }, [el_messages, el_legend])])
        ]),
        el_panel
    );
    o_viewer = f_o_viewer(el_canvas);
    let o_response = await fetch('/api/setting');
    let o_body = await o_response.json();
    if(!o_response.ok){ throw new Error(o_body.s_message); }
    o_state.s_script = o_body.s_script;
    o_state.a_o_group = o_body.a_o_group;
    for(let o_group of o_body.a_o_group){
        for(let o_setting of o_group.a_o_setting){ o_state.o_v__default[o_setting.s_name] = o_setting.v_default; }
    }
    let o_saved = f_storage() ?? {};
    o_state.o_v__by_name = { ...o_state.o_v__default };
    // saved values the script still has, in range
    for(let [s_name, v] of Object.entries(o_saved.o_v__by_name ?? {})){
        if(s_name in o_state.o_v__default && typeof v === typeof o_state.o_v__default[s_name]){ o_state.o_v__by_name[s_name] = v; }
    }
    for(let s_key of ['s_printer', 'b_tpu', 'b_nest', 's_step', 's_view', 'b_lit']){
        if(o_saved[s_key] !== undefined && typeof o_saved[s_key] === typeof o_state[s_key]){ o_state[s_key] = o_saved[s_key]; }
    }
    if(!a_o_printer.some(function(o){ return o.s_key === o_state.s_printer; })){ o_state.s_printer = a_o_printer[0].s_key; }
    if(!a_o_step.some(function(o){ return o.s_key === o_state.s_step; })){ o_state.s_step = 'head'; }
    // the open saved crown, and what it was when saved; a first start is a new crown
    o_state.s_project = typeof o_saved.s_project === 'string' ? o_saved.s_project : '';
    o_state.s_name__field = o_state.s_project;
    o_state.s_project__saved = typeof o_saved.s_project__saved === 'string' ? o_saved.s_project__saved : JSON.stringify(f_o_crown());
    f_render_project_button();
    f_render_step();
    f_render_toolbar();
    await f_update();
};

f_start().catch(function(o_error){
    console.error(o_error);
    f_set_status(o_error.message, true);
});
