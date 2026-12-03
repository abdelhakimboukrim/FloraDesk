import { myfilter } from "./filters.js";

export function products_render(array,container) {
    container.innerHTML=''
    const filter_section= document.getElementById('filter')
  
    const category_array=Array.from(
  filter_section.querySelectorAll('button'), 
  button => button.textContent.trim() || []
);
    array.forEach(element => {
     if(!category_array.includes(element.category) ){
         console.log(category_array)
        const category_button=document.createElement('button')
        category_button.textContent=element.category
        category_button.className='border border-black rounded-xl m-3 p-2 font-semibold  hover:bg-slate-300'
        filter_section.appendChild(category_button)
        category_array.push(element.category)
     }

        const article = document.createElement('article');
        article.className = 'product'
        article.setAttribute('id', element.id)
        article.innerHTML = `
      

        <img src="${element.image}" class=" w-full h-1/2 object-cover object-center rounded-xl">
        <h3>${element.name}</h3>
        <h5>${element.scientificName}</h5>
        <div>
        <span>${element.category}</span><span>${element.exposition}</span> <span>${element.watering} watering </span>
        </div>
        <hr class="border-slate-600 border-2 ">  

        <div class="flex justify-between">
        <div>
        <p>En stock</p>
        <p>${element.quantity} unités</p>
        </div>

         <div>
        <p>Prix unitaire</p>
        <p>${element.price} DH</p>
        </div>
        
        </div>
        
       

        <div class="flex>
        <button class="modify_btn">Modifier<button>
         <button class="delete_btn">Supprimer<button>
        </div>
      `
     container.appendChild(article)
     
    });

}
// export  function filter_builder(){

export function modal_hundler(){
const modal=document.getElementById('modal')
const close_btn=document.getElementById('close_button')
const add_btn= document.getElementById('add_product')
const form=document.getElementById('add_form') 


add_btn.addEventListener('click', (e) => {

//    loadDemoData()
// console.log("yay")


modal.showModal()

close_btn.addEventListener('click', (e) => {

   modal.close()})

})}