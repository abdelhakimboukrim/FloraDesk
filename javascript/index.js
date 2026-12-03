import { myfilter ,sortPlants } from "./filters.js";
import {products_fetcher , weatther_getter , weatther_getter_2}from "./api.js"
import { products_render } from "./ui.js"


//doom slectionss
const productsBox=document.getElementById('products_box')




const data=JSON.parse(localStorage.getItem('plants'))

products_fetcher()

products_render(data,productsBox)
myfilter(data,productsBox)
sortPlants(data,productsBox)

// weatther_getter("sattat")
weatther_getter_2()