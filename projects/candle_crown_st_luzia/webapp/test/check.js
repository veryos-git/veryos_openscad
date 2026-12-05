// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The checks the tests share, as in the ball joints app's tests: no download needed.

let assert = function(b, s_message = 'assertion failed'){
    if(!b){ throw new Error(s_message); }
};
let assertEquals = function(v_a, v_b, s_message = ''){
    let s_a = JSON.stringify(v_a), s_b = JSON.stringify(v_b);
    if(s_a !== s_b){ throw new Error(`${s_message} ${s_a} is not ${s_b}`); }
};
// f throws an error whose message holds s_part.
let assertThrows = function(f, s_part){
    try{
        f();
    } catch(o_error){
        assert(o_error.message.includes(s_part), `threw “${o_error.message}”, not “${s_part}”`);
        return;
    }
    throw new Error(`did not throw “${s_part}”`);
};

// Reads a zip back: { path: text } of each file, by the central directory.
let f_o_s__unzipped = async function(a_n_u8){
    let o_view = new DataView(a_n_u8.buffer, a_n_u8.byteOffset, a_n_u8.byteLength);
    let n_end = a_n_u8.length - 22;
    while(o_view.getUint32(n_end, true) !== 0x06054b50){ n_end--; }
    let n_cnt = o_view.getUint16(n_end + 10, true);
    let n_off = o_view.getUint32(n_end + 16, true);
    let o_s = {};
    for(let n_it = 0; n_it < n_cnt; n_it++){
        let n_method = o_view.getUint16(n_off + 10, true);
        let n_scl = o_view.getUint32(n_off + 20, true);
        let n_scl__name = o_view.getUint16(n_off + 28, true);
        let n_scl__extra = o_view.getUint16(n_off + 30, true);
        let n_scl__comment = o_view.getUint16(n_off + 32, true);
        let n_off__local = o_view.getUint32(n_off + 42, true);
        let s_path = new TextDecoder().decode(a_n_u8.subarray(n_off + 46, n_off + 46 + n_scl__name));
        let n_off__data = n_off__local + 30 + o_view.getUint16(n_off__local + 26, true) + o_view.getUint16(n_off__local + 28, true);
        let a_n_u8__data = a_n_u8.subarray(n_off__data, n_off__data + n_scl);
        if(n_method === 8){
            let o_stream = new Blob([a_n_u8__data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            a_n_u8__data = new Uint8Array(await new Response(o_stream).arrayBuffer());
        }
        o_s[s_path] = new TextDecoder().decode(a_n_u8__data);
        n_off += 46 + n_scl__name + n_scl__extra + n_scl__comment;
    }
    return o_s;
};

// A box from a_n_lo to a_n_hi as an indexed mesh, outward faces.
let f_o_mesh__box = function(a_n_lo, a_n_hi){
    let a_n_pos = [];
    for(let n_it = 0; n_it < 8; n_it++){
        a_n_pos.push(n_it & 1 ? a_n_hi[0] : a_n_lo[0], n_it & 2 ? a_n_hi[1] : a_n_lo[1], n_it & 4 ? a_n_hi[2] : a_n_lo[2]);
    }
    let a_n_idx = [0, 2, 1, 1, 2, 3, 4, 5, 6, 5, 7, 6, 0, 1, 4, 1, 5, 4, 2, 6, 3, 3, 6, 7, 0, 4, 2, 2, 4, 6, 1, 3, 5, 3, 7, 5];
    return { a_n_pos: new Float32Array(a_n_pos), a_n_idx: new Uint32Array(a_n_idx) };
};

export { assert, assertEquals, assertThrows, f_o_s__unzipped, f_o_mesh__box };
