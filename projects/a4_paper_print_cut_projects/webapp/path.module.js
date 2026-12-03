// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
// The lines a knife follows, for every kind of pattern: paths of straight lines and
// arcs, their lengths, parts and boxes, a path as the d of an SVG path, and the logos'
// outlines as dots.

// A path is a list of segments, each starting where the one before ends: a line
// { a_n_p, a_n_q } or an arc { a_n_c, n_r, n_rad__from, n_rad__to } around a_n_c. Angles
// turn from +x to +y, clockwise on the sheet, where y points down.
let f_o_line = function(a_n_p, a_n_q){ return { a_n_p, a_n_q }; };
let f_o_arc = function(a_n_c, n_r, n_rad__from, n_rad__to){ return { a_n_c, n_r, n_rad__from, n_rad__to }; };
let f_n_len = function(o_seg){
    if('n_r' in o_seg){ return o_seg.n_r * Math.abs(o_seg.n_rad__to - o_seg.n_rad__from); }
    return Math.hypot(o_seg.a_n_q[0] - o_seg.a_n_p[0], o_seg.a_n_q[1] - o_seg.a_n_p[1]);
};
let f_n_len__path = function(a_o_seg){
    return a_o_seg.reduce(function(n, o_seg){ return n + f_n_len(o_seg); }, 0);
};
// The point n_s along a segment.
let f_a_n__at = function(o_seg, n_s){
    if('n_r' in o_seg){
        let n_rad = o_seg.n_rad__from + Math.sign(o_seg.n_rad__to - o_seg.n_rad__from) * n_s / o_seg.n_r;
        return [o_seg.a_n_c[0] + o_seg.n_r * Math.cos(n_rad), o_seg.a_n_c[1] + o_seg.n_r * Math.sin(n_rad)];
    }
    let n_t = n_s / f_n_len(o_seg);
    return [o_seg.a_n_p[0] + (o_seg.a_n_q[0] - o_seg.a_n_p[0]) * n_t, o_seg.a_n_p[1] + (o_seg.a_n_q[1] - o_seg.a_n_p[1]) * n_t];
};
let f_a_n__start = function(a_o_seg){ return f_a_n__at(a_o_seg[0], 0); };
let f_a_n__end = function(a_o_seg){ return f_a_n__at(a_o_seg.at(-1), f_n_len(a_o_seg.at(-1))); };
// The direction a segment runs in at n_s.
let f_n_rad__direction = function(o_seg, n_s){
    if('n_r' in o_seg){
        let n_sign = Math.sign(o_seg.n_rad__to - o_seg.n_rad__from);
        return o_seg.n_rad__from + n_sign * (n_s / o_seg.n_r + Math.PI / 2);
    }
    return Math.atan2(o_seg.a_n_q[1] - o_seg.a_n_p[1], o_seg.a_n_q[0] - o_seg.a_n_p[0]);
};
// Whether a path turns a corner from one segment into the next, instead of running on smoothly.
let f_b_corner = function(o_seg, o_seg__next){
    let n_rad = f_n_rad__direction(o_seg__next, 0) - f_n_rad__direction(o_seg, f_n_len(o_seg));
    return Math.abs(Math.sin(n_rad)) > 1e-6 || Math.cos(n_rad) < 0;
};
// The part of a path between two lengths along it.
let f_a_o_seg__part = function(a_o_seg, n_s__from, n_s__to){
    let a_o_seg__part = [];
    let n_s = 0;
    for(let o_seg of a_o_seg){
        let n_len = f_n_len(o_seg);
        let n_from = Math.max(n_s__from - n_s, 0);
        let n_to = Math.min(n_s__to - n_s, n_len);
        if(n_to - n_from > 1e-9){
            if('n_r' in o_seg){
                let n_sign = Math.sign(o_seg.n_rad__to - o_seg.n_rad__from);
                a_o_seg__part.push(f_o_arc(o_seg.a_n_c, o_seg.n_r, o_seg.n_rad__from + n_sign * n_from / o_seg.n_r, o_seg.n_rad__from + n_sign * n_to / o_seg.n_r));
            } else {
                a_o_seg__part.push(f_o_line(f_a_n__at(o_seg, n_from), f_a_n__at(o_seg, n_to)));
            }
        }
        n_s += n_len;
    }
    return a_o_seg__part;
};
// A path without its segments of no length.
let f_a_o_seg__real = function(a_o_seg){
    return a_o_seg.filter(function(o_seg){ return f_n_len(o_seg) > 1e-9; });
};
// A segment turned by quarter turns around 0, 0, clockwise on the sheet, and moved by a_n.
let f_o_seg__moved = function(o_seg, n_turn, a_n){
    let n_cos = [1, 0, -1, 0][n_turn];
    let n_sin = [0, 1, 0, -1][n_turn];
    let f_a_n = function(a_n_p){
        return [a_n[0] + a_n_p[0] * n_cos - a_n_p[1] * n_sin, a_n[1] + a_n_p[0] * n_sin + a_n_p[1] * n_cos];
    };
    if('n_r' in o_seg){
        return f_o_arc(f_a_n(o_seg.a_n_c), o_seg.n_r, o_seg.n_rad__from + n_turn * Math.PI / 2, o_seg.n_rad__to + n_turn * Math.PI / 2);
    }
    return f_o_line(f_a_n(o_seg.a_n_p), f_a_n(o_seg.a_n_q));
};

