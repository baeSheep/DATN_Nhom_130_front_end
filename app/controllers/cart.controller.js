app.controller("CartCtrl", function(CartService, $scope) {
    var vm = this;
    vm.cart = CartService.getCart();

    vm.total = function() {
        return CartService.getTotal();
    };

    $scope.updateColor = function(index, color) {
        vm.cart[index].color = color;
        CartService.updateCart(vm.cart);
    };

    vm.remove = function(index) {
        CartService.removeItem(index);
    };

    vm.increaseQty = function(index) {
        vm.cart[index].qty++;
    };

    vm.decreaseQty = function(index) {
        if (vm.cart[index].qty > 1) vm.cart[index].qty--;
    };
});
