// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The page: pick a script, set how many of each piece and the script's settings, see the
// plates in 3D and download them as a 3MF. Every part comes from the server, rendered by
// OpenSCAD once per material; in the 3MF each piece is one object with a part per
// material, on filament 1, 2, … in the order of the script's `material` choices.

import { el } from './dom.module.js';
import { f_o_viewer } from './viewer.module.js';
import { f_o_mesh__from_stl, f_o_mesh__moved, f_o_blob__3mf } from './export.module.js';
import { f_o_layout, f_a_n__plate_corner, f_a_n_u8__layer, f_n_cnt__change, f_n_cnt__layer_mixed } from './plate.module.js';

let a_o_bed = [
    { s_name: 'Bambu Lab A2L', n_w: 330, n_d: 320 },
    { s_name: 'Bambu Lab A1', n_w: 256, n_d: 256 },
    { s_name: 'Snapmaker U1', n_w: 270, n_d: 270 },
    { s_name: 'Elegoo Centauri Carbon 2', n_w: 256, n_d: 256 }
];
let o_s_colour__by_material = { pla: '#D6D6D0', petg: '#8DB0D6', tpu: '#FF8C00' };
let a_s_colour = ['#D6D6D0', '#FF8C00', '#3F7CAC', '#6BAF5B', '#B04C9A'];
// layers of the slicer's default height, for counting filament changes
let n_layer = 0.2;
let n_ms__wait = 400;

let o_state = {
    a_o_script: [],
    s_path: '',
    a_o_group: [],
    o_v__default: {},
    o_v__by_name: {},
    a_s_material: [],
    a_o_piece: [],
    o_bed: a_o_bed[0],
    // s_part: Promise of { a_o_part: [{ n_filament, a_n_pos, a_n_idx, a_n_u8__layer }], a_n_size, a_s_echo }
    o_o__by_part: new Map(),
    n_cnt__generation: 0,
    a_o_object: [],
    n_cnt__plate: 0,
    b_frame: true
};

let f_storage = function(s_key, v){
    try{
        if(v === undefined){ return JSON.parse(localStorage.getItem(s_key) ?? 'null'); }
        localStorage.setItem(s_key, JSON.stringify(v));
    } catch(o_error){
        return null;
    }
};

let el_script = el('select', { className: 'script', title: 'OpenSCAD script under projects/' });
let el_reload = el('button', { className: 'quiet', textContent: '↻', title: 'Read the script again, after it was saved' });
let el_status = el('div', { className: 'status' });
let el_download = el('button', { textContent: 'Download 3MF', disabled: true });
let el_legend = el('div', { className: 'legend' });
let el_pieces = el('div', { className: 'pieces' });
let el_plates = el('div', { className: 'plates' });
let el_settings = el('div', { className: 'settings' });
let el_echo = el('pre', { className: 'echo' });
let el_canvas = el('canvas', { className: 'view' });
let o_viewer = null;

let f_set_status = function(s, b_error = false){
    el_status.textContent = s;
    el_status.classList.toggle('error', b_error);
};

let f_a_n_u8__from_base64 = function(s){
    let s_bin = atob(s);
    let a_n_u8 = new Uint8Array(s_bin.length);
    for(let n_it = 0; n_it < s_bin.length; n_it++){ a_n_u8[n_it] = s_bin.charCodeAt(n_it); }
    return a_n_u8;
};

let f_a_o_filament = function(){
    let a_s = o_state.a_s_material.length ? o_state.a_s_material : ['filament'];
    return a_s.map(function(s_material, n_idx){
        let s_colour = o_s_colour__by_material[s_material.toLowerCase()] ?? a_s_colour[n_idx % a_s_colour.length];
        return {
            s_name: s_material.toUpperCase(),
            s_colour,
            a_n_colour: [1, 3, 5].map(function(n_off){ return parseInt(s_colour.slice(n_off, n_off + 2), 16) / 255; })
        };
    });
};

// The settings that differ from the script's defaults: the others are the script's own.
let f_o_setting__changed = function(){
    return Object.fromEntries(Object.entries(o_state.o_v__by_name).filter(function([s_name, v]){ return v !== o_state.o_v__default[s_name]; }));
};

