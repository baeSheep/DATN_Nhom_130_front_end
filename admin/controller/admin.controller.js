app.controller("AdminCtrl", function($scope, $http, $rootScope) {
    $scope.dashboard = {};
    $scope.users = [];
    $scope.orders = [];

    const token = localStorage.getItem("token");

    // Dashboard
    $http.get("http://localhost:8080/api/admin/dashboard", {
        headers: { "Authorization": token }
    }).then(function(res) {
        $scope.dashboard = res.data;
    }).catch(function(err) {
        console.error(err);
        alert("Không thể load dashboard");
    });

    // Users
    $http.get("http://localhost:8080/api/admin/users", {
        headers: { "Authorization": token }
    }).then(res => $scope.users = res.data)
      .catch(err => console.error(err));

    // Orders
    $http.get("http://localhost:8080/api/admin/orders", {
        headers: { "Authorization": token }
    }).then(res => $scope.orders = res.data)
      .catch(err => console.error(err));
});