let f_s_n = function(n){ return String(+n.toFixed(4)); };
let f_s_xy = function(a_n){ return `${f_s_n(a_n[0])} ${f_s_n(a_n[1])}`; };
// A path as the d of an SVG path, moved by a_n__move.
let f_s_d = function(a_o_seg, a_n__move = [0, 0]){
    let f_s_xy__moved = function(a_n){ return f_s_xy([a_n[0] + a_n__move[0], a_n[1] + a_n__move[1]]); };
    return a_o_seg.map(function(o_seg, n_idx){
        let s_start = n_idx === 0 ? `M ${f_s_xy__moved(f_a_n__at(o_seg, 0))} ` : '';
        if('n_r' in o_seg){
            let n_rad = o_seg.n_rad__to - o_seg.n_rad__from;
            return `${s_start}A ${f_s_n(o_seg.n_r)} ${f_s_n(o_seg.n_r)} 0 ${Math.abs(n_rad) > Math.PI ? 1 : 0} ${n_rad > 0 ? 1 : 0} ${f_s_xy__moved(f_a_n__at(o_seg, f_n_len(o_seg)))}`;
        }
        return `${s_start}L ${f_s_xy__moved(o_seg.a_n_q)}`;
    }).join(' ');
};

// The box around paths: left, top, right, bottom; null around none.
let f_a_n__box = function(a_a_o_seg){
    let a_a_n = a_a_o_seg.flat().flatMap(function(o_seg){
        let a_a_n__seg = [f_a_n__at(o_seg, 0), f_a_n__at(o_seg, f_n_len(o_seg))];
        if('n_r' in o_seg){
            // an arc reaches furthest where it runs level or upright
            let n_quarter__to = Math.max(o_seg.n_rad__from, o_seg.n_rad__to) / (Math.PI / 2);
            for(let n_quarter = Math.ceil(Math.min(o_seg.n_rad__from, o_seg.n_rad__to) / (Math.PI / 2)); n_quarter <= n_quarter__to; n_quarter++){
                a_a_n__seg.push([o_seg.a_n_c[0] + o_seg.n_r * [1, 0, -1, 0].at(n_quarter % 4), o_seg.a_n_c[1] + o_seg.n_r * [0, 1, 0, -1].at(n_quarter % 4)]);
            }
        }
        return a_a_n__seg;
    });
    if(!a_a_n.length){ return null; }
    return [0, 1].map(function(n_axis){ return Math.min(...a_a_n.map(function(a_n){ return a_n[n_axis]; })); })
        .concat([0, 1].map(function(n_axis){ return Math.max(...a_a_n.map(function(a_n){ return a_n[n_axis]; })); }));
};