let f_o_mesh__from_server = async function(s_part, s_material){
    let o_response = await fetch('/api/mesh', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ s_path: o_state.s_path, o_setting: f_o_setting__changed(), s_part, s_material })
    });
    let o_body = await o_response.json();
    if(!o_response.ok){ throw new Error(`${s_part}: ${o_body.s_message}`); }
    return {
        a_s_echo: o_body.a_s_echo,
        o_mesh: o_body.s_stl ? f_o_mesh__from_stl(f_a_n_u8__from_base64(o_body.s_stl).buffer) : null
    };
};

// A part in every material, moved so that it stands on z = 0, centred on x = y = 0 as a
// whole: its materials stay in place to each other.
let f_o_part = async function(s_part){
    let a_s = o_state.a_s_material.length ? o_state.a_s_material : [''];
    let a_o = await Promise.all(a_s.map(function(s_material){ return f_o_mesh__from_server(s_part, s_material); }));
    let a_n_lo = [Infinity, Infinity, Infinity], a_n_hi = [-Infinity, -Infinity, -Infinity];
    for(let o of a_o){
        if(!o.o_mesh){ continue; }
        let a_n_pos = o.o_mesh.a_n_pos;
        for(let n_off = 0; n_off < a_n_pos.length; n_off += 3){
            for(let n_axis = 0; n_axis < 3; n_axis++){
                a_n_lo[n_axis] = Math.min(a_n_lo[n_axis], a_n_pos[n_off + n_axis]);
                a_n_hi[n_axis] = Math.max(a_n_hi[n_axis], a_n_pos[n_off + n_axis]);
            }
        }
    }
    if(a_n_lo[0] === Infinity){ throw new Error(`${s_part}: the script makes nothing`); }
    let a_n_move = [-(a_n_lo[0] + a_n_hi[0]) / 2, -(a_n_lo[1] + a_n_hi[1]) / 2, -a_n_lo[2]];
    let a_o_part = [];
    a_o.forEach(function(o, n_idx){
        if(!o.o_mesh){ return; }
        let o_mesh = f_o_mesh__moved(o.o_mesh, a_n_move);
        a_o_part.push({ n_filament: n_idx + 1, ...o_mesh, a_n_u8__layer: f_a_n_u8__layer(o_mesh, n_layer) });
    });
    return {
        a_o_part,
        a_n_size: a_n_hi.map(function(v, i){ return v - a_n_lo[i]; }),
        a_s_echo: [...new Set(a_o.flatMap(function(o){ return o.a_s_echo; }))]
    };
};

