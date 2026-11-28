// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// deno task start
//
// Serves this folder and renders the parts of any OpenSCAD script in the repo's projects/
// folder, so that the app makes what the script makes:
// GET  /api/script                 the scripts with a `part` choice, by project
// GET  /api/setting?s_path=…       a script's settings, filaments and pieces
// POST /api/mesh { s_path, o_setting, s_part, s_material }
//                                  one part in one material: binary STL in base64 and the
//                                  script's echo lines
// OpenSCAD: $OPENSCAD, else the nightly AppImage in the repo's .gitignored/tools (fast,
// Manifold), else openscad on the PATH.
// Takes an optional port: deno task start 8783

import { join, resolve, relative, sep } from 'node:path';
import { f_a_o_group__from_scad, f_a_s_material, f_a_s_define, f_o_setting__by_name } from './setting.module.js';

let n_port = Number(Deno.args[0] ?? 8782);
let s_path__root = resolve(decodeURI(new URL('.', import.meta.url).pathname));
let s_path__projects = resolve(s_path__root, '..', '..');
let s_path__render = join(s_path__root, '.render');
// folders that hold no current scripts: old versions, published ones, the apps
let o_s_skip = new Set(['archive', '01_published_or_archived', 'node_modules', 'webapp', 'rendered_parts', 'inspiration', 'research']);
let n_cnt__render_max = 4;
let n_cnt__cache_max = 200;
let n_ms__timeout = 600000;
let o_s_type__by_extension = {
    html: 'text/html; charset=utf-8',
    js: 'text/javascript; charset=utf-8',
    css: 'text/css; charset=utf-8',
    png: 'image/png',
    svg: 'image/svg+xml'
};

let f_o_response__json = function(v, n_status = 200){
    return new Response(JSON.stringify(v), {
        status: n_status,
        headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
    });
};

let f_b_runs = async function(s_bin){
    try{
        let o_output = await new Deno.Command(s_bin, { args: ['--version'], stdout: 'piped', stderr: 'piped' }).output();
        return o_output.success;
    } catch(o_error){
        return false;
    }
};

// The OpenSCAD to use and its arguments: Manifold and lazy union where the build has
// them, as the user renders.
let f_o_openscad = async function(){
    let a_s_bin = [
        Deno.env.get('OPENSCAD'),
        join(s_path__projects, '..', '.gitignored', 'tools', 'OpenSCAD-nightly.AppImage'),
        'openscad'
    ].filter(Boolean);
    for(let s_bin of a_s_bin){
        if(!(await f_b_runs(s_bin))){ continue; }
        let o_output = await new Deno.Command(s_bin, { args: ['--help'], stdout: 'piped', stderr: 'piped' }).output();
        let s_help = new TextDecoder().decode(o_output.stdout) + new TextDecoder().decode(o_output.stderr);
        let o_version = await new Deno.Command(s_bin, { args: ['--version'], stdout: 'piped', stderr: 'piped' }).output();
        let s_version = (new TextDecoder().decode(o_version.stdout) + new TextDecoder().decode(o_version.stderr)).trim().split('\n').pop();
        return { s_bin, s_version, a_s_arg: s_help.includes('--backend') ? ['--backend=manifold', '--enable=lazy-union'] : [] };
    }
    throw new Error('no OpenSCAD found: set OPENSCAD to its path');
};

let o_openscad = await f_o_openscad();
await Deno.mkdir(s_path__render, { recursive: true });

// At most n_cnt__render_max OpenSCAD runs at a time, the others wait.
let n_cnt__running = 0;
let a_f__waiting = [];
let f_run_limited = async function(f){
    if(n_cnt__running >= n_cnt__render_max){ await new Promise(function(f_go){ a_f__waiting.push(f_go); }); }
    n_cnt__running++;
    try{
        return await f();
    } finally{
        n_cnt__running--;
        a_f__waiting.shift()?.();
    }
};

let f_s_base64 = function(a_n_u8){
    let a_s = [];
    for(let n_off = 0; n_off < a_n_u8.length; n_off += 0x8000){
        a_s.push(String.fromCharCode.apply(null, a_n_u8.subarray(n_off, n_off + 0x8000)));
    }
    return btoa(a_s.join(''));
};

let b_has_part = function(s_scad){
    return /^part\s*=\s*"[^"]*"\s*;\s*\/\/\s*\[/m.test(s_scad);
};

