app.config(function ($stateProvider, $urlRouterProvider) {
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('home', {
            url: '/',
            templateUrl: 'app/pages/home/home.html',
            controller: "ProductListCtrl"
        })
        .state('product-list', {
            url: '/products',
            templateUrl: 'app/pages/product-list/product-list.html',
            controller: "ProductListCtrl"
        })
        .state('product-detail', {
            url: '/product/:id',
            templateUrl: 'app/pages/product-detail/product-detail.html',
            controller: "ProductDetailCtrl",
            controllerAs: "vm"

        })
        .state('cart', {
            url: '/cart',
            templateUrl: 'app/pages/cart/cart.html',
            controller: "CartCtrl",
            controllerAs: "vm"
        })
        .state('checkout', {
            url: '/checkout',
            templateUrl: 'app/pages/checkout/checkout.html',
            controller: "CheckoutCtrl"
        })
        .state('login-register', {
            url: '/login',
            templateUrl: 'app/pages/login-register/login-register.html',
            controller: "LoginRegisterCtrl"
        });
});