// Lays the pieces out on plates and shows them; the parts must be rendered.
let f_lay_out = async function(n_generation){
    let a_o_piece = o_state.a_o_piece.filter(function(o_piece){ return o_piece.n_cnt > 0; });
    let a_o = await Promise.all(a_o_piece.map(function(o_piece){ return o_state.o_o__by_part.get(o_piece.s_part); }));
    if(n_generation !== o_state.n_cnt__generation){ return; }
    let a_o_object = [];
    a_o_piece.forEach(function(o_piece, n_idx){
        for(let n_copy = 0; n_copy < o_piece.n_cnt; n_copy++){
            a_o_object.push({ s_part: o_piece.s_part, s_name: o_piece.n_cnt > 1 ? `${o_piece.s_part} ${n_copy + 1}` : o_piece.s_part, o_part: a_o[n_idx] });
        }
    });
    let { n_w, n_d } = o_state.o_bed;
    let o_layout = f_o_layout(a_o_object.map(function(o){ return { n_w: o.o_part.a_n_size[0], n_d: o.o_part.a_n_size[1] }; }), n_w, n_d);
    let a_a_n__corner = Array.from({ length: o_layout.n_cnt__plate }, function(_, n_idx){ return f_a_n__plate_corner(n_idx, o_layout.n_cnt__plate, n_w, n_d); });
    a_o_object.forEach(function(o_object, n_idx){
        let o_place = o_layout.a_o_place[n_idx];
        Object.assign(o_object, o_place, {
            n_x: a_a_n__corner[o_place.n_plate][0] + o_place.n_x,
            n_y: a_a_n__corner[o_place.n_plate][1] + o_place.n_y
        });
    });
    o_state.a_o_object = a_o_object;
    let b_frame = o_state.n_cnt__plate !== o_layout.n_cnt__plate || o_state.b_frame;
    o_state.n_cnt__plate = o_layout.n_cnt__plate;
    o_state.b_frame = false;
    let a_o_filament = f_a_o_filament();
    o_viewer.f_set_beds(a_a_n__corner, n_w, n_d);
    // the camera takes in all plates when there are more or fewer, or a script was loaded
    if(b_frame && a_a_n__corner.length){
        o_viewer.f_frame(
            [Math.min(...a_a_n__corner.map(function(a){ return a[0]; })), Math.min(...a_a_n__corner.map(function(a){ return a[1]; })), 0],
            [Math.max(...a_a_n__corner.map(function(a){ return a[0]; })) + n_w, Math.max(...a_a_n__corner.map(function(a){ return a[1]; })) + n_d, 20]
        );
    }
    o_viewer.f_set_mesh(a_o_object.flatMap(function(o_object){
        return o_object.o_part.a_o_part.map(function(o_part){
            return { ...o_part, a_n_colour: a_o_filament[o_part.n_filament - 1].a_n_colour, n_x: o_object.n_x, n_y: o_object.n_y, b_turn: o_object.b_turn };
        });
    }));
    // what each plate holds, and its print layers with more than one filament
    el_plates.replaceChildren(...a_a_n__corner.map(function(_, n_plate){
        let a_o = a_o_object.filter(function(o){ return o.n_plate === n_plate; });
        let a_o_layer = a_o.flatMap(function(o){
            return o.o_part.a_o_part.map(function(o_part){ return { n_filament: o_part.n_filament, a_n_u8: o_part.a_n_u8__layer }; });
        });
        let n_cnt__mixed = f_n_cnt__layer_mixed(a_o_layer);
        let n_cnt__change = f_n_cnt__change(a_o_layer);
        let a_s_part = [...new Set(a_o.map(function(o){ return o.s_part; }))].map(function(s_part){
            return `${a_o.filter(function(o){ return o.s_part === s_part; }).length} × ${s_part}`;
        });
        let el_plate = el('button', { className: 'plate quiet', title: 'Show this plate' }, [
            el('b', { textContent: `Plate ${n_plate + 1}` }),
            el('span', { textContent: a_s_part.join(', ') }),
            el('small', {
                className: n_cnt__mixed > 5 ? 'mixed' : '',
                textContent: a_o.some(function(o){ return o.b_too_big; }) ? 'larger than the bed'
                    : `about ${n_cnt__change} filament change${n_cnt__change === 1 ? '' : 's'}, ${n_cnt__mixed} layer${n_cnt__mixed === 1 ? '' : 's'} with more than one filament`
            })
        ]);
        el_plate.addEventListener('click', function(){
            let [n_x, n_y] = a_a_n__corner[n_plate];
            o_viewer.f_frame([n_x, n_y, 0], [n_x + n_w, n_y + n_d, 20]);
        });
        return el_plate;
    }));
    el_download.disabled = !a_o_object.length;
    let n_cnt__part = new Set(a_o_object.map(function(o){ return o.s_part; })).size;
    f_set_status(a_o_object.length
        ? `${a_o_object.length} pieces of ${n_cnt__part} parts on ${o_layout.n_cnt__plate} plates of ${n_w} × ${n_d}.`
        : 'No pieces: set a count above 0.');
    el_echo.textContent = [...new Set(a_o.flatMap(function(o){ return o.a_s_echo; }))].join('\n');
};

// Renders the parts that are counted and not rendered yet, then lays out. b_again: the
// settings changed, every part is rendered anew.
let f_update = async function(b_again = false){
    let n_generation = ++o_state.n_cnt__generation;
    if(b_again){ o_state.o_o__by_part.clear(); }
    el_download.disabled = true;
    let a_s_part = o_state.a_o_piece.filter(function(o){ return o.n_cnt > 0 && !o_state.o_o__by_part.has(o.s_part); }).map(function(o){ return o.s_part; });
    let n_cnt__done = 0;
    for(let s_part of a_s_part){
        let o_promise = f_o_part(s_part);
        o_promise.catch(function(){ if(o_state.o_o__by_part.get(s_part) === o_promise){ o_state.o_o__by_part.delete(s_part); } });
        o_promise.then(function(){
            n_cnt__done++;
            if(n_generation === o_state.n_cnt__generation && n_cnt__done < a_s_part.length){
                f_set_status(`OpenSCAD renders the parts: ${n_cnt__done} of ${a_s_part.length} …`);
            }
        }, function(){});
        o_state.o_o__by_part.set(s_part, o_promise);
    }
    if(a_s_part.length){ f_set_status(`OpenSCAD renders the parts: 0 of ${a_s_part.length} …`); }
    try{
        await f_lay_out(n_generation);
    } catch(o_error){
        if(n_generation === o_state.n_cnt__generation){ f_set_status(o_error.message, true); }
    }
};

