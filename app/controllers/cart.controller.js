app.controller("CartCtrl", function($scope, CartService) {
    const vm = this;
    vm.cart = [];
    vm.subtotal = 0;

    function normalizeProduct(item) {
        const product = {
            name: item.productName || 'Không tên',
            price: item.price || 0,
            image: item.imageUrl || 'assets/img/no-image.png',
            variants: item.variants || []
        };

        product.sizes = [...new Set(product.variants.map(v => v.size))];
        product.colors = [...new Set(product.variants.map(v => JSON.stringify({name: v.color, code: v.colorCode})))].map(s => JSON.parse(s));

        return product;
    }

    function updateCart(items) {
        vm.cart = items.map(i => ({
            cartItemId: i.cartItemId,
            qty: i.quantity,
            size: i.size || 'N/A',
            color: i.color || 'N/A',
            colorCode: i.colorCode,
            product: normalizeProduct(i)
        }));

        vm.subtotal = vm.cart.reduce((s, i) => s + i.product.price * i.qty, 0);
        $scope.$applyAsync();
    }

    vm.increaseQty = function(index) {
        const item = vm.cart[index];
        CartService.updateQty(item.cartItemId, item.qty + 1);
    };

    vm.decreaseQty = function(index) {
        const item = vm.cart[index];
        if (item.qty > 1) CartService.updateQty(item.cartItemId, item.qty - 1);
    };

    vm.remove = function(index) {
        const cartItemId = vm.cart[index].cartItemId;
        CartService.removeItem(cartItemId);
    };

    vm.total = function() {
        return vm.cart.reduce((s, i) => s + i.product.price * i.qty, 0);
    };

    // Cập nhật qty khi gõ trực tiếp
        vm.updateQtyFromInput = function(index) {
            const item = vm.cart[index];
            if (item.qty < 1) item.qty = 1;
            CartService.updateQty(item.cartItemId, item.qty);
        };

    $scope.updateSize = function(index, newSize) {
        vm.cart[index].size = newSize;
        const product = vm.cart[index].product;
        const variant = product.variants.find(v => v.size === newSize && v.color === vm.cart[index].color);
        if (variant) vm.cart[index].variantId = variant.variantId;
    };

    $scope.updateColor = function(index, newColor) {
        vm.cart[index].color = newColor;
        const product = vm.cart[index].product;
        const variant = product.variants.find(v => v.color === newColor && v.size === vm.cart[index].size);
        if (variant) vm.cart[index].variantId = variant.variantId;
    };

    // --- Lắng nghe cartUpdated từ service ---
    $scope.$on("cartUpdated", function(event, cart) {
        updateCart(cart);
    });

    // --- Load lần đầu ---
    CartService.loadCart();
});
