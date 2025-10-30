app.controller("CheckoutCtrl", function($scope, $state, CartService) {
    // Initialize variables
    $scope.cartItems = CartService.getCart();
    $scope.couponCode = '';
    $scope.discount = 0;
    $scope.shippingFee = 30000; // Default shipping fee
    
    // Calculate subtotal from cart items
    $scope.subtotal = $scope.cartItems.reduce(function(total, item) {
        return total + (item.product.price * item.qty);
    }, 0);

    // Watch for changes in discount and shipping fee to update total
    $scope.$watchGroup(['subtotal', 'discount', 'shippingFee'], function() {
        $scope.total = $scope.subtotal + $scope.shippingFee - $scope.discount;
    });

    // Check if cart is empty and redirect if it is
    if ($scope.cartItems.length === 0) {
        $state.go('cart');
        return;
    }

    $scope.order = {
        customer: {},
        payment: {
            method: 'cod' // Default payment method
        },
        items: $scope.cartItems,
        subtotal: $scope.subtotal,
        shipping: $scope.shippingFee,
        discount: $scope.discount,
        total: $scope.total
    };

    // Apply coupon code
    $scope.applyCoupon = function() {
        if (!$scope.couponCode) return;
        
        // Example coupon logic (replace with your actual coupon system)
        if ($scope.couponCode.toUpperCase() === 'SALE10') {
            $scope.discount = $scope.subtotal * 0.1;
            alert('Áp dụng mã giảm giá thành công!');
        } else {
            $scope.discount = 0;
            alert('Mã giảm giá không hợp lệ!');
        }
        $scope.couponCode = '';
    };

    // Calculate shipping fee based on subtotal
    function updateShippingFee() {
        if ($scope.subtotal >= 500000) {
            $scope.shippingFee = 0; // Free shipping for orders over 500,000đ
        }
    }
    updateShippingFee();

    // Submit order
    $scope.submitOrder = function() {
        if (!$scope.order.customer.name || !$scope.order.customer.phone || !$scope.order.customer.address) {
            alert('Vui lòng điền đầy đủ thông tin giao hàng!');
            return;
        }

        // Add order date and status
        $scope.order.date = new Date();
        $scope.order.status = 'pending';
        
        // Here you would typically send the order to your backend
        console.log('Order submitted:', $scope.order);
        
        // Show success message
        alert('Đặt hàng thành công! Cảm ơn quý khách đã mua hàng.');
        
        // Clear cart and redirect to home page
        CartService.clearCart();
        $state.go('home');
    };
});