let n_timeout = 0;
let f_update_soon = function(b_again){
    clearTimeout(n_timeout);
    n_timeout = setTimeout(function(){ f_update(b_again); }, n_ms__wait);
};

el_download.addEventListener('click', async function(){
    let o_blob = await f_o_blob__3mf(o_state.a_o_object.map(function(o_object){
        return {
            s_name: o_object.s_name, n_plate: o_object.n_plate, n_x: o_object.n_x, n_y: o_object.n_y, b_turn: o_object.b_turn,
            a_o_part: o_object.o_part.a_o_part.map(function(o_part){
                return { s_name: `${o_object.s_part} ${f_a_o_filament()[o_part.n_filament - 1].s_name}`, ...o_part };
            })
        };
    }), f_a_o_filament(), o_state.n_cnt__plate);
    let el_link = el('a', { href: URL.createObjectURL(o_blob), download: `${o_state.s_path.split('/').pop().replace(/\.scad$/, '')}.3mf` });
    document.body.append(el_link);
    el_link.click();
    el_link.remove();
    setTimeout(function(){ URL.revokeObjectURL(el_link.href); }, 10000);
});

// One control for one setting of the script; part and material are the app's.
let f_el__setting = function(o_setting){
    let f_set = function(v){
        o_state.o_v__by_name[o_setting.s_name] = v;
        f_update_soon(true);
    };
    let el_input;
    if(o_setting.s_kind === 'choice'){
        el_input = el('select', {}, o_setting.a_o_option.map(function(o_option){
            return el('option', { value: String(o_option.v), textContent: o_option.s_label, selected: o_option.v === o_setting.v_default });
        }));
        el_input.addEventListener('change', function(){
            f_set(o_setting.a_o_option.find(function(o){ return String(o.v) === el_input.value; }).v);
        });
    } else if(o_setting.s_kind === 'bool'){
        el_input = el('input', { type: 'checkbox', checked: o_setting.v_default });
        el_input.addEventListener('change', function(){ f_set(el_input.checked); });
    } else if(o_setting.s_kind === 'text'){
        el_input = el('input', { type: 'text', value: o_setting.v_default });
        el_input.addEventListener('change', function(){ f_set(el_input.value); });
    } else{
        let b_range = o_setting.n_min !== undefined;
        let el_number = el('input', { type: 'number', step: b_range ? o_setting.n_step : 'any', value: o_setting.v_default });
        let el_range = b_range ? el('input', { type: 'range', min: o_setting.n_min, max: o_setting.n_max, step: o_setting.n_step, value: o_setting.v_default }) : null;
        let f_take = function(el_from){
            let n = Number(el_from.value);
            if(el_from.value === '' || !Number.isFinite(n) || (b_range && (n < o_setting.n_min || n > o_setting.n_max))){ el_from.classList.add('error'); return; }
            el_from.classList.remove('error');
            for(let el_other of [el_number, el_range]){ if(el_other && el_other !== el_from){ el_other.value = el_from.value; } }
            f_set(n);
        };
        el_number.addEventListener('change', function(){ f_take(el_number); });
        el_range?.addEventListener('input', function(){ f_take(el_range); });
        el_input = el('span', { className: 'number' }, el_range ? [el_range, el_number] : [el_number]);
    }
    return el('label', { className: 'setting' }, [
        el('span', { className: 'name', textContent: o_setting.s_name.replace(/_/g, ' ') }),
        el_input,
        o_setting.s_help ? el('small', { textContent: o_setting.s_help }) : ''
    ]);
};

