import { products_render } from "./ui.js"

export function myfilter(array,container){
    const filter_section= document.getElementById('filter')
    filter_section.addEventListener('click',(e)=>{
        // array.forEach(element => {
        //     if(e.target.closest('button').textContent===element.category)   

        // });
        const filtered = array.filter(item=> item.category===e.target.closest('button').textContent)
     products_render(filtered,container)
    })
}