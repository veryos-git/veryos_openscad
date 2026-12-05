// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The server on a port of its own, with the OpenSCAD it finds (or $OPENSCAD): the
// script's settings, the crown's parts in their filaments, and requests it refuses.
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

Deno.test({ name: 'server renders the crown\'s parts', sanitizeResources: false, sanitizeOps: false, fn: async function(){
    let o_process = new Deno.Command(Deno.execPath(), {
        args: ['run', '--allow-all', new URL('../serve.js', import.meta.url).pathname, String(n_port)],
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
        assertEquals(o_setting.a_s_material, ['pla', 'tpu', 'pla_white', 'pla_clear']);

        // fused: the band's TPU is the liner in place; the candle has no TPU
        let o_tpu = await f_o_post({ o_setting: { liner: 'fused' }, s_part: 'band', s_material: 'tpu' });
        assertEquals(o_tpu.n_status, 200);
        assert(f_n_volume(f_o_mesh(o_tpu.o.s_stl)) > 1000, 'the liner');
        assert(o_tpu.o.a_s_echo.some(function(s){ return s.startsWith('crown = ['); }), 'the crown\'s echo');
        let o_none = await f_o_post({ o_setting: { liner: 'fused' }, s_part: 'candle', s_material: 'tpu' });
        assertEquals(o_none.o.s_stl, '');

        // a separate liner stands on the bed
        let o_liner = await f_o_post({ o_setting: { liner: 'separate' }, s_part: 'liner', s_material: 'tpu' });
        let o_mesh = f_o_mesh(o_liner.o.s_stl);
        let n_z0 = Infinity;
        for(let n_off = 2; n_off < o_mesh.a_n_pos.length; n_off += 3){ n_z0 = Math.min(n_z0, o_mesh.a_n_pos[n_off]); }
        assert(Math.abs(n_z0) < 1e-4, `the liner's underside at ${n_z0}`);

        // a candle of 20 × 80: its volume grows with it
        let o_candle = await f_o_post({ o_setting: { candle_d: 20, candle_height: 80 }, s_part: 'candle', s_material: 'pla_white' });
        let n_volume = f_n_volume(f_o_mesh(o_candle.o.s_stl));
        assert(n_volume > 0.8 * Math.PI * 100 * 80 && n_volume < Math.PI * 100 * 80, `candle ${n_volume}`);

        // refused
        assertEquals((await f_o_post({ o_setting: { head_circumference: 2000 }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: { no_such: 1 }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: { part: 'band' }, s_part: 'band', s_material: 'pla' })).n_status, 400);
        assertEquals((await f_o_post({ o_setting: {}, s_part: 'band; import("x")', s_material: 'pla' })).n_status, 400);
        // nothing outside this folder
        assertEquals((await fetch(`${s_url}/%2e%2e%2fdeno.json`)).status, 404);
    } finally{
        o_process.kill();
        await o_process.status;
    }
} });
