// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// deno task start
//
// Serves this folder and renders the crown with the project's newest script,
// candle_crown_st_luzia_veryos_V<n>.scad, so that the app makes what the script makes:
// GET  /api/setting                the script's name, settings and filaments
// POST /api/mesh { o_setting, s_part, s_material }
//                                  one part in one material: binary STL in base64 and the
//                                  script's echo lines
// GET  /api/project                the saved crowns, each with its name
// GET, POST, PUT, DELETE /api/project/<name>
//                                  read one, save a new one, save it again, delete it
// A saved crown is project/<name>.json: the settings, the printer and the liner switch,
// as in the paper print and cut app, for git to track or not.
// OpenSCAD: $OPENSCAD, else the nightly AppImage in the repo's .gitignored/tools (fast,
// Manifold), else openscad on the PATH. Taken from projects/scad_to_3mf_webapp.
// Takes an optional port and folder for the saved crowns: deno task start 8785 /tmp/saved

import { join, resolve } from 'node:path';
import { f_a_o_group__from_scad, f_a_s_material, f_a_s_define, f_o_setting__by_name, f_o_checked } from './setting.module.js';

let n_port = Number(Deno.args[0] ?? 8784);
let s_path__root = resolve(decodeURI(new URL('.', import.meta.url).pathname));
let s_path__project = resolve(s_path__root, '..');
let s_path__render = join(s_path__root, '.render');
let s_path__saved = resolve(Deno.args[1] ?? join(s_path__root, 'project'));
// A saved crown's name is its file's name, so it must not be able to leave project/.
let o_regex__name = /^[\p{L}\p{N}_](?:[\p{L}\p{N} _-]{0,62}[\p{L}\p{N}_-])?$/u;
// Names Windows keeps for its devices, with any ending: no new crown gets one.
let o_regex__name__windows = /^(con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³])$/iu;
let a_s_printer = ['toolchanger', 'single'];
let n_scl__body_max = 100000;
let n_cnt__render_max = 4;
let n_cnt__cache_max = 300;
let n_ms__timeout = 300000;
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
        join(s_path__project, '..', '..', '.gitignored', 'tools', 'OpenSCAD-nightly.AppImage'),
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

// The project's newest script: V10 after V9.
let f_s_script = async function(){
    let a_s = [];
    for await(let o_entry of Deno.readDir(s_path__project)){
        if(o_entry.isFile && /^candle_crown_st_luzia_veryos_V\d+\.scad$/.test(o_entry.name)){ a_s.push(o_entry.name); }
    }
    if(!a_s.length){ throw new Error(`no candle_crown_st_luzia_veryos_V<n>.scad in ${s_path__project}`); }
    return a_s.sort(function(s_a, s_b){ return s_a.localeCompare(s_b, 'en', { numeric: true }); }).pop();
};

let o_openscad = await f_o_openscad();
await Deno.mkdir(s_path__render, { recursive: true });
await Deno.mkdir(s_path__saved, { recursive: true });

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

let f_s_problem = function(s_log){
    return s_log.split('\n').filter(function(s){ return /ERROR|WARNING|assert/i.test(s); }).join(' ') || s_log.slice(-400);
};

