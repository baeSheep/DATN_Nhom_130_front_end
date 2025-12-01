app.controller("HeaderCtrl", function($scope, $state, $rootScope, CartService, AuthService, CategoryService) {
    
    $scope.categories = [];
    $scope.subcategories = [];

    $scope.cartItems = [];
    $scope.cartCount = 0;
    $scope.subtotal = 0;
    $scope.showMiniCart = false;


    // Load category
    CategoryService.getCategories().then(res => {
        console.log("Categories from API:", res.data);
        $scope.categories = res.data;
    });

    // Load subcategory
    CategoryService.getSubcategories().then(res => {
        $scope.subcategories = res.data;
    });

    // Lấy subcategory theo categoryId
    $scope.getSubcategoriesOfCategory = function(catId) {
        return $scope.subcategories.filter(sc => sc.categoryId === catId);
    };

    // Kiểm tra active menu
    $scope.isActiveCategory = function(catName) {
        return $state.params.category === catName;
    };

    // --- CART LOGIC ---
    function refreshCart() {
        $scope.cartItems = CartService.getCart();
        $scope.cartCount = CartService.getCount();
        $scope.subtotal = CartService.getSubtotal();
    }

    refreshCart();

    
    
    // --- Cập nhật cart từ service ---
    function updateCart(cart) {
        $scope.cartItems = cart.map(i => ({
            cartItemId: i.cartItemId,
            qty: i.qty || i.quantity,
            size: i.size || 'N/A',
            color: i.color || 'N/A',
            product: {
                name: i.product?.name || i.productName || 'Không tên',
                price: i.product?.price || i.price || 0,
                image: i.product?.image || i.imageUrl || 'assets/img/no-image.png'
            }
        }));
        $scope.cartCount = $scope.cartItems.reduce((t, i) => t + i.qty, 0);
        $scope.subtotal = $scope.cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
        $scope.$applyAsync();
    }

    // Lắng nghe broadcast cartUpdated
    $scope.$on("cartUpdated", function(event, cart) {
        updateCart(cart);
    });

    // Load cart ban đầu
    CartService.loadCart();

    // Toggle MiniCart
    $scope.toggleMiniCart = function() {
        $scope.showMiniCart = !$scope.showMiniCart;
    };

    $scope.closeMiniCart = function() {
        $scope.showMiniCart = false;
    };

    $scope.removeFromCart = function(item) {
        CartService.removeItem(item.cartItemId);
    };

    $scope.goToCart = function() {
        $scope.showMiniCart = false;
        $state.go('cart');
    };


    // --- USER LOGIC ---
    function loadUser() {
        $scope.currentUser = AuthService.getCurrentUser();
    }

    // Khi controller khởi tạo
    loadUser();

    // Nghe event đăng nhập / đăng xuất
    // Lắng nghe event login
$rootScope.$on("userUpdated", function() {
    $scope.currentUser = AuthService.getCurrentUser();

    // Load lại cart cho user mới
    if ($scope.currentUser) {
        CartService.loadCart(); // sẽ broadcast "cartUpdated"
    } else {
        // nếu logout, reset cart
        CartService.resetCart();
    }
});


    // Logout
    $scope.logout = function() {
        AuthService.logout();
        $scope.currentUser = null;

        // reset mini cart
        CartService.resetCart();

        alert("Đăng xuất thành công!");
        $state.go('home');
    };
});