// The logos a pattern can carry, by the names the settings have for them: each the path
// of its one-colour drawing in logo/, as it stands there: veryos_logo.svg,
// tracetrove-logo-solid-black.svg (TraceTrove's logo V3) and
// polyprints-logo-solid-black.svg. A cutter would cut a filled logo out with its
// islands: in a pattern it is dots along its outlines, so that nothing falls out.
let o_o_logo = {
    veryos: { s_name: 'VeryOS', s_d: 'M 7.7528133542 9.1080260785 L 4.6193976626 1.5432914191 L 0 3.4567085809 L 11.5135290962 31.2528266758 L 32.3960002556 31.2528266758 L 43.9095293518 3.4567085809 L 39.2901316892 1.5432914191 L 36.1567159975 9.1080260785 A 15.6264133379 15.6264133379 0 0 0 7.7528133542 9.1080260785 Z M 30.9694268093 21.2528266758 A 10.6264133379 10.6264133379 0 0 0 21.9547646759 5 A 4.0632066689 4.0632066689 0 0 0 21.9547646759 13.1264133379 A 9.0632066689 9.0632066689 0 0 1 30.9694268093 21.2528266758 Z M 12.9401025425 10 A 9.0632066689 9.0632066689 0 0 0 21.9547646759 18.1264133379 A 4.0632066689 4.0632066689 0 0 1 21.9547646759 26.2528266758 A 10.6264133379 10.6264133379 0 0 1 12.9401025425 10 Z' },
    tracetrove: { s_name: 'TraceTrove', s_d: 'M0 -1587.71L164.34 -1492.07A1750.43 1750.43 0 0 1 92.11 1534.53L0 1587.71L-92.11 1534.53A1750.43 1750.43 0 0 1 -164.34 -1492.07L0 -1587.71ZM0 1000A1250.1 1250.1 0 0 0 250 -750A1250.12 1250.12 0 0 1 0 0A1250.12 1250.12 0 0 1 -250 -750A1250.1 1250.1 0 0 0 0 1000Z' },
    polyprints: { s_name: 'PolyPrints', s_d: 'M466.82 3668.47 L1066.82 3668.47 L1066.82 2634.77 L2889.89 178.81 L2889.89 -178.81 L1007.71 -2714.4 L466.82 -2535.59 L466.82 -300 L-466.82 -300 L-466.82 -3668.47 L-1066.82 -3668.47 L-1066.82 -2634.77 L-2889.89 -178.81 L-2889.89 178.81 L-1007.71 2714.4 L-466.82 2535.59 L-466.82 300 L466.82 300ZM-2275.39 0 L-1066.82 -1628.12 L-1066.82 1628.12ZM1066.82 -1628.12 L2275.39 0 L1066.82 1628.12Z' }
};
let n_mm__logo_dash = 1;
let n_mm__logo_gap = 0.6;

