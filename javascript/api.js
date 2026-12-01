function products_fetcher(url){
  fetch('./plants.json')
        .then((response) => {
            if (!response.ok) {
                localStorage.setItem('products', JSON.stringify([]))
                throw new Error(`HTTP ${response.status}`);

            }

}