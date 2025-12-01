var app = angular.module("adminApp", ["ui.router"]);

app.config(function($stateProvider, $urlRouterProvider) {

    $stateProvider
        .state('dashboard', {
            url: '/dashboard',
            templateUrl: 'pages/dashboard.html',
            controller: 'AdminCtrl'
        })
        .state('users', {
            url: '/users',
            templateUrl: 'pages/users.html',
            controller: 'AdminCtrl'
        })
        .state('orders', {
            url: '/orders',
            templateUrl: 'pages/orders.html',
            controller: 'AdminCtrl'
        });

    $urlRouterProvider.otherwise('/dashboard');
});
