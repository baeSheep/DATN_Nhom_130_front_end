app.controller("CartCtrl", function($scope, CartService, $timeout) {
    const vm = this;
    vm.cart = [];
    vm.subtotal = 0;

    // --- Chuẩn hóa product variants thành sizes/colors ---
    function normalizeProduct(item) {
        const product = {
            name: item.productName || 'Không tên',
            price: item.price || 0,
            image: item.imageUrl || 'assets/img/no-image.png',
            variants: item.variants || []
        };

        // Lấy danh sách size duy nhất
        product.sizes = [...new Set(product.variants.map(v => v.size))];

        // Lấy danh sách color duy nhất
        product.colors = [...new Set(product.variants.map(v => JSON.stringify({name: v.color, code: v.colorCode})))].map(s => JSON.parse(s));

        return product;
    }

    function load() {
        CartService.loadCart().then(items => {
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
        });
    }

    // --- Qty functions ---
    vm.increaseQty = function(index) {
        const item = vm.cart[index];
        CartService.updateQty(item.cartItemId, item.qty + 1).then(load);
    };

    vm.decreaseQty = function(index) {
        const item = vm.cart[index];
        if (item.qty > 1) CartService.updateQty(item.cartItemId, item.qty - 1).then(load);
    };

    vm.remove = function(index) {
        const cartItemId = vm.cart[index].cartItemId;
        CartService.removeItem(cartItemId).then(load);
    };

    vm.total = function() {
        return vm.cart.reduce((s, i) => s + i.product.price * i.qty, 0);
    };

    // --- Update size/color ---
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

    $scope.$on("cartUpdated", function() {
        $timeout(load, 100);
    });

    load();
});
