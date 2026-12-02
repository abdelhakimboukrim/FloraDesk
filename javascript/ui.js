export function products_render(array,container) {
    array.forEach(element => {
        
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
        <hr class="border-slate-600 border-2">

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