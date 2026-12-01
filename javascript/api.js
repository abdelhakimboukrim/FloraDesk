export  function products_fetcher(){
    let arr=[]
    console.log('hii')
  fetch('../plants.json')

        .then((response) => {
            
            if (!response.ok) {
                
                throw new Error(`HTTP ${response.status}`);
                
            }
            return response.json()
        })
            .then((data) => {
                console.log(data.plants)
              return data.plants
            // localStorage.setItem('plants', JSON.stringify(data))
        })
        .catch(error=>{
            throw new Error(`Failed to load demo data: ${error.message}`)}
        )
        



}