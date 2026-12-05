// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The server on a port of its own, with the OpenSCAD it finds (or $OPENSCAD) and a
// folder of its own for saved crowns: the script's settings, the crown's parts in their
// filaments, saving, and requests it refuses.
import { assertEquals, assert } from './check.js';
import { f_o_mesh__from_stl } from '../export.module.js';

let n_port = 18785;
let s_url = `http://127.0.0.1:${n_port}`;

let f_n_volume = function(o_mesh){
    let { a_n_pos: p, a_n_idx: a } = o_mesh;
    let n = 0;
    for(let i = 0; i < a.length; i += 3){
        let [x0, y0, z0, x1, y1, z1, x2, y2, z2] = [a[i], a[i + 1], a[i + 2]].flatMap(function(k){ return [p[3 * k], p[3 * k + 1], p[3 * k + 2]]; });
        n += x0 * (y1 * z2 - z1 * y2) - y0 * (x1 * z2 - z1 * x2) + z0 * (x1 * y2 - y1 * x2);
    }
    return n / 6;
};

let f_o_post = async function(o_body){
    let o_response = await fetch(`${s_url}/api/mesh`, { method: 'POST', body: JSON.stringify(o_body) });
    return { n_status: o_response.status, o: await o_response.json() };
};

let f_o_mesh = function(s_stl){
    return f_o_mesh__from_stl(Uint8Array.from(atob(s_stl), function(s){ return s.charCodeAt(0); }).buffer);
};

let f_o_send = async function(s_method, s_name, o_body, o_header = {}){
    let o_response = await fetch(`${s_url}/api/project/${encodeURIComponent(s_name)}`, {
        method: s_method, headers: o_header, body: o_body === undefined ? undefined : JSON.stringify(o_body)
    });
    return { n_status: o_response.status, o: o_response.status === 204 ? null : await o_response.json() };
};

