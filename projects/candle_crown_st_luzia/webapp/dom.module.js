// Copyright (C) [Jonas Immanuel Frey] - Licensed under GPL
let el = function(s_tag, o_prop = {}, a_el__child = []){
    let el_new = document.createElement(s_tag);
    for(let [s_key, v] of Object.entries(o_prop)){
        if(s_key === 'style'){ el_new.setAttribute('style', v); } else{ el_new[s_key] = v; }
    }
    for(let el_child of a_el__child){ el_new.append(el_child); }
    return el_new;
};

export { el };
