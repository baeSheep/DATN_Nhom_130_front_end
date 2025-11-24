app.controller('AddressCtrl', function($scope, $http, $timeout) {
    const baseUrl = "http://localhost:8080";
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user ? user.userId : null;

    if(!userId){
        alert("Chưa đăng nhập!");
        return;
    }

    $scope.addresses = [];
    $scope.selected = {};
    $scope.form = {};

    const loadAddresses = () => {
        $http.get(`${baseUrl}/api/addresses/user/${userId}`)
            .then(res => {
                $scope.addresses = res.data;
                const defaultAd = $scope.addresses.find(ad => ad.isDefault);
                $scope.selected = defaultAd ? angular.copy(defaultAd) : ($scope.addresses[0] || {});
            })
            .catch(err => console.error("Lỗi load addresses:", err));
    };

    $scope.select = ad => $scope.selected = angular.copy(ad);
    $scope.edit = ad => $scope.form = angular.copy(ad);
    $scope.cancel = () => $scope.form = {};

    $scope.save = () => {
        const apiCall = $scope.form.addressId
            ? $http.put(`${baseUrl}/api/addresses/${$scope.form.addressId}`, $scope.form)
            : $http.post(`${baseUrl}/api/addresses/user/${userId}`, $scope.form);

        apiCall.then(res => {
            loadAddresses();
            if(res.data.addressId){
                const saved = $scope.addresses.find(ad => ad.addressId === res.data.addressId);
                if(saved) $scope.selected = angular.copy(saved);
            }
            $scope.form = {};
        }).catch(err => console.error("Lỗi lưu address:", err));
    };

    $scope.remove = id => {
        if(confirm("Bạn có chắc muốn xóa?")){
            $http.delete(`${baseUrl}/api/addresses/${id}`).then(loadAddresses)
                .catch(err => console.error("Lỗi xóa address:", err));
        }
    };

    loadAddresses();
});