// Every script under projects/ with a `part` choice, by project folder and name, V9 before V10.
let f_a_o_script = async function(){
    let a_o = [];
    let f_walk = async function(s_dir){
        for await(let o_entry of Deno.readDir(s_dir)){
            if(o_entry.name.startsWith('.') || o_s_skip.has(o_entry.name)){ continue; }
            let s_path = join(s_dir, o_entry.name);
            if(o_entry.isDirectory){ await f_walk(s_path); continue; }
            if(!o_entry.isFile || !o_entry.name.endsWith('.scad')){ continue; }
            let s_scad = await Deno.readTextFile(s_path);
            if(!b_has_part(s_scad)){ continue; }
            let s_rel = relative(s_path__projects, s_path).split(sep).join('/');
            a_o.push({ s_path: s_rel, s_project: s_rel.split('/')[0], b_material: f_a_s_material(f_a_o_group__from_scad(s_scad)).length > 0 });
        }
    };
    await f_walk(s_path__projects);
    return a_o.sort(function(o_a, o_b){ return o_a.s_path.localeCompare(o_b.s_path, 'en', { numeric: true }); });
};

// A script's path from the request, checked: a .scad file inside projects/.
let f_s_path__checked = async function(s_rel){
    if(typeof s_rel !== 'string' || !s_rel.endsWith('.scad') || s_rel.includes('\0') || s_rel.split('/').includes('..')){
        throw new Error('not a script of projects/');
    }
    let s_path = resolve(s_path__projects, s_rel);
    if(!s_path.startsWith(s_path__projects + sep)){ throw new Error('not a script of projects/'); }
    let o_stat = await Deno.stat(s_path).catch(function(){ return null; });
    if(!o_stat?.isFile){ throw new Error(`no script ${s_rel}`); }
    return { s_path, n_ms__modified: o_stat.mtime?.getTime() ?? 0 };
};

let f_o_run = async function(a_s_arg, s_path__out){
    let o_output = await new Deno.Command(o_openscad.s_bin, {
        args: [...o_openscad.a_s_arg, ...a_s_arg],
        stdout: 'piped',
        stderr: 'piped',
        signal: AbortSignal.timeout(n_ms__timeout)
    }).output();
    let s_log = new TextDecoder().decode(o_output.stderr) + new TextDecoder().decode(o_output.stdout);
    let a_n_u8 = null;
    try{
        a_n_u8 = await Deno.readFile(s_path__out);
        await Deno.remove(s_path__out);
    } catch(o_error){
        if(!(o_error instanceof Deno.errors.NotFound)){ throw o_error; }
    }
    return { s_log, a_n_u8 };
};

let f_s_problem = function(s_log){
    return s_log.split('\n').filter(function(s){ return /ERROR|WARNING|assert/i.test(s); }).join(' ') || s_log.slice(-400);
};

// The script's `pieces`, [[part, count], …]: what one print of it needs. Without them,
// the script's default part once and every other part none.
let f_a_o_piece = async function(s_path, a_o_group){
    let o_setting__part = f_o_setting__by_name(a_o_group).part;
    let s_path__out = join(s_path__render, `${crypto.randomUUID()}.echo`);
    let { s_log, a_n_u8 } = await f_run_limited(function(){
        return f_o_run(['-o', s_path__out, '-D', 'part="__pieces__"', '-D', '__pieces__=echo(pieces = pieces) 0', s_path], s_path__out);
    });
    let s_echo = (a_n_u8 ? new TextDecoder().decode(a_n_u8) : '') + s_log;
    let a_s = s_echo.match(/^ECHO: pieces = (\[.*\])$/m);
    let a_a_v = null;
    try{ a_a_v = a_s ? JSON.parse(a_s[1]) : null; } catch(o_error){ a_a_v = null; }
    let o_label__by_part = Object.fromEntries((o_setting__part?.a_o_option ?? []).map(function(o){ return [o.v, o.s_label]; }));
    if(Array.isArray(a_a_v) && a_a_v.every(function(a_v){ return typeof a_v[0] === 'string' && Number.isInteger(a_v[1]) && a_v[0] in o_label__by_part; })){
        return { b_from_script: true, a_o_piece: a_a_v.map(function(a_v){ return { s_part: a_v[0], s_label: o_label__by_part[a_v[0]], n_cnt: a_v[1] }; }) };
    }
    return {
        b_from_script: false,
        a_o_piece: (o_setting__part?.a_o_option ?? []).map(function(o_option){
            return { s_part: o_option.v, s_label: o_option.s_label, n_cnt: o_option.v === o_setting__part.v_default ? 1 : 0 };
        })
    };
};

// A part with nothing in a material gives an empty s_stl.
let f_o_mesh = async function(s_path, a_s_define){
    let s_path__out = join(s_path__render, `${crypto.randomUUID()}.stl`);
    let { s_log, a_n_u8 } = await f_o_run(['--export-format', 'binstl', '-o', s_path__out, ...a_s_define, s_path], s_path__out);
    let a_s_echo = [...s_log.matchAll(/^ECHO: (.*)$/gm)].map(function(a_s){ return a_s[1].replace(/^"(.*)"$/, '$1'); });
    if(!a_n_u8 || a_n_u8.length <= 84){
        if(/top level object is empty|No top level geometry/i.test(s_log)){ return { a_s_echo, s_stl: '' }; }
        throw new Error(`OpenSCAD made no mesh: ${f_s_problem(s_log)}`);
    }
    return { a_s_echo, s_stl: f_s_base64(a_n_u8) };
};

