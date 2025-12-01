app.controller("AuthCtrl", function($scope, $state, $rootScope, AuthService) {
    $scope.user = {};

    // --- Đăng nhập ---
   $scope.login = function() {
    if ($scope.user.email && $scope.user.password) {
        AuthService.login($scope.user.email, $scope.user.password)
            .then(function(response) {
                const userData = response.data;

                localStorage.setItem("token", userData.token);
                localStorage.setItem("user", JSON.stringify(userData));
                $rootScope.$emit('userUpdated');

                // Chuyển hướng dựa vào role
                if(userData.roleId === 1){       // ADMIN
                    $state.go('admin');
                } else if(userData.roleId === 2){ // EMPLOYEE
                    $state.go('employee-dashboard'); // bạn có thể tạo state này
                } else {                          // USER
                    $state.go('home');
                }

            })
            .catch(function(error) {
                alert(error.data || "Đăng nhập thất bại! Kiểm tra email/mật khẩu.");
            });
    } else {
        alert("Vui lòng nhập đầy đủ email và mật khẩu.");
    }
};


    // --- Đăng ký ---
    $scope.register = function() {
        AuthService.register($scope.user)
            .then(function(response) {
                alert("Đăng ký thành công!");
                console.log(response.data);
                $state.go('login');
            })
            .catch(function(error) {
                console.error("Lỗi đăng ký:", error);
                alert(error.data || "Đăng ký thất bại! Email có thể đã tồn tại.");
            });
    };

    // --- Quên mật khẩu ---
    $scope.resetPassword = function() {
        if ($scope.user.email) {
            AuthService.forgotPassword($scope.user.email)
                .then(function() {
                    alert("Đã gửi yêu cầu đặt lại mật khẩu tới " + $scope.user.email);
                    $state.go('login');
                })
                .catch(function(error) {
                    console.error("Lỗi quên mật khẩu:", error);
                    alert("Không thể gửi yêu cầu, vui lòng kiểm tra lại email.");
                });
        } else {
            alert("Vui lòng nhập email.");
        }
    };
});