let f_el__pieces = function(b_from_script){
    let a_el__row = o_state.a_o_piece.map(function(o_piece){
        let el_cnt = el('input', { type: 'number', min: 0, max: 99, step: 1, value: o_piece.n_cnt });
        el_cnt.addEventListener('change', function(){
            let n = Number(el_cnt.value);
            if(!Number.isInteger(n) || n < 0 || n > 99){ el_cnt.classList.add('error'); return; }
            el_cnt.classList.remove('error');
            o_piece.n_cnt = n;
            f_update_soon(false);
        });
        let el_name = el('button', { className: 'link', textContent: o_piece.s_part, title: 'Show this piece' });
        el_name.addEventListener('click', function(){
            let o_object = o_state.a_o_object.find(function(o){ return o.s_part === o_piece.s_part; });
            if(!o_object){ return; }
            let n_r = Math.max(o_object.o_part.a_n_size[0], o_object.o_part.a_n_size[1]) / 2;
            o_viewer.f_frame([o_object.n_x - n_r, o_object.n_y - n_r, 0], [o_object.n_x + n_r, o_object.n_y + n_r, o_object.o_part.a_n_size[2]]);
        });
        return el('tr', {}, [el('td', {}, [el_cnt]), el('td', {}, [el_name, el('small', { textContent: o_piece.s_label })])]);
    });
    return el('div', {}, [
        el('table', {}, [el('tbody', {}, a_el__row)]),
        el('p', { className: 'hint', textContent: b_from_script
            ? 'Counts from the script’s pieces: what one print of it needs.'
            : 'The script lists no pieces: its default part once. Set the counts.' })
    ]);
};

let f_load_script = async function(s_path){
    o_state.s_path = s_path;
    el_script.value = s_path;
    f_storage('s_path', s_path);
    history.replaceState(null, '', `#${encodeURI(s_path)}`);
    f_set_status('Reading the script …');
    el_download.disabled = true;
    let n_generation = ++o_state.n_cnt__generation;
    let o_response = await fetch(`/api/setting?s_path=${encodeURIComponent(s_path)}`);
    let o_body = await o_response.json();
    if(n_generation !== o_state.n_cnt__generation){ return; }
    if(!o_response.ok){ f_set_status(o_body.s_message, true); return; }
    o_state.a_o_group = o_body.a_o_group;
    o_state.a_s_material = o_body.a_s_material;
    o_state.a_o_piece = o_body.a_o_piece;
    o_state.o_v__default = {};
    o_state.o_v__by_name = {};
    o_state.o_o__by_part.clear();
    let a_el__group = [];
    o_state.a_o_group.forEach(function(o_group){
        let a_o_setting = o_group.a_o_setting.filter(function(o_setting){
            return o_setting.s_name !== 'part' && !(o_setting.s_name === 'material' && o_state.a_s_material.length);
        });
        for(let o_setting of a_o_setting){
            o_state.o_v__default[o_setting.s_name] = o_setting.v_default;
            o_state.o_v__by_name[o_setting.s_name] = o_setting.v_default;
        }
        if(a_o_setting.length){
            a_el__group.push(el('details', { className: 'card', open: !a_el__group.length }, [el('summary', { textContent: o_group.s_title }), ...a_o_setting.map(f_el__setting)]));
        }
    });
    el_settings.replaceChildren(...a_el__group);
    el_pieces.replaceChildren(f_el__pieces(o_body.b_from_script));
    el_legend.replaceChildren(...f_a_o_filament().map(function(o_filament, n_idx){
        return el('span', {}, [el('i', { style: `background:${o_filament.s_colour}` }), `${n_idx + 1} ${o_filament.s_name}`]);
    }));
    o_state.b_frame = true;
    await f_update(false);
};

