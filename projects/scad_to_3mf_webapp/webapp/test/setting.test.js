// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The settings as read from a script: the test's own and the newest video light softbox.
import { assertEquals, assertThrows } from './check.js';
import { f_a_o_group__from_scad, f_o_setting__by_name, f_a_s_material, f_a_s_define } from '../setting.module.js';

let a_o_group = f_a_o_group__from_scad(await Deno.readTextFile(new URL('./fixture_veryos_V1.scad', import.meta.url)));
let o_setting__by_name = f_o_setting__by_name(a_o_group);

Deno.test('groups and settings, nothing from Hidden', function(){
    assertEquals(a_o_group.map(function(o_group){ return o_group.s_title; }), ['View', 'Size']);
    assertEquals(o_setting__by_name.pieces, undefined);
    assertEquals(o_setting__by_name.part.a_o_option.map(function(o){ return [o.v, o.s_label]; }),
        [['cube', 'Cube with a TPU cap'], ['ring', 'Ring'], ['both', 'Both']]);
    assertEquals(f_a_s_material(a_o_group), ['pla', 'tpu']);
    let o_size = o_setting__by_name.size;
    assertEquals([o_size.s_kind, o_size.v_default, o_size.n_min, o_size.n_step, o_size.n_max, o_size.s_help], ['number', 10, 5, 1, 20, 'Edge of the cube.']);
    assertEquals([o_setting__by_name.label.s_kind, o_setting__by_name.round.s_kind, o_setting__by_name.wall.s_kind, o_setting__by_name.wall.n_min], ['text', 'bool', 'number', undefined]);
});

Deno.test('-D arguments, and what is refused', function(){
    assertEquals(f_a_s_define(a_o_group, { part: 'ring', size: 8, round: false, label: 'a"b', wall: 2.25 }),
        ['-D', 'part="ring"', '-D', 'size=8', '-D', 'round=false', '-D', 'label="a\\"b"', '-D', 'wall=2.25']);
    assertThrows(function(){ f_a_s_define(a_o_group, { pieces: 1 }); }, 'no setting pieces');
    assertThrows(function(){ f_a_s_define(a_o_group, { size: 40 }); }, 'from 5 to 20');
    assertThrows(function(){ f_a_s_define(a_o_group, { part: 'cube(1);' }); }, 'one of');
    assertThrows(function(){ f_a_s_define(a_o_group, { size: '6' }); }, 'a number');
    assertThrows(function(){ f_a_s_define(a_o_group, { round: 1 }); }, 'true or false');
});

Deno.test('a material choice that does not start with all or both is a setting, not filaments', function(){
    // ringclick V8 and pucklight lamp V5 engrave the material's name
    let a_o = f_a_o_group__from_scad('/* [View] */\npart = "a"; // [a,b]\n/* [Text] */\nmaterial = "none"; // [none, PLA, PETG]\n');
    assertEquals(f_a_s_material(a_o), []);
    assertEquals(f_a_s_material(f_a_o_group__from_scad('/* [V] */\nmaterial = "both"; // [both,pla,tpu]\n')), ['pla', 'tpu']);
});

Deno.test('the newest softbox: its parts and its two filaments', async function(){
    let o_url__folder = new URL('../../../video_light_softbox/', import.meta.url);
    let a_s_name = [];
    for await(let o_entry of Deno.readDir(o_url__folder)){
        if(/^video_light_softbox_veryos_V\d+\.scad$/.test(o_entry.name)){ a_s_name.push(o_entry.name); }
    }
    a_s_name.sort(function(s_a, s_b){ return s_a.localeCompare(s_b, 'en', { numeric: true }); });
    let a_o = f_a_o_group__from_scad(await Deno.readTextFile(new URL(a_s_name.at(-1), o_url__folder)));
    let o = f_o_setting__by_name(a_o);
    assertEquals(f_a_s_material(a_o), ['pla', 'tpu']);
    assertEquals(o.part.a_o_option.length, 10);
    assertEquals([o.tpu_skin.v_default, o.screw_pad.v_default], [0.6, 2]);
});
