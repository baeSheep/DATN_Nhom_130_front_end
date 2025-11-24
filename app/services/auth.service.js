app.service("AuthService", function($http, $rootScope, $q) {
    const API_URL = "http://localhost:8080/api/auth";

    // Đăng nhập
    this.login = function(email, password) {
        return $http.post(`${API_URL}/login`, { email, password })
            .then(response => {
                const user = response.data;
                localStorage.setItem("user", JSON.stringify(user));
                $rootScope.$emit("userUpdated"); // header & controller khác cập nhật
                return response;
            });
    };

    // Đăng ký
    this.register = function(user) {
        return $http.post(`${API_URL}/register`, user);
    };

    // Quên mật khẩu (mock)
    this.forgotPassword = function(email) {
        return new Promise(resolve => {
            console.log("Mock gửi yêu cầu quên mật khẩu tới:", email);
            resolve({ data: "OK" });
        });
    };

    // Đăng xuất
    this.logout = function() {
        localStorage.removeItem("user");
        $rootScope.$emit("userUpdated");
    };

    // Lấy user hiện tại (trả về Promise)
    this.getCurrentUser = function() {
    const user = localStorage.getItem("user");
    if (!user) return null;
    return JSON.parse(user); // trả về cả userId + token
};

});
