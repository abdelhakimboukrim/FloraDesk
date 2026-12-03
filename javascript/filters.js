import { products_render } from "./ui.js"

export function myfilter(array,container){
    const filter_section= document.getElementById('filter')
    filter_section.addEventListener('click',(e)=>{
        // array.forEach(element => {
        //     if(e.target.closest('button').textContent===element.category)   


        // });
        const filtered = array.filter(item=> item.category===e.target.closest('button').textContent)
     products_render(filtered,container)
     document.getElementById('sort').value='Default' 
     

    })
}



 
  export  function sortPlants(array, container) {
const sort_select=document.getElementById('sort')
sort_select.addEventListener('input',(e)=>{
    const type=sort_select.value
 console.log(type)
    const result = [...array]
     
    switch (type) {
        case "AZ":
            result.sort((a, b) => a.name.localeCompare(b.name))
            break
        case "ZA":
            result.sort((a, b) => b.name.localeCompare(a.name))
            break
        case "price_ass":
            result.sort((a, b) => a.price - b.price)
            break
        case "price_diss":
            result.sort((a, b) => b.price - a.price)
            break
        case "quantity_ass":
            result.sort((a, b) => a.quantity - b.quantity)
            break
        case "quantity_diss":
            result.sort((a, b) => b.quantity - a.quantity)
            break
        default :

    

    }
       products_render(result,container)
    
})}
