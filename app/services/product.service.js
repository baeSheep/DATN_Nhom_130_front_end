app.service("ProductService", function($http) {
  this.getProducts = function() {
    return $http.get("assets/js/data/products.json");
  };

  this.getProductById = function(id) {
    return $http.get("assets/js/data/products.json").then(function(res) {
      return res.data.find(p => p.id == id);
    });
  };

  this.searchProducts = function(query) {
    return $http.get("assets/js/data/products.json").then(function(res) {
      query = query.toLowerCase();
      return res.data.filter(function(product) {
        return product.name.toLowerCase().includes(query) ||
               product.category.toLowerCase().includes(query) ||
               product.description.toLowerCase().includes(query);
      });
    });
  };
});
