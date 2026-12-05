// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// A small WebGL2 view: meshes lit by a key, a fill and a rim light and, when the candles
// burn, by a warm light at each flame; flames drawn glowing, with a halo; lines for the
// beds and the measuring line. Drag turns, the wheel zooms, a right or shift drag moves.
// Built on the viewer of projects/scad_to_3mf_webapp.

// GLSL reserves names with two underscores in a row: the shaders' names have one.
let s_glsl__vertex = `#version 300 es
in vec3 v_pos;
in vec3 v_nor;
uniform mat4 m_view;
uniform mat4 m_proj;
out vec3 v_nor_world;
out vec3 v_pos_world;
void main(){
    v_pos_world = v_pos;
    v_nor_world = v_nor;
    gl_Position = m_proj * m_view * vec4(v_pos, 1.0);
}`;

let s_glsl__fragment = `#version 300 es
precision highp float;
in vec3 v_nor_world;
in vec3 v_pos_world;
uniform vec3 v_colour;
uniform vec3 v_eye;
uniform float n_line;
uniform float n_emit;
uniform float n_spec;
uniform float n_ambient;
uniform int n_cnt_light;
uniform vec3 a_v_light[16];
out vec4 v_out;
void main(){
    if(n_line > 0.5){ v_out = vec4(v_colour, 1.0); return; }
    vec3 v_n = normalize(v_nor_world);
    vec3 v_v = normalize(v_eye - v_pos_world);
    if(dot(v_n, v_v) < 0.0){ v_n = -v_n; }
    vec3 v_key = normalize(vec3(0.55, 0.45, 0.75));
    vec3 v_fill = normalize(vec3(0.2, -0.85, 0.25));
    vec3 v_rim = normalize(vec3(-0.85, 0.3, 0.45));
    float n_diffuse = 0.62 * max(dot(v_n, v_key), 0.0) + 0.22 * max(dot(v_n, v_fill), 0.0) + 0.28 * max(dot(v_n, v_rim), 0.0);
    float n_sky = 0.5 + 0.5 * v_n.z;
    vec3 v_amb = n_ambient * mix(vec3(0.42, 0.40, 0.38), vec3(0.78, 0.80, 0.84), n_sky);
    float n_sh = pow(max(dot(v_n, normalize(v_key + v_v)), 0.0), 40.0) * n_spec;
    vec3 v_warm = vec3(0.0);
    for(int n_it = 0; n_it < 16; n_it++){
        if(n_it >= n_cnt_light){ break; }
        vec3 v_d = a_v_light[n_it] - v_pos_world;
        float n_dist = length(v_d);
        v_warm += vec3(1.0, 0.62, 0.25) * max(dot(v_n, v_d / n_dist), 0.0) * 0.30 / (1.0 + n_dist * n_dist / 9000.0);
    }
    vec3 v_lit = v_colour * (v_amb + vec3(n_diffuse) + v_warm) + vec3(n_sh);
    v_out = vec4(mix(v_lit, v_colour * 1.15 + vec3(0.05), n_emit), 1.0);
}`;

let s_glsl__halo_vertex = `#version 300 es
in vec3 v_centre;
in vec2 v_corner;
uniform mat4 m_view;
uniform mat4 m_proj;
uniform float n_size;
out vec2 v_uv;
void main(){
    vec4 v_p = m_view * vec4(v_centre, 1.0);
    v_p.xy += v_corner * n_size;
    v_uv = v_corner;
    gl_Position = m_proj * v_p;
}`;

