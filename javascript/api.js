export  function products_fetcher(){
    let arr=[]
    console.log('hii')
  fetch('./plants.json')

        .then((response) => {
            
            if (!response.ok) {
                
                throw new Error(`HTTP ${response.status}`);
                
            }
            console.log(response)
            
            //  console.log(response.json())
            return response.json()
        })
            .then((data) => {
                console.log(data.plants)
                //just a boonuuuus both return and store   
                localStorage.setItem('plants', JSON.stringify(data.plants))
              return data.plants
           
        })
        .catch((error)=>{
            throw new Error(`Failed to load plants data: ${error.message}`)}
        )
    
        



}



 export async function weatther_getter(city){
    console.log( "coslolede cityyyy :",city)
    console.log("encoded city ", encodeURIComponent(city))
const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
console.log("weather responsee:", res)
if(!res.ok ) throw new error("hoola error")
    const data= await  res.json()
    console.log(data)
    localStorage.setItem('weather',JSON.stringify(data))


}


export async function weatther_getter_2(){
   const response= await  fetch('https://open-meteo.com/en/docs?bounding_box=30.1702,-9.8482,30.6702,-9.3482&hourly=&latitude=30.4202&longitude=-9.5982&location_mode=bounding_box')
   const data= await response.json()
   console.log(data)
}

