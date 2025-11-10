app.service("ProductService", function($http) {

  //test ket noi voi back end
  var baseUrl = 'http://localhost:8080/api/products';

    this.getAllProducts = function() {
        return $http.get(baseUrl);
    };

    this.getProductById = function(id) {
        return $http.get(baseUrl + '/' + id);
    };

    this.createProduct = function(product) {
        return $http.post(baseUrl, product);
    }; 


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
