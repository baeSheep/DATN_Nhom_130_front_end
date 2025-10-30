app.controller("LoginRegisterCtrl", function($scope, $state) {
    // Toggle between login and register forms
    $scope.isRegister = false;
    
    // Login form data
    $scope.loginData = {
        email: '',
        password: ''
    };
    
    // Register form data
    $scope.registerData = {
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    };

    // Login function
    $scope.login = function() {
        // Here you would typically make an API call to authenticate
        console.log('Login attempt with:', $scope.loginData);
        // For now, we'll just log the attempt
        alert('Đăng nhập thành công!');
        $state.go('home');
    };

    // Register function
    $scope.register = function() {
        // Validate passwords match
        if ($scope.registerData.password !== $scope.registerData.confirmPassword) {
            alert('Mật khẩu không khớp!');
            return;
        }
        
        // Here you would typically make an API call to register
        console.log('Register attempt with:', $scope.registerData);
        // For now, we'll just log the attempt
        alert('Đăng ký thành công!');
        $scope.isRegister = false; // Switch to login form
    };
});