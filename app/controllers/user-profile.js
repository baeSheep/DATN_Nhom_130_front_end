app.controller('UserProfileController', function($scope) {
  // Tạm thời mock dữ liệu — sau này lấy từ API
  $scope.user = {
    fullname: "Hội Bùi",
    address: "TP. Hồ Chí Minh",
    phone: "0123456789",
    photo: "https://i.pravatar.cc/150?img=3"
  };
});
