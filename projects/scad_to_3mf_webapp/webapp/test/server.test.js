// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The server on a port of its own, with the OpenSCAD it finds (or $OPENSCAD): the list of
// scripts, a script's settings and pieces, parts in each material, and requests it refuses.
import { assertEquals, assert } from './check.js';
import { f_o_mesh__from_stl } from '../export.module.js';

let n_port = 18782;
let s_url = `http://127.0.0.1:${n_port}`;
let s_path__fixture = 'scad_to_3mf_webapp/webapp/test/fixture_veryos_V1.scad';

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

Deno.test({ name: 'server lists scripts and renders parts', sanitizeResources: false, sanitizeOps: false, fn: async function(){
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

        let o_list = await (await fetch(`${s_url}/api/script`)).json();
        assert(o_list.s_openscad.startsWith('OpenSCAD version'));
        let a_s_path = o_list.a_o_script.map(function(o){ return o.s_path; });
        // the softbox's newest version only, the others are in its archive/
        let a_o_softbox = o_list.a_o_script.filter(function(o){ return /^video_light_softbox\/video_light_softbox_veryos_V\d+\.scad$/.test(o.s_path); });
        assertEquals(a_o_softbox.length, 1, 'one softbox version listed');
        assert(a_o_softbox[0].b_material, 'the softbox has materials');
        assert(!a_s_path.some(function(s){ return /\/archive\/|^01_published|\/webapp\//.test(s); }), 'archive, published and apps left out');
        let o_ringclick = o_list.a_o_script.find(function(o){ return o.s_path === 'RGBW_pucklight_holder_ringclick/RGBW_pucklight_holder_ringclickV8.scad'; });
        if(o_ringclick){ assertEquals(o_ringclick.b_material, false, 'an engraved material text is no filament'); }

        let o_setting = await (await fetch(`${s_url}/api/setting?s_path=${encodeURIComponent(s_path__fixture)}`)).json();
        assertEquals(o_setting.a_s_material, ['pla', 'tpu']);
        assertEquals(o_setting.b_from_script, true);
        assertEquals(o_setting.a_o_piece, [{ s_part: 'cube', s_label: 'Cube with a TPU cap', n_cnt: 2 }, { s_part: 'ring', s_label: 'Ring', n_cnt: 1 }]);

        let o_cube = await f_o_post({ s_path: s_path__fixture, o_setting: { size: 12 }, s_part: 'cube', s_material: 'pla' });
        assertEquals(o_cube.n_status, 200);
        assert(Math.abs(f_n_volume(f_o_mesh(o_cube.o.s_stl)) - 1728) < 0.01, 'PLA cube');
        assert(o_cube.o.a_s_echo.includes('size 12'), 'echo');
        let o_cap = await f_o_post({ s_path: s_path__fixture, o_setting: {}, s_part: 'cube', s_material: 'tpu' });
        assert(Math.abs(f_n_volume(f_o_mesh(o_cap.o.s_stl)) - 100) < 0.01, 'TPU cap');
        let o_empty = await f_o_post({ s_path: s_path__fixture, o_setting: {}, s_part: 'ring', s_material: 'tpu' });
        assertEquals([o_empty.n_status, o_empty.o.s_stl], [200, '']);

        for(let o_body of [
            { s_path: s_path__fixture, o_setting: { part: 'ring' }, s_part: 'cube', s_material: 'pla' },
            { s_path: s_path__fixture, o_setting: { size: 99 }, s_part: 'cube', s_material: 'pla' },
            { s_path: s_path__fixture, o_setting: {}, s_part: 'cube', s_material: 'gold' },
            { s_path: s_path__fixture, o_setting: { 'x=1;y': 2 }, s_part: 'cube', s_material: 'pla' },
            { s_path: '../render_parts.py', o_setting: {}, s_part: 'cube', s_material: 'pla' },
            { s_path: 'scad_to_3mf_webapp/../../x.scad', o_setting: {}, s_part: 'cube', s_material: 'pla' },
            { s_path: '/etc/x.scad', o_setting: {}, s_part: 'cube', s_material: 'pla' }
        ]){
            assertEquals((await f_o_post(o_body)).n_status, 400, JSON.stringify(o_body));
        }
        assertEquals((await fetch(`${s_url}/api/setting?s_path=..%2Frender_parts.py`)).status, 400);
        // only files of webapp/ by name
        assertEquals((await (await fetch(`${s_url}/%2e%2e/deno.json`)).text()), 'not found');
        assertEquals((await fetch(`${s_url}/index.html`)).status, 200);
    } finally{
        o_process.kill();
        await o_process.status;
    }
} });
