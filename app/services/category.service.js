app.service('CategoryService', function($http) {
    const baseUrl = 'http://localhost:8080/api';

    this.getCategories = function() {
        return $http.get(`${baseUrl}/categories`);
    };

    this.getSubcategories = function() {
        return $http.get(`${baseUrl}/subcategories`);
    };
});