let o_o_mesh__by_key = new Map();
let f_o_mesh__cached = function(s_key, s_path, a_s_define){
    if(!o_o_mesh__by_key.has(s_key)){
        let o_promise = f_run_limited(function(){ return f_o_mesh(s_path, a_s_define); });
        o_promise.catch(function(){ o_o_mesh__by_key.delete(s_key); });
        o_o_mesh__by_key.set(s_key, o_promise);
        if(o_o_mesh__by_key.size > n_cnt__cache_max){ o_o_mesh__by_key.delete(o_o_mesh__by_key.keys().next().value); }
    }
    return o_o_mesh__by_key.get(s_key);
};

let f_o_response__file = async function(s_path__url){
    let s_name = s_path__url === '/' ? 'index.html' : s_path__url.slice(1);
    // only files of this folder, by name, no paths
    if(!/^[\w.-]+$/.test(s_name)){ return new Response('not found', { status: 404 }); }
    let s_type = o_s_type__by_extension[s_name.split('.').pop()];
    if(!s_type){ return new Response('not found', { status: 404 }); }
    try{
        return new Response(await Deno.readFile(join(s_path__root, s_name)), {
            headers: { 'content-type': s_type, 'cache-control': 'no-store' }
        });
    } catch(o_error){
        if(o_error instanceof Deno.errors.NotFound){ return new Response('not found', { status: 404 }); }
        throw o_error;
    }
};

let f_o_request_error = function(s_message){
    let o_error = new Error(s_message);
    o_error.n_status = 400;
    return o_error;
};

Deno.serve({ hostname: '127.0.0.1', port: n_port, onListen: function(){
    console.log(`${o_openscad.s_version} (${o_openscad.s_bin}), http://127.0.0.1:${n_port}/`);
} }, async function(o_request){
    let o_url = new URL(o_request.url);
    try{
        if(o_url.pathname === '/api/script' && o_request.method === 'GET'){
            return f_o_response__json({ a_o_script: await f_a_o_script(), s_openscad: o_openscad.s_version });
        }
        if(o_url.pathname === '/api/setting' && o_request.method === 'GET'){
            let { s_path } = await f_s_path__checked(o_url.searchParams.get('s_path')).catch(function(o_error){ throw f_o_request_error(o_error.message); });
            let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(s_path));
            if(!f_o_setting__by_name(a_o_group).part){ throw f_o_request_error('the script has no part setting'); }
            return f_o_response__json({ a_o_group, a_s_material: f_a_s_material(a_o_group), ...(await f_a_o_piece(s_path, a_o_group)) });
        }
        if(o_url.pathname === '/api/mesh' && o_request.method === 'POST'){
            let s_body = await o_request.text();
            if(s_body.length > 50000){ throw f_o_request_error('request too big'); }
            let o_body = null;
            try{ o_body = JSON.parse(s_body); } catch(o_error){ throw f_o_request_error('the request is no JSON'); }
            let { s_path: s_rel, o_setting, s_part, s_material } = o_body ?? {};
            let { s_path, n_ms__modified } = await f_s_path__checked(s_rel).catch(function(o_error){ throw f_o_request_error(o_error.message); });
            let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(s_path));
            let b_material = f_a_s_material(a_o_group).length > 0;
            if(typeof o_setting !== 'object' || o_setting === null || 'part' in o_setting || (b_material && 'material' in o_setting)){
                throw f_o_request_error('o_setting must be an object without part and the filament');
            }
            if(!b_material && s_material){ throw f_o_request_error('the script has one filament'); }
            let o_v__by_name = { ...o_setting, part: s_part };
            if(s_material){ o_v__by_name.material = s_material; }
            let a_s_define;
            try{
                a_s_define = f_a_s_define(a_o_group, o_v__by_name);
            } catch(o_error){
                throw f_o_request_error(o_error.message);
            }
            // a script saved since is rendered again
            let s_key = JSON.stringify([s_rel, n_ms__modified, o_v__by_name]);
            return f_o_response__json(await f_o_mesh__cached(s_key, s_path, a_s_define));
        }
        if(o_request.method === 'GET'){ return await f_o_response__file(o_url.pathname); }
        return new Response('not found', { status: 404 });
    } catch(o_error){
        if(!o_error.n_status){ console.error(o_error); }
        return f_o_response__json({ s_message: o_error.message }, o_error.n_status ?? 500);
    }
});
