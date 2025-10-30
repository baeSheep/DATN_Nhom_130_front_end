app.controller("ProductDetailCtrl", function($scope, $state, $stateParams, ProductService, CartService) {
    var vm = this;
    vm.qty = 1;
    vm.selectedSize = null;
    vm.selectedColor = null;
    vm.currentImage = null;

    ProductService.getProductById($stateParams.id).then(function(res) {
        vm.product = res;
        if (vm.product.images && vm.product.images.length > 0) {
            vm.currentImage = vm.product.images[0];
        }
        if (vm.product.colors && vm.product.colors.length > 0) {
            vm.selectColor(vm.product.colors[0]);
        }
    });

    vm.selectSize = function(s) {
        vm.selectedSize = s;
    };

    vm.selectColor = function(color) {
        vm.selectedColor = color.name;
    };

    vm.selectImage = function(img) {
        vm.currentImage = img;
    };

    vm.increaseQty = function() {
        if (vm.qty < 10) vm.qty++;
    };

    vm.decreaseQty = function() {
        if (vm.qty > 1) vm.qty--;
    };

    vm.addToCart = function() {
        if (!vm.selectedSize) {
            return;
        }
        CartService.addToCart(vm.product, vm.qty, vm.selectedSize);
        // Show success message
        var successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3';
        successAlert.style.zIndex = '1000';
        successAlert.innerHTML = '<i class="bi bi-check-circle me-2"></i>Đã thêm sản phẩm vào giỏ hàng';
        document.body.appendChild(successAlert);
        
        // Remove the alert after 2 seconds
        setTimeout(function() {
            successAlert.remove();
        }, 2000);
    };

    vm.buyNow = function() {
        if (!vm.selectedSize) {
            return;
        }
        // Add to cart first
        CartService.addToCart(vm.product, vm.qty, vm.selectedSize);
        // Then navigate to checkout
        $state.go('checkout');
    };
});
