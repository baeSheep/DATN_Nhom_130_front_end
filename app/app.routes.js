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
        
        .state('login', {
            url: '/login',
            templateUrl: 'app/pages/auth/login.html',
            controller: 'AuthCtrl'
        })
        .state('register', {
            url: '/register',
            templateUrl: 'app/pages/auth/register.html',
            controller: 'AuthCtrl'
        })
        .state('forgot', {
            url: '/forgot',
            templateUrl: 'app/pages/auth/forgot.html',
            controller: 'AuthCtrl'
        })
        .state('profile', {
            url: '/profile',
            templateUrl: 'app/pages/profile/profile.html',
            controller: 'ProfileCtrl'
        })
        .state('address', {
            url: '/address',
            templateUrl: 'app/pages/address/address.html',
            controller: 'AddressCtrl'
        });


});
