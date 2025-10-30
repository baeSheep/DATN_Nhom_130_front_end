app.controller("HeaderCtrl", function($scope, $state, CartService) {

    function refreshCart() {
        $scope.cartItems = CartService.getCart();
        $scope.cartCount = CartService.getCount();
        $scope.subtotal = CartService.getSubtotal();
    }

    refreshCart();

    $scope.showMiniCart = false;

    $scope.toggleMiniCart = function() {
        refreshCart();
        $scope.showMiniCart = !$scope.showMiniCart;
    };

    $scope.closeMiniCart = function() {
        $scope.showMiniCart = false;
    };

    $scope.removeFromCart = function(item) {
        CartService.removeItem(item);
        refreshCart();
    };

    $scope.goToCart = function () {
        $scope.showMiniCart = false;
        $state.go('cart');
    };

    $scope.$on('cartUpdated', refreshCart);
});