let s_glsl__halo_fragment = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec3 v_colour;
out vec4 v_out;
void main(){
    float n_r2 = dot(v_uv, v_uv);
    float n_a = exp(-n_r2 * 6.0) * 0.55 + exp(-n_r2 * 40.0) * 0.6;
    v_out = vec4(v_colour * n_a, 1.0);
}`;

let f_m_perspective = function(n_fov, n_aspect, n_near, n_far){
    let n_f = 1 / Math.tan(n_fov / 2);
    return [n_f / n_aspect, 0, 0, 0, 0, n_f, 0, 0, 0, 0, (n_far + n_near) / (n_near - n_far), -1, 0, 0, 2 * n_far * n_near / (n_near - n_far), 0];
};

// Camera on a sphere around the target, z up.
let f_m_look = function(a_n_eye, a_n_target){
    let f_norm = function(a){ let n = Math.hypot(...a) || 1; return a.map(function(v){ return v / n; }); };
    let f_cross = function(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
    let a_n_z = f_norm(a_n_eye.map(function(v, i){ return v - a_n_target[i]; }));
    let a_n_x = f_norm(f_cross([0, 0, 1], a_n_z));
    let a_n_y = f_cross(a_n_z, a_n_x);
    let f_dot = function(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
    return [a_n_x[0], a_n_y[0], a_n_z[0], 0, a_n_x[1], a_n_y[1], a_n_z[1], 0, a_n_x[2], a_n_y[2], a_n_z[2], 0,
        -f_dot(a_n_x, a_n_eye), -f_dot(a_n_y, a_n_eye), -f_dot(a_n_z, a_n_eye), 1];
};

let f_o_program = function(o_gl, s_vertex, s_fragment){
    let f_compile = function(n_type, s_src){
        let o_shader = o_gl.createShader(n_type);
        o_gl.shaderSource(o_shader, s_src);
        o_gl.compileShader(o_shader);
        if(!o_gl.getShaderParameter(o_shader, o_gl.COMPILE_STATUS)){ throw new Error(o_gl.getShaderInfoLog(o_shader)); }
        return o_shader;
    };
    let o_program = o_gl.createProgram();
    o_gl.attachShader(o_program, f_compile(o_gl.VERTEX_SHADER, s_vertex));
    o_gl.attachShader(o_program, f_compile(o_gl.FRAGMENT_SHADER, s_fragment));
    o_gl.linkProgram(o_program);
    if(!o_gl.getProgramParameter(o_program, o_gl.LINK_STATUS)){ throw new Error(o_gl.getProgramInfoLog(o_program)); }
    return o_program;
};

// A point turned by n_deg about z, then moved by a_n_move.
let f_a_n__placed = function(n_x, n_y, n_z, n_cos, n_sin, a_n_move){
    return [n_x * n_cos - n_y * n_sin + a_n_move[0], n_x * n_sin + n_y * n_cos + a_n_move[1], n_z + a_n_move[2]];
};

// Positions and normals, interleaved, three corners per triangle: flat normals, or the
// mesh's own (a_n_nor) for a smooth surface.
let f_a_n__interleaved = function(o_mesh){
    let { a_n_pos, a_n_idx, a_n_nor } = o_mesh;
    let a_n_move = o_mesh.a_n_move ?? [0, 0, 0];
    let n_cos = Math.cos((o_mesh.n_deg ?? 0) * Math.PI / 180), n_sin = Math.sin((o_mesh.n_deg ?? 0) * Math.PI / 180);
    let a_n_out = new Float32Array(a_n_idx.length * 6);
    for(let n_it = 0; n_it < a_n_idx.length; n_it += 3){
        let a_a_n = [0, 1, 2].map(function(n_corner){
            let n_off = a_n_idx[n_it + n_corner] * 3;
            return f_a_n__placed(a_n_pos[n_off], a_n_pos[n_off + 1], a_n_pos[n_off + 2], n_cos, n_sin, a_n_move);
        });
        let a_n_face = null;
        if(!a_n_nor){
            let a_n_u = a_a_n[1].map(function(v, i){ return v - a_a_n[0][i]; });
            let a_n_v = a_a_n[2].map(function(v, i){ return v - a_a_n[0][i]; });
            a_n_face = [a_n_u[1] * a_n_v[2] - a_n_u[2] * a_n_v[1], a_n_u[2] * a_n_v[0] - a_n_u[0] * a_n_v[2], a_n_u[0] * a_n_v[1] - a_n_u[1] * a_n_v[0]];
            let n_len = Math.hypot(...a_n_face) || 1;
            a_n_face = a_n_face.map(function(v){ return v / n_len; });
        }
        for(let n_corner = 0; n_corner < 3; n_corner++){
            let a_n_n = a_n_face;
            if(!a_n_n){
                let n_off = a_n_idx[n_it + n_corner] * 3;
                a_n_n = [a_n_nor[n_off] * n_cos - a_n_nor[n_off + 1] * n_sin, a_n_nor[n_off] * n_sin + a_n_nor[n_off + 1] * n_cos, a_n_nor[n_off + 2]];
            }
            a_n_out.set([...a_a_n[n_corner], ...a_n_n], (n_it + n_corner) * 6);
        }
    }
    return a_n_out;
};

let o_view__by_name = {
    front: { n_yaw: 0.0, n_pitch: 0.18 },
    side: { n_yaw: Math.PI / 2, n_pitch: 0.18 },
    back: { n_yaw: Math.PI, n_pitch: 0.25 },
    top: { n_yaw: -0.6, n_pitch: 1.35 },
    three_quarter: { n_yaw: -0.75, n_pitch: 0.32 }
};

let f_o_viewer = function(el_canvas){
    let o_gl = el_canvas.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true });
    if(!o_gl){ throw new Error('this browser has no WebGL2'); }
    let o_program = f_o_program(o_gl, s_glsl__vertex, s_glsl__fragment);
    let o_program__halo = f_o_program(o_gl, s_glsl__halo_vertex, s_glsl__halo_fragment);
    let f_o_loc = function(o_prog, a_s_name){
        return Object.fromEntries(a_s_name.map(function(s){ return [s, o_gl.getUniformLocation(o_prog, s)]; }));
    };
    let o_loc = {
        v_pos: o_gl.getAttribLocation(o_program, 'v_pos'),
        v_nor: o_gl.getAttribLocation(o_program, 'v_nor'),
        ...f_o_loc(o_program, ['m_view', 'm_proj', 'v_colour', 'v_eye', 'n_line', 'n_emit', 'n_spec', 'n_ambient', 'n_cnt_light', 'a_v_light'])
    };
    let o_loc__halo = {
        v_centre: o_gl.getAttribLocation(o_program__halo, 'v_centre'),
        v_corner: o_gl.getAttribLocation(o_program__halo, 'v_corner'),
        ...f_o_loc(o_program__halo, ['m_view', 'm_proj', 'n_size', 'v_colour'])
    };
    let a_o_draw = [];
    let a_o_draw__line = [];
    let o_halo = null;
    let a_n_light = new Float32Array(48);
    let n_cnt__light = 0;
    let o_scene = { a_n_background: [0.96, 0.96, 0.95], n_ambient: 1.0 };
    let o_state = { n_yaw: -0.75, n_pitch: 0.32, n_dist: 700, a_n_target: [0, 0, 0] };

    let f_o_buffer = function(a_n){
        let o_buffer = o_gl.createBuffer();
        o_gl.bindBuffer(o_gl.ARRAY_BUFFER, o_buffer);
        o_gl.bufferData(o_gl.ARRAY_BUFFER, a_n, o_gl.STATIC_DRAW);
        return o_buffer;
    };

    let f_a_n__eye = function(){
        return [
            o_state.a_n_target[0] + o_state.n_dist * Math.cos(o_state.n_pitch) * Math.cos(o_state.n_yaw),
            o_state.a_n_target[1] + o_state.n_dist * Math.cos(o_state.n_pitch) * Math.sin(o_state.n_yaw),
            o_state.a_n_target[2] + o_state.n_dist * Math.sin(o_state.n_pitch)
        ];
    };

    let f_draw = function(){
        let n_w = el_canvas.clientWidth, n_h = el_canvas.clientHeight;
        let n_dpr = window.devicePixelRatio || 1;
        if(el_canvas.width !== Math.round(n_w * n_dpr) || el_canvas.height !== Math.round(n_h * n_dpr)){
            el_canvas.width = Math.round(n_w * n_dpr);
            el_canvas.height = Math.round(n_h * n_dpr);
        }
        o_gl.viewport(0, 0, el_canvas.width, el_canvas.height);
        o_gl.clearColor(...o_scene.a_n_background, 1);
        // the halos leave the depth buffer locked, and a locked one is not cleared
        o_gl.depthMask(true);
        o_gl.clear(o_gl.COLOR_BUFFER_BIT | o_gl.DEPTH_BUFFER_BIT);
        o_gl.enable(o_gl.DEPTH_TEST);
        o_gl.disable(o_gl.BLEND);
        let a_n_eye = f_a_n__eye();
        let m_view = f_m_look(a_n_eye, o_state.a_n_target);
        let m_proj = f_m_perspective(0.6, n_w / Math.max(n_h, 1), o_state.n_dist / 50, o_state.n_dist * 10);
        o_gl.useProgram(o_program);
        o_gl.uniformMatrix4fv(o_loc.m_view, false, m_view);
        o_gl.uniformMatrix4fv(o_loc.m_proj, false, m_proj);
        o_gl.uniform3fv(o_loc.v_eye, a_n_eye);
        o_gl.uniform1f(o_loc.n_ambient, o_scene.n_ambient);
        o_gl.uniform1i(o_loc.n_cnt_light, n_cnt__light);
        o_gl.uniform3fv(o_loc.a_v_light, a_n_light);
        for(let o_draw of [...a_o_draw__line, ...a_o_draw]){
            o_gl.uniform3fv(o_loc.v_colour, o_draw.a_n_colour);
            o_gl.uniform1f(o_loc.n_line, o_draw.b_line ? 1 : 0);
            o_gl.uniform1f(o_loc.n_emit, o_draw.n_emit ?? 0);
            o_gl.uniform1f(o_loc.n_spec, o_draw.n_spec ?? 0.15);
            o_gl.bindBuffer(o_gl.ARRAY_BUFFER, o_draw.o_buffer);
            o_gl.enableVertexAttribArray(o_loc.v_pos);
            o_gl.vertexAttribPointer(o_loc.v_pos, 3, o_gl.FLOAT, false, 24, 0);
            o_gl.enableVertexAttribArray(o_loc.v_nor);
            o_gl.vertexAttribPointer(o_loc.v_nor, 3, o_gl.FLOAT, false, 24, 12);
            o_gl.drawArrays(o_draw.b_line ? o_gl.LINES : o_gl.TRIANGLES, 0, o_draw.n_cnt);
        }
        if(o_halo){
            o_gl.useProgram(o_program__halo);
            o_gl.enable(o_gl.BLEND);
            o_gl.blendFunc(o_gl.ONE, o_gl.ONE);
            o_gl.depthMask(false);
            o_gl.uniformMatrix4fv(o_loc__halo.m_view, false, m_view);
            o_gl.uniformMatrix4fv(o_loc__halo.m_proj, false, m_proj);
            o_gl.uniform1f(o_loc__halo.n_size, o_halo.n_size);
            o_gl.uniform3fv(o_loc__halo.v_colour, o_halo.a_n_colour);
            o_gl.bindBuffer(o_gl.ARRAY_BUFFER, o_halo.o_buffer);
            o_gl.enableVertexAttribArray(o_loc__halo.v_centre);
            o_gl.vertexAttribPointer(o_loc__halo.v_centre, 3, o_gl.FLOAT, false, 20, 0);
            o_gl.enableVertexAttribArray(o_loc__halo.v_corner);
            o_gl.vertexAttribPointer(o_loc__halo.v_corner, 2, o_gl.FLOAT, false, 20, 12);
            o_gl.drawArrays(o_gl.TRIANGLES, 0, o_halo.n_cnt);
            o_gl.disableVertexAttribArray(o_loc__halo.v_centre);
            o_gl.disableVertexAttribArray(o_loc__halo.v_corner);
        }
    };

    // a_n_background 0 to 1; n_ambient scales the light that comes from everywhere.
    let f_set_scene = function(o){
        o_scene = { ...o_scene, ...o };
    };

    // a_o_mesh: { a_n_pos, a_n_idx, a_n_nor (smooth, else flat), a_n_colour (0 to 1),
    // n_emit (0 lit to 1 glowing), n_spec, a_n_move, n_deg (turn about z before the move) }.
    let f_set_meshes = function(a_o_mesh){
        for(let o_draw of a_o_draw){ o_gl.deleteBuffer(o_draw.o_buffer); }
        a_o_draw = a_o_mesh.map(function(o_mesh){
            let a_n = f_a_n__interleaved(o_mesh);
            return { o_buffer: f_o_buffer(a_n), n_cnt: a_n.length / 6, a_n_colour: o_mesh.a_n_colour, n_emit: o_mesh.n_emit, n_spec: o_mesh.n_spec };
        });
    };

    // a_o_line: { a_n_pos (two points per line), a_n_colour }.
    let f_set_lines = function(a_o_line){
        for(let o_draw of a_o_draw__line){ o_gl.deleteBuffer(o_draw.o_buffer); }
        a_o_draw__line = a_o_line.map(function(o_line){
            let a_n = new Float32Array(o_line.a_n_pos.length * 2);
            for(let n_it = 0; n_it < o_line.a_n_pos.length / 3; n_it++){
                a_n.set([o_line.a_n_pos[n_it * 3], o_line.a_n_pos[n_it * 3 + 1], o_line.a_n_pos[n_it * 3 + 2], 0, 0, 1], n_it * 6);
            }
            return { o_buffer: f_o_buffer(a_n), n_cnt: a_n.length / 6, a_n_colour: o_line.a_n_colour, b_line: true };
        });
    };

    // The flames: a warm light and a halo of n_size at each of a_a_n__flame.
    let f_set_flames = function(a_a_n__flame, n_size = 30, a_n_colour = [1.0, 0.62, 0.22]){
        if(o_halo){ o_gl.deleteBuffer(o_halo.o_buffer); o_halo = null; }
        n_cnt__light = Math.min(16, a_a_n__flame.length);
        a_n_light.fill(0);
        a_a_n__flame.slice(0, 16).forEach(function(a_n, n_idx){ a_n_light.set(a_n, n_idx * 3); });
        if(!a_a_n__flame.length){ return; }
        let a_n = [];
        for(let a_n_c of a_a_n__flame){
            for(let [n_u, n_v] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]){ a_n.push(...a_n_c, n_u, n_v); }
        }
        o_halo = { o_buffer: f_o_buffer(new Float32Array(a_n)), n_cnt: a_n.length / 5, n_size, a_n_colour };
    };

    // Aims the camera at a box from a_n_lo to a_n_hi, from s_view if given, n_scale times
    // the box's diagonal away.
    let f_frame = function(a_n_lo, a_n_hi, s_view, n_scale = 1.25){
        o_state.a_n_target = a_n_lo.map(function(v, i){ return (v + a_n_hi[i]) / 2; });
        o_state.n_dist = n_scale * Math.hypot(a_n_hi[0] - a_n_lo[0], a_n_hi[1] - a_n_lo[1], a_n_hi[2] - a_n_lo[2]) + 20;
        if(s_view){ Object.assign(o_state, o_view__by_name[s_view]); }
        f_draw();
    };

    let f_view = function(s_view){
        Object.assign(o_state, o_view__by_name[s_view]);
        f_draw();
    };

    let o_drag = null;
    el_canvas.addEventListener('contextmenu', function(o_event){ o_event.preventDefault(); });
    el_canvas.addEventListener('pointerdown', function(o_event){
        o_drag = { n_x: o_event.clientX, n_y: o_event.clientY, b_pan: o_event.button === 2 || o_event.shiftKey };
        el_canvas.setPointerCapture(o_event.pointerId);
    });
    el_canvas.addEventListener('pointermove', function(o_event){
        if(!o_drag){ return; }
        let n_dx = o_event.clientX - o_drag.n_x, n_dy = o_event.clientY - o_drag.n_y;
        o_drag.n_x = o_event.clientX;
        o_drag.n_y = o_event.clientY;
        if(o_drag.b_pan){
            let n_scale = o_state.n_dist / el_canvas.clientHeight * 0.62;
            let n_s = Math.sin(o_state.n_yaw), n_c = Math.cos(o_state.n_yaw);
            o_state.a_n_target[0] += (n_dx * n_s + n_dy * n_c * Math.sin(o_state.n_pitch)) * n_scale;
            o_state.a_n_target[1] += (-n_dx * n_c + n_dy * n_s * Math.sin(o_state.n_pitch)) * n_scale;
            o_state.a_n_target[2] += n_dy * Math.cos(o_state.n_pitch) * n_scale;
        } else{
            o_state.n_yaw -= n_dx * 0.01;
            o_state.n_pitch = Math.max(-1.5, Math.min(1.5, o_state.n_pitch + n_dy * 0.01));
        }
        f_draw();
    });
    el_canvas.addEventListener('pointerup', function(){ o_drag = null; });
    el_canvas.addEventListener('wheel', function(o_event){
        o_event.preventDefault();
        o_state.n_dist *= Math.exp(o_event.deltaY * 0.001);
        f_draw();
    }, { passive: false });
    new ResizeObserver(f_draw).observe(el_canvas);

    return { f_set_scene, f_set_meshes, f_set_lines, f_set_flames, f_frame, f_view, f_draw };
};

export { f_o_viewer, f_a_n__interleaved };
