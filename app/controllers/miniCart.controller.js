app.controller("MiniCartCtrl", function($scope, CartService, $timeout) {
    $scope.cartItems = [];
    $scope.subtotal = 0;
    $scope.showMiniCart = false;

    function refreshCart() {
        CartService.loadCart().then(items => {
            $scope.cartItems = items.map(i => ({
                cartItemId: i.cartItemId,
                qty: i.quantity,
                size: i.size || 'N/A',
                color: i.color || 'N/A',
                colorCode: i.colorCode,
                product: {
                    name: i.productName || 'Không tên',
                    price: i.price || 0,
                    image: i.imageUrl || 'assets/img/no-image.png'
                }
            }));

            $scope.subtotal = $scope.cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
            $scope.$applyAsync();
        });
    }

    $scope.removeFromCart = function(index) {
        const cartItemId = $scope.cartItems[index].cartItemId;
        CartService.removeItem(cartItemId).then(refreshCart);
    };

    $scope.count = function() {
        return CartService.getCount();
    };

    $scope.$on("cartUpdated", function() {
        $timeout(refreshCart, 100);
    });

    refreshCart();
});