let f_el__bed = function(){
    let o_saved = f_storage('o_bed');
    if(o_saved && o_saved.n_w > 0 && o_saved.n_d > 0){ o_state.o_bed = o_saved; }
    let el_select = el('select', {}, [...a_o_bed.map(function(o_bed, n_idx){
        return el('option', { value: String(n_idx), textContent: `${o_bed.s_name}, ${o_bed.n_w} × ${o_bed.n_d}` });
    }), el('option', { value: 'own', textContent: 'Own size' })]);
    let el_w = el('input', { type: 'number', min: 50, max: 1000, value: o_state.o_bed.n_w });
    let el_d = el('input', { type: 'number', min: 50, max: 1000, value: o_state.o_bed.n_d });
    let n_idx = a_o_bed.findIndex(function(o){ return o.s_name === o_state.o_bed.s_name; });
    el_select.value = n_idx < 0 ? 'own' : String(n_idx);
    let f_set = function(o_bed){
        o_state.o_bed = o_bed;
        el_w.value = o_bed.n_w;
        el_d.value = o_bed.n_d;
        f_storage('o_bed', o_bed);
        f_update_soon(false);
    };
    el_select.addEventListener('change', function(){
        if(el_select.value !== 'own'){ f_set(a_o_bed[Number(el_select.value)]); }
    });
    for(let el_input of [el_w, el_d]){
        el_input.addEventListener('change', function(){
            let n_w = Number(el_w.value), n_d = Number(el_d.value);
            if(!(n_w >= 50 && n_d >= 50)){ el_input.classList.add('error'); return; }
            el_input.classList.remove('error');
            el_select.value = 'own';
            f_set({ s_name: 'own', n_w, n_d });
        });
    }
    return el('div', { className: 'bed' }, [
        el('label', {}, ['Bed ', el_select]),
        el('span', { className: 'size' }, [el_w, ' × ', el_d, ' mm']),
        el('p', { className: 'hint', textContent: 'The slicer must use this printer: plates lie as far apart as its bed is large.' })
    ]);
};

let f_start = async function(){
    o_viewer = f_o_viewer(el_canvas);
    let o_body = await (await fetch('/api/script')).json();
    o_state.a_o_script = o_body.a_o_script;
    let a_s_project = [...new Set(o_body.a_o_script.map(function(o){ return o.s_project; }))];
    el_script.replaceChildren(...a_s_project.map(function(s_project){
        return el('optgroup', { label: s_project }, o_body.a_o_script.filter(function(o){ return o.s_project === s_project; }).map(function(o_script){
            return el('option', { value: o_script.s_path, textContent: o_script.s_path.slice(s_project.length + 1) + (o_script.b_material ? '  · multi-material' : '') });
        }));
    }));
    el_script.addEventListener('change', function(){ f_load_script(el_script.value); });
    el_reload.addEventListener('click', function(){ f_load_script(o_state.s_path); });
    let el_tab__pieces = el('button', { className: 'tab on', textContent: 'Pieces & plates' });
    let el_tab__settings = el('button', { className: 'tab', textContent: 'Settings' });
    let el_panel__pieces = el('section', {}, [f_el__bed(), el_pieces, el('h3', { textContent: 'Plates' }), el_plates]);
    let el_panel__settings = el('section', { hidden: true }, [el_settings]);
    let f_tab = function(b_pieces){
        el_tab__pieces.classList.toggle('on', b_pieces);
        el_tab__settings.classList.toggle('on', !b_pieces);
        el_panel__pieces.hidden = !b_pieces;
        el_panel__settings.hidden = b_pieces;
    };
    el_tab__pieces.addEventListener('click', function(){ f_tab(true); });
    el_tab__settings.addEventListener('click', function(){ f_tab(false); });
    document.body.append(
        el('header', {}, [
            el('h1', { textContent: 'SCAD → 3MF' }),
            el_script,
            el_reload,
            el_status,
            el_download
        ]),
        el('div', { className: 'body' }, [
            el('aside', {}, [
                el('nav', {}, [el_tab__pieces, el_tab__settings]),
                el_panel__pieces,
                el_panel__settings,
                el('details', { className: 'messages' }, [el('summary', { textContent: 'OpenSCAD echo' }), el_echo]),
                el('footer', { textContent: `VeryOS - very open source. ${o_body.s_openscad}` })
            ]),
            el('main', {}, [el_canvas, el_legend])
        ])
    );
    let s_hash = decodeURI(location.hash.slice(1));
    let a_s_path = o_body.a_o_script.map(function(o){ return o.s_path; });
    let s_path = [s_hash, f_storage('s_path')].find(function(s){ return a_s_path.includes(s); }) ?? a_s_path[0];
    if(s_path){ await f_load_script(s_path); } else{ f_set_status('No script with a part setting under projects/.', true); }
};

f_start().catch(function(o_error){ document.body.append(el('pre', { className: 'error', textContent: o_error.stack })); });