// A part with nothing in a material gives an empty s_stl.
let f_o_mesh = async function(s_path, a_s_define){
    let s_path__out = join(s_path__render, `${crypto.randomUUID()}.stl`);
    let o_output = await new Deno.Command(o_openscad.s_bin, {
        args: [...o_openscad.a_s_arg, '--export-format', 'binstl', '-o', s_path__out, ...a_s_define, s_path],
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

let f_o_request_error = function(s_message, n_status = 400){
    let o_error = new Error(s_message);
    o_error.n_status = n_status;
    return o_error;
};

let f_s_path__saved = function(s_name){
    return join(s_path__saved, `${s_name}.json`);
};

// The crown a request brings, checked against the script's settings, its keys in a
// fixed order: the same crown makes the same bytes, so saving it again leaves git clean.
let f_o_crown__sent = async function(o_request){
    let s_body = await o_request.text();
    if(s_body.length > n_scl__body_max){ throw f_o_request_error('That is too much data for one crown.', 413); }
    let o_body = null;
    try{ o_body = JSON.parse(s_body); } catch(o_error){ throw f_o_request_error('Expected JSON.'); }
    if(o_body === null || typeof o_body !== 'object' || !o_body.o_setting || typeof o_body.o_setting !== 'object' || Array.isArray(o_body.o_setting)){
        throw f_o_request_error('The settings are missing.');
    }
    if(!a_s_printer.includes(o_body.s_printer) || typeof o_body.b_tpu !== 'boolean' || typeof o_body.b_nest !== 'boolean'){
        throw f_o_request_error('Printer, liner or plate choice is missing.');
    }
    let s_script = await f_s_script();
    let o_setting__by_name = f_o_setting__by_name(f_a_o_group__from_scad(await Deno.readTextFile(join(s_path__project, s_script))));
    let o_setting = {};
    for(let [s_name, v] of Object.entries(o_body.o_setting)){
        if(!o_setting__by_name[s_name] || ['part', 'material', 'liner'].includes(s_name)){ throw f_o_request_error(`${s_script} has no setting ${s_name} to save.`); }
        let o_checked = f_o_checked(o_setting__by_name[s_name], v);
        if(o_checked.s_error){ throw f_o_request_error(o_checked.s_error); }
        o_setting[s_name] = v;
    }
    return { s_script, s_printer: o_body.s_printer, b_tpu: o_body.b_tpu, b_nest: o_body.b_nest, o_setting };
};

let f_o_crown__saved = async function(s_name){
    return { s_name, ...JSON.parse(await Deno.readTextFile(f_s_path__saved(s_name))) };
};

let f_write_crown = async function(s_name, o_crown){
    let s_path = f_s_path__saved(s_name);
    await Deno.writeTextFile(`${s_path}.tmp`, JSON.stringify(o_crown, null, 2) + '\n');
    await Deno.rename(`${s_path}.tmp`, s_path);
};

// This server writes and deletes here, so other sites must not be able to use it from
// your browser.
let f_b_from_this_app = function(o_request){
    let s_host = o_request.headers.get('host');
    if(s_host !== `127.0.0.1:${n_port}` && s_host !== `localhost:${n_port}`){ return false; }
    let s_origin = o_request.headers.get('origin');
    return !s_origin || s_origin === `http://${s_host}`;
};

let f_o_response__saved = async function(o_request, s_path__url){
    if(!f_b_from_this_app(o_request)){ throw f_o_request_error('Only the app itself can use this.', 403); }
    if(s_path__url === '/api/project'){
        if(o_request.method !== 'GET'){ throw f_o_request_error('Use GET.', 405); }
        let a_o = [];
        for await(let o_entry of Deno.readDir(s_path__saved)){
            if(!o_entry.isFile || !o_entry.name.endsWith('.json') || !o_regex__name.test(o_entry.name.slice(0, -5))){ continue; }
            try{
                a_o.push(await f_o_crown__saved(o_entry.name.slice(0, -5)));
            } catch(o_error){
                // a file that is no JSON is no crown
                if(!(o_error instanceof SyntaxError)){ throw o_error; }
            }
        }
        return f_o_response__json(a_o.sort(function(o_a, o_b){ return o_a.s_name.localeCompare(o_b.s_name); }));
    }
    let s_name;
    try{ s_name = decodeURIComponent(s_path__url.slice('/api/project/'.length)); } catch(o_error){ throw f_o_request_error('That is no name.'); }
    if(!o_regex__name.test(s_name)){ throw f_o_request_error(`“${s_name}” is not a valid name: use letters, digits, spaces, _ and -, 64 at most.`); }
    let s_path = f_s_path__saved(s_name);
    if(o_request.method === 'POST'){
        if(o_regex__name__windows.test(s_name)){ throw f_o_request_error(`“${s_name}” is a name Windows keeps for a device: choose another.`); }
        let o_crown = await f_o_crown__sent(o_request);
        try{
            await (await Deno.open(s_path, { write: true, createNew: true })).close();
        } catch(o_error){
            if(o_error instanceof Deno.errors.AlreadyExists){ throw f_o_request_error(`A crown “${s_name}” is saved already: choose another name.`, 409); }
            throw o_error;
        }
        await f_write_crown(s_name, o_crown);
        return f_o_response__json({ s_name, ...o_crown }, 201);
    }
    let b_there = await Deno.stat(s_path).then(function(o){ return o.isFile; }, function(){ return false; });
    if(!b_there){ throw f_o_request_error(`The crown “${s_name}” is not saved any more.`, 404); }
    if(o_request.method === 'GET'){ return f_o_response__json(await f_o_crown__saved(s_name)); }
    if(o_request.method === 'PUT'){
        let o_crown = await f_o_crown__sent(o_request);
        await f_write_crown(s_name, o_crown);
        return f_o_response__json({ s_name, ...o_crown });
    }
    if(o_request.method === 'DELETE'){
        await Deno.remove(s_path);
        return new Response(null, { status: 204 });
    }
    throw f_o_request_error('Use GET, POST, PUT or DELETE.', 405);
};

Deno.serve({ hostname: '127.0.0.1', port: n_port, onListen: function(){
    console.log(`${o_openscad.s_version} (${o_openscad.s_bin}), http://127.0.0.1:${n_port}/`);
} }, async function(o_request){
    let o_url = new URL(o_request.url);
    try{
        if(o_url.pathname === '/api/project' || o_url.pathname.startsWith('/api/project/')){
            return await f_o_response__saved(o_request, o_url.pathname);
        }
        if(o_url.pathname === '/api/setting' && o_request.method === 'GET'){
            let s_script = await f_s_script();
            let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(join(s_path__project, s_script)));
            return f_o_response__json({ s_script, s_openscad: o_openscad.s_version, a_o_group, a_s_material: f_a_s_material(a_o_group) });
        }
        if(o_url.pathname === '/api/mesh' && o_request.method === 'POST'){
            let s_body = await o_request.text();
            if(s_body.length > 50000){ throw f_o_request_error('request too big'); }
            let o_body = null;
            try{ o_body = JSON.parse(s_body); } catch(o_error){ throw f_o_request_error('the request is no JSON'); }
            let { o_setting, s_part, s_material } = o_body ?? {};
            let s_script = await f_s_script();
            let s_path = join(s_path__project, s_script);
            let n_ms__modified = (await Deno.stat(s_path)).mtime?.getTime() ?? 0;
            let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(s_path));
            if(typeof o_setting !== 'object' || o_setting === null || 'part' in o_setting || 'material' in o_setting){
                throw f_o_request_error('o_setting must be an object without part and material');
            }
            let a_s_define;
            try{
                a_s_define = f_a_s_define(a_o_group, { ...o_setting, part: s_part, material: s_material });
            } catch(o_error){
                throw f_o_request_error(o_error.message);
            }
            // a script saved since is rendered again
            let s_key = JSON.stringify([s_script, n_ms__modified, o_setting, s_part, s_material]);
            return f_o_response__json(await f_o_mesh__cached(s_key, s_path, a_s_define));
        }
        if(o_request.method === 'GET'){ return await f_o_response__file(o_url.pathname); }
        return new Response('not found', { status: 404 });
    } catch(o_error){
        if(!o_error.n_status){ console.error(o_error); }
        return f_o_response__json({ s_message: o_error.message }, o_error.n_status ?? 500);
    }
});
