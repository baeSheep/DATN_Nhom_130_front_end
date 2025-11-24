app.controller("CheckoutCtrl", function($scope, $http, $location, AuthService, CartService) {
    $scope.cartItems = [];
    $scope.subtotal = 0;
    $scope.discount = 0;
    $scope.shippingFee = 30000;
    $scope.total = 0;
    $scope.userAddresses = [];
    $scope.selectedAddressId = null;
    $scope.useNewAddress = false;
    $scope.order = { customer: {}, payment: {} };

    // 1. Lấy user
    $scope.currentUser = AuthService.getCurrentUser();
    if (!$scope.currentUser) {
        alert("Bạn chưa đăng nhập!");
        $location.path('/login');
        return;
    }

    const config = { headers: { 'Authorization': $scope.currentUser.token } };

    // 2. Load cart từ BE
    CartService.loadCart().then(cart => {
        $scope.cartItems = cart;
        $scope.subtotal = CartService.getSubtotal();
        calcTotal();
    });

    // 3. Lấy địa chỉ user
    $http.get(`http://localhost:8080/api/addresses/user/${$scope.currentUser.userId}`, config)
        .then(res => {
            $scope.userAddresses = res.data || [];
            if ($scope.userAddresses.length > 0) {
                $scope.selectedAddressId = $scope.userAddresses[0].addressId;
                $scope.useNewAddress = false;
            } else {
                $scope.useNewAddress = true;
            }
        })
        .catch(err => console.error("Lỗi tải địa chỉ:", err));

    // 4. Tính tổng
    function calcTotal() {
        $scope.total = ($scope.subtotal || 0) + ($scope.shippingFee || 0) - ($scope.discount || 0);
    }

    // 5. Áp coupon
    $scope.applyCoupon = function() {
        if (!$scope.couponCode) return;
        $http.get(`http://localhost:8080/api/discount/apply/${$scope.couponCode}`, config)
            .then(res => {
                $scope.discount = res.data.discountValue || 0;
                calcTotal();
            })
            .catch(() => alert("Mã giảm giá không hợp lệ"));
    };

    // 6. Chọn địa chỉ
    $scope.toggleAddressType = function(useNew) {
        $scope.useNewAddress = useNew;
    };

    // 7. Submit order
    $scope.submitOrder = function() {
        if (!$scope.cartItems.length) {
            alert("Giỏ hàng trống!");
            return;
        }

        const data = {
            userId: $scope.currentUser.userId,
            addressId: $scope.useNewAddress ? null : $scope.selectedAddressId,
            customerName: $scope.useNewAddress ? $scope.order.customer.name : null,
            customerEmail: $scope.useNewAddress ? $scope.order.customer.email : null,
            customerPhone: $scope.useNewAddress ? $scope.order.customer.phone : null,
            detailAddress: $scope.useNewAddress ? $scope.order.customer.address : null,
            province: $scope.useNewAddress ? $scope.order.customer.city : null,
            district: $scope.useNewAddress ? $scope.order.customer.district : null,
            ward: $scope.useNewAddress ? $scope.order.customer.ward : null,
            couponCode: $scope.couponCode || null,
            paymentMethod: ($scope.order.payment.method || "COD").toUpperCase(),
            items: $scope.cartItems.map(i => ({
                variantId: i.variantId,
                quantity: i.quantity,
                unitPrice: i.price
            }))
        };

        $http.post("http://localhost:8080/api/checkout", data, config)
            .then(res => {
                alert("Đặt hàng thành công!");

                // --- Xóa cart BE + FE ---
                $http.delete(`http://localhost:8080/api/cart/clear/${$scope.currentUser.userId}`, config)
                    .then(() => {
                        $scope.cartItems = [];
                        $scope.subtotal = 0;
                        $scope.discount = 0;
                        $scope.total = 0;
                        CartService.loadCart();
                        $location.path("/order-success/" + res.data.orderId);
                    });
            })
            .catch(err => {
                console.error(err);
                alert(err.data?.message || "Lỗi khi đặt hàng");
            });
    };
});
