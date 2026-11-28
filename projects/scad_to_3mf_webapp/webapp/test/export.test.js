// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The 3MF: objects made of parts, each part on its filament, a shared mesh written once,
// each object on its plate, a turned one turned.
import { assert, assertEquals, f_o_s__unzipped, f_o_mesh__box } from './check.js';
import { f_o_blob__3mf } from '../export.module.js';

Deno.test('3MF: a screw of two materials, two copies of a clamp, two plates', async function(){
    let o_pla = f_o_mesh__box([-5, -5, 0], [5, 5, 40]);
    let o_tpu = f_o_mesh__box([-5, -5, 40], [5, 5, 42]);
    let o_clamp = f_o_mesh__box([-10, -5, 0], [10, 5, 16]);
    let a_o_part__clamp = [{ s_name: 'clamp PLA', n_filament: 1, ...o_clamp }];
    let o_blob = await f_o_blob__3mf([
        { s_name: 'screw', n_plate: 0, n_x: 100, n_y: 50, b_turn: false, a_o_part: [{ s_name: 'screw PLA', n_filament: 1, ...o_pla }, { s_name: 'screw TPU', n_filament: 2, ...o_tpu }] },
        { s_name: 'clamp 1', n_plate: 0, n_x: 130, n_y: 50, b_turn: true, a_o_part: a_o_part__clamp },
        { s_name: 'clamp 2', n_plate: 1, n_x: 526, n_y: 50, b_turn: false, a_o_part: a_o_part__clamp }
    ], [{ s_name: 'PLA', s_colour: '#D6D6D0' }, { s_name: 'TPU', s_colour: '#FF8C00' }], 2);
    let o_s = await f_o_s__unzipped(new Uint8Array(await o_blob.arrayBuffer()));
    assertEquals(Object.keys(o_s), ['[Content_Types].xml', '_rels/.rels', '3D/3dmodel.model', 'Metadata/model_settings.config']);
    let s_model = o_s['3D/3dmodel.model'];
    // three meshes: screw PLA, screw TPU and one clamp for both clamps
    assertEquals((s_model.match(/<mesh>/g) ?? []).length, 3);
    assertEquals([...s_model.matchAll(/<object id="(\d+)" name="([^"]+)" type="model"( pid="1" pindex="(\d)")?>/g)].map(function(a){ return [a[1], a[2], a[4] ?? '']; }), [
        ['2', 'screw PLA', '0'], ['3', 'screw TPU', '1'], ['4', 'screw', ''], ['5', 'clamp PLA', '0'], ['6', 'clamp 1', ''], ['7', 'clamp 2', '']
    ]);
    assert(s_model.includes('<item objectid="4" transform="1 0 0 0 1 0 0 0 1 100 50 0" printable="1"/>'));
    assert(s_model.includes('<item objectid="6" transform="0 1 0 -1 0 0 0 0 1 130 50 0" printable="1"/>'));
    assert(s_model.includes('<item objectid="7" transform="1 0 0 0 1 0 0 0 1 526 50 0" printable="1"/>'));
    let s_config = o_s['Metadata/model_settings.config'];
    assertEquals([...s_config.matchAll(/<part id="(\d+)" subtype="normal_part"><metadata key="name" value="([^"]+)"\/>.*?<metadata key="extruder" value="(\d)"\/><\/part>/g)].map(function(a){ return [a[1], a[2], a[3]]; }), [
        ['2', 'screw PLA', '1'], ['3', 'screw TPU', '2'], ['5', 'clamp PLA', '1'], ['5', 'clamp PLA', '1']
    ]);
    assertEquals([...s_config.matchAll(/<plate><metadata key="plater_id" value="(\d)"\/>(.*?)<\/plate>/g)].map(function(a){
        return [a[1], [...a[2].matchAll(/object_id" value="(\d+)"/g)].map(function(a_s){ return a_s[1]; })];
    }), [['1', ['4', '6']], ['2', ['7']]]);
});
