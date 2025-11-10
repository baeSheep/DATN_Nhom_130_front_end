app.service("AuthService", function($http, $rootScope) {
    const API_URL = "http://localhost:8080/api/auth";

    // Đăng nhập
    this.login = function(email, password) {
        return $http.post(`${API_URL}/login`, {
            email: email,
            password: password
        }).then(function(response) {
            const user = response.data;
            localStorage.setItem("user", JSON.stringify(user));

            // Phát tín hiệu để header và các controller khác biết user đã đăng nhập
            $rootScope.$emit("userUpdated");

            return response;
        });
    };

    // Đăng ký
    this.register = function(user) {
        return $http.post(`${API_URL}/register`, user);
    };

    // Quên mật khẩu (mock)
    this.forgotPassword = function(email) {
        return new Promise((resolve) => {
            console.log("Mock gửi yêu cầu quên mật khẩu tới:", email);
            resolve({ data: "OK" });
        });
    };

    // Đăng xuất
    this.logout = function() {
        localStorage.removeItem("user");
        $rootScope.$emit("userUpdated");
    };

    // Lấy user hiện tại
    this.getCurrentUser = function() {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    };
});
