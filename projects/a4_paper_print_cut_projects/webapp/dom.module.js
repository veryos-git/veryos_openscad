// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
import { o_s_name__logo } from './path.module.js';

let el = function(s_tag, o_prop = {}, a_el__child = []){
    let el_new = document.createElement(s_tag);
    Object.assign(el_new, o_prop);
    for(let el_child of a_el__child){ el_new.append(el_child); }
    return el_new;
};

// What a field that chooses a pattern's logo offers: none, or one of path.module.js's.
let s_html__logo_option = '<option value="none">None</option>'
    + Object.entries(o_s_name__logo).map(function([s_logo, s_name]){ return `<option value="${s_logo}">${s_name}</option>`; }).join('');

export { el, s_html__logo_option };
