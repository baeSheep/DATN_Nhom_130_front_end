app.controller("HeaderCtrl", function($scope, $state, $rootScope, CartService, AuthService) {

    // --- CART LOGIC ---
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

    $scope.goToCart = function() {
        $scope.showMiniCart = false;
        $state.go('cart');
    };

    $scope.$on('cartUpdated', refreshCart);


    // --- USER LOGIC ---
    function loadUser() {
        $scope.currentUser = AuthService.getCurrentUser();
    }

    // Khi controller khởi tạo
    loadUser();

    // Nghe event đăng nhập / đăng xuất
    $rootScope.$on("userUpdated", loadUser);

    // Logout
    $scope.logout = function() {
        AuthService.logout();
        $scope.currentUser = null;
        alert("Đăng xuất thành công!");
        $state.go('home');
    };
});