Deno.test({ name: 'server renders the crown\'s parts and keeps saved crowns', sanitizeResources: false, sanitizeOps: false, fn: async function(){
    let s_path__saved = await Deno.makeTempDir();
    let o_process = new Deno.Command(Deno.execPath(), {
        args: ['run', '--allow-all', new URL('../serve.js', import.meta.url).pathname, String(n_port), s_path__saved],
        stdout: 'piped', stderr: 'inherit'
    }).spawn();
    try{
        // the server prints its line once OpenSCAD is found and it listens
        let o_reader = o_process.stdout.pipeThrough(new TextDecoderStream()).getReader();
        let s_out = '';
        while(!s_out.includes('http://')){ s_out += (await o_reader.read()).value ?? ''; }
        o_reader.releaseLock();

        let o_setting = await (await fetch(`${s_url}/api/setting`)).json();
        assert(/^candle_crown_st_luzia_veryos_V\d+\.scad$/.test(o_setting.s_script), o_setting.s_script);
        assertEquals(o_setting.a_s_material, ['pla', 'tpu']);

        // fused: the band's TPU is the liner in place; the screen has no TPU
        let o_tpu = await f_o_post({ o_setting: { liner: 'fused' }, s_part: 'band', s_material: 'tpu' });
        assertEquals(o_tpu.n_status, 200);
        assert(f_n_volume(f_o_mesh(o_tpu.o.s_stl)) > 1000, 'the liner');
        assert(o_tpu.o.a_s_echo.some(function(s){ return s.startsWith('crown = ['); }), 'the crown\'s echo');
        let o_none = await f_o_post({ o_setting: { liner: 'fused' }, s_part: 'screen', s_material: 'tpu' });
        assertEquals(o_none.o.s_stl, '');

        // a separate liner stands on the bed
        let o_liner = await f_o_post({ o_setting: { liner: 'separate' }, s_part: 'liner', s_material: 'tpu' });
        let o_mesh = f_o_mesh(o_liner.o.s_stl);
        let n_z0 = Infinity;
        for(let n_off = 2; n_off < o_mesh.a_n_pos.length; n_off += 3){ n_z0 = Math.min(n_z0, o_mesh.a_n_pos[n_off]); }
        assert(Math.abs(n_z0) < 1e-4, `the liner's underside at ${n_z0}`);

        // a wax screen, larger with a larger rim; the real candles for the view, 7 of 20 × 80
        let n_screen = f_n_volume(f_o_mesh((await f_o_post({ o_setting: {}, s_part: 'screen', s_material: 'pla' })).o.s_stl));
        let n_screen__large = f_n_volume(f_o_mesh((await f_o_post({ o_setting: { screen_d: 70 }, s_part: 'screen', s_material: 'pla' })).o.s_stl));
        assert(n_screen > 1000 && n_screen__large > n_screen, `screens ${n_screen}, ${n_screen__large}`);
        let o_candles = await f_o_post({ o_setting: { candle_d: 20, candle_height: 80 }, s_part: 'candles', s_material: 'all' });
        let n_volume = f_n_volume(f_o_mesh(o_candles.o.s_stl));
        assert(Math.abs(n_volume - 7 * Math.PI * 100 * 80) < 0.02 * n_volume, `candles ${n_volume}`);

        // refused
        assertEquals((await f_o_post({ o_setting: { head_circumference: 2000 }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: { no_such: 1 }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: { part: 'band' }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: {}, s_part: 'band; import("x")', s_material: 'pla' })).n_status, 400);
        // nothing outside this folder
        assertEquals((await fetch(`${s_url}/%2e%2e%2fdeno.json`)).status, 404);

        // saved crowns: new, listed, again, read, deleted
        let o_crown = { s_printer: 'single', b_tpu: true, b_nest: false, o_setting: { head_circumference: 565, candle_count: 5, front: 'candle' } };
        assertEquals((await f_o_send('GET', '')).n_status, 400);
        let o_new = await f_o_send('POST', 'Anna 2026', o_crown);
        assertEquals(o_new.n_status, 201);
        assertEquals(o_new.o.o_setting, o_crown.o_setting);
        assertEquals((await f_o_send('POST', 'Anna 2026', o_crown)).n_status, 409, 'a name that is taken');
        let s_file = await Deno.readTextFile(`${s_path__saved}/Anna 2026.json`);
        assert(s_file.endsWith('}\n') && JSON.parse(s_file).s_printer === 'single', 'the file');
        let a_o_list = await (await fetch(`${s_url}/api/project`)).json();
        assertEquals(a_o_list.map(function(o){ return o.s_name; }), ['Anna 2026']);
        let o_again = await f_o_send('PUT', 'Anna 2026', { ...o_crown, o_setting: { ...o_crown.o_setting, candle_count: 9 } });
        assertEquals(o_again.n_status, 200);
        assertEquals((await f_o_send('GET', 'Anna 2026')).o.o_setting.candle_count, 9);
        // the same crown, the same bytes
        await f_o_send('PUT', 'Anna 2026', o_again.o);
        let s_file__twice = await Deno.readTextFile(`${s_path__saved}/Anna 2026.json`);
        await f_o_send('PUT', 'Anna 2026', { ...o_again.o, s_name: undefined });
        assertEquals(await Deno.readTextFile(`${s_path__saved}/Anna 2026.json`), s_file__twice);
        // refused: a value out of range, a setting the page sets, no printer, bad names, another site
        assertEquals((await f_o_send('PUT', 'Anna 2026', { ...o_crown, o_setting: { candle_count: 99 } })).n_status, 400);
        assertEquals((await f_o_send('PUT', 'Anna 2026', { ...o_crown, o_setting: { liner: 'none' } })).n_status, 400);
        assertEquals((await f_o_send('POST', 'Ben', { o_setting: {} })).n_status, 400);
        assertEquals((await f_o_send('POST', '../x', o_crown)).n_status, 400);
        assertEquals((await f_o_send('POST', 'nul', o_crown)).n_status, 400);
        assertEquals((await f_o_send('DELETE', 'Anna 2026', undefined, { origin: 'http://evil.example' })).n_status, 403);
        assertEquals((await f_o_send('DELETE', 'Anna 2026')).n_status, 204);
        assertEquals((await f_o_send('GET', 'Anna 2026')).n_status, 404);
        assertEquals([...Deno.readDirSync(s_path__saved)].length, 0, 'nothing left');
    } finally{
        o_process.kill();
        await o_process.status;
        await Deno.remove(s_path__saved, { recursive: true });
    }
} });
