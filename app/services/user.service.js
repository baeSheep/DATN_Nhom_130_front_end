app.service('UserService', function($http) {
    const baseUrl = "http://localhost:8080";

    this.getCurrentUser = function() {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) return Promise.reject("Chưa login");

        return $http.get(`${baseUrl}/api/me`, {
            headers: { 'Authorization': user.userId }
        }).then(res => res.data);
    };

    this.getOrdersByUser = function(userId) {
        return $http.get(`${baseUrl}/api/order/user/${userId}`)
                    .then(res => res.data);
    };

    this.getOrderById = function(orderId) {
        return $http.get(`${baseUrl}/api/order/${orderId}`)
                    .then(res => res.data);
    };
});
