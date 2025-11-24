app.controller('ProfileCtrl', function($scope, UserService) {
    $scope.user = {};
    $scope.selectedOrder = null; // order detail khi click

    UserService.getCurrentUser()
        .then(user => {
            $scope.user = user;

            // Lấy danh sách đơn hàng
            return UserService.getOrdersByUser(user.userID);
        })
        .then(orders => {
            $scope.user.orders = orders;
            $scope.user.ordersMessage = orders.length > 0
                ? 'Bạn có ' + orders.length + ' đơn hàng.'
                : 'Bạn chưa đặt mua sản phẩm.';
        })
        .catch(err => {
            console.error(err);
            $scope.user.orders = [];
            alert("Chưa đăng nhập hoặc lỗi lấy thông tin user.");
        });

    // Xem chi tiết 1 đơn hàng
    $scope.viewOrderDetail = function(orderId) {
        UserService.getOrderById(orderId)
            .then(order => {
                $scope.selectedOrder = order;
                console.log(order); // kiểm tra chi tiết order
            })
            .catch(err => {
                console.error("Lỗi lấy chi tiết order:", err);
            });
    };
});
