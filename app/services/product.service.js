app.service("ProductService", function($http) {

  // URL của backend Spring Boot
  const API_BASE = "http://localhost:8080/api/products";

  // Lấy tất cả sản phẩm từ backend
  this.getAllProducts = function() {
    return $http.get(API_BASE);
  };

  // Lấy sản phẩm theo ID
 this.getProductById = function(id) {
    return $http.get(`${API_BASE}/${id}`)
      .then(function(response) {
        return response.data; // phải return data
      });
  };
  // Tạo mới sản phẩm (nếu có trang admin thêm sản phẩm)
  this.createProduct = function(product) {
    return $http.post(API_BASE, product);
  };

});
