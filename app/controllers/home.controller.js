app.controller('HomeCtrl', function ($scope, ProductService) {
        $scope.getTopProducts = function () {
            ProductService.getProducts().then(res => $scope.products = res.data);
        };
    });