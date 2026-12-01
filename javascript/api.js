export  function products_fetcher(){
    let arr=[]
    console.log('hii')
  fetch('../plants.json')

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