// An arc from a_n_p to a_n_q as an SVG path gives it: its radius and the two flags.
let f_o_arc__between = function(a_n_p, a_n_q, n_r, b_large, b_sweep){
    let n_x = (a_n_q[0] - a_n_p[0]) / 2;
    let n_y = (a_n_q[1] - a_n_p[1]) / 2;
    let n_half = Math.hypot(n_x, n_y);
    let n_sign = b_large === b_sweep ? -1 : 1;
    let n_far = n_sign * Math.sqrt(Math.max(0, n_r * n_r - n_half * n_half)) / n_half;
    let a_n_c = [a_n_p[0] + n_x - n_far * n_y, a_n_p[1] + n_y + n_far * n_x];
    let n_rad__from = Math.atan2(a_n_p[1] - a_n_c[1], a_n_p[0] - a_n_c[0]);
    let n_rad__to = Math.atan2(a_n_q[1] - a_n_c[1], a_n_q[0] - a_n_c[0]);
    if(b_sweep && n_rad__to < n_rad__from){ n_rad__to += 2 * Math.PI; }
    if(!b_sweep && n_rad__to > n_rad__from){ n_rad__to -= 2 * Math.PI; }
    return f_o_arc(a_n_c, n_r, n_rad__from, n_rad__to);
};
// A logo's outlines as closed paths, in its drawing's own size, the box around them
// with its top left corner at 0, 0; and that box's width and height. Read from the
// drawing's path once: its M, L, A and Z, each written out.
for(let o_logo of Object.values(o_o_logo)){
    let a_s = o_logo.s_d.match(/[MLAZ]|-?[\d.]+/g);
    let a_a_o_seg = [];
    let a_n__start;
    let a_n_p;
    for(let n_idx = 0; n_idx < a_s.length;){
        let n_number = { M: 2, L: 2, A: 7, Z: 0 }[a_s[n_idx]];
        // where the piece ends: its last two numbers, a Z's where its outline started
        let a_n_q = n_number ? [Number(a_s[n_idx + n_number - 1]), Number(a_s[n_idx + n_number])] : a_n__start;
        if(a_s[n_idx] === 'M'){
            a_n__start = a_n_q;
            a_a_o_seg.push([]);
        } else if(a_s[n_idx] === 'A'){
            a_a_o_seg.at(-1).push(f_o_arc__between(a_n_p, a_n_q, Number(a_s[n_idx + 1]), a_s[n_idx + 4] === '1', a_s[n_idx + 5] === '1'));
        } else {
            a_a_o_seg.at(-1).push(f_o_line(a_n_p, a_n_q));
        }
        a_n_p = a_n_q;
        n_idx += n_number + 1;
    }
    // a Z where an outline has come back to its start already is a piece of no length
    a_a_o_seg = a_a_o_seg.map(f_a_o_seg__real);
    let [n_left, n_top, n_right, n_bottom] = f_a_n__box(a_a_o_seg);
    o_logo.a_a_o_seg = a_a_o_seg.map(function(a_o_seg){
        return a_o_seg.map(function(o_seg){ return f_o_seg__moved(o_seg, 0, [-n_left, -n_top]); });
    });
    o_logo.a_n__size = [n_right - n_left, n_bottom - n_top];
}
// The logos' names as the page shows them, by the names the settings have for them.
let o_s_name__logo = Object.fromEntries(Object.entries(o_o_logo).map(function([s_logo, o_logo]){ return [s_logo, o_logo.s_name]; }));
let f_a_a_o_seg__logo = function(s_logo){ return o_o_logo[s_logo].a_a_o_seg; };
// A logo's width and height where its longer side is n_mm long.
let f_a_n__logo_size = function(s_logo, n_mm){
    let a_n = o_o_logo[s_logo].a_n__size;
    return a_n.map(function(n){ return n * n_mm / Math.max(...a_n); });
};
// A logo's outlines as dots, n_mm__x wide, its top left corner at a_n. b_mirror: left
// for right, to be read from behind.
let f_a_a_o_seg__logo_dot = function(s_logo, a_n, n_mm__x, b_mirror){
    let n_scale = n_mm__x / o_o_logo[s_logo].a_n__size[0];
    let f_a_n = function(a_n__own){
        return [a_n[0] + (b_mirror ? n_mm__x - a_n__own[0] * n_scale : a_n__own[0] * n_scale), a_n[1] + a_n__own[1] * n_scale];
    };
    return f_a_a_o_seg__logo(s_logo).flatMap(function(a_o_seg){
        let a_o_seg__placed = a_o_seg.map(function(o_seg){
            if(!('n_r' in o_seg)){ return f_o_line(f_a_n(o_seg.a_n_p), f_a_n(o_seg.a_n_q)); }
            if(b_mirror){ return f_o_arc(f_a_n(o_seg.a_n_c), o_seg.n_r * n_scale, Math.PI - o_seg.n_rad__from, Math.PI - o_seg.n_rad__to); }
            return f_o_arc(f_a_n(o_seg.a_n_c), o_seg.n_r * n_scale, o_seg.n_rad__from, o_seg.n_rad__to);
        });
        let n_len = f_n_len__path(a_o_seg__placed);
        let n_count = Math.round(n_len / (n_mm__logo_dash + n_mm__logo_gap));
        return Array.from({ length: n_count }, function(_, n_idx){
            let n_s = n_idx * n_len / n_count + n_mm__logo_gap / 2;
            return f_a_o_seg__part(a_o_seg__placed, n_s, n_s + n_mm__logo_dash);
        });
    });
};

export {
    f_o_line, f_o_arc, f_n_len, f_n_len__path, f_a_n__at, f_a_n__start, f_a_n__end, f_b_corner, f_a_o_seg__part, f_a_o_seg__real, f_o_seg__moved,
    f_s_n, f_s_d, f_a_n__box, o_s_name__logo, f_a_a_o_seg__logo, f_a_n__logo_size, f_a_a_o_seg__logo_dot
};
