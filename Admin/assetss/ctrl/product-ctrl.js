app.controller("product-ctrl", function ($scope, $http) {
    var url = "http://localhost:8080/api/products";
    var url1 = "http://localhost:8080/api/categories";
    var urlsub = "http://localhost:8080/api/subcategories?categoryId=";
    var url2 = "http://localhost:8080/api/upload/images";
    $scope.items = [];
    $scope.cates = [];
    $scope.subcates = [];
    $scope.form = {};
    $scope.form.variants = [];

    var sweetalert = function (text) {
        Swal.fire({
            icon: "success",
            title: text,
            showConfirmButton: false,
            timer: 2000,
        });
    }

    $scope.initialize = function () {
        //load product
        $http.get(url).then(resp => {
            resp.data.createDate = new Date(resp.data.createDate)
            $scope.items = resp.data;
            // $scope.items.forEach(item => {
            //     item.createDate = new Date(item.createDate)
            //})
            
            console.log("Dữ liệu sản phẩm từ API:", $scope.items);
        });

        //load categories
        $http.get(url1).then(resp => {
            $scope.cates = resp.data;
        });
    }

    //khoi dau
     $scope.initialize();

    // LOAD SUBCATEGORIES khi chọn Category
    $scope.loadSubcategories = function () {
        if ($scope.form.categoryId) {
            $http.get(urlsub + $scope.form.categoryId).then(resp => {
                $scope.subcates = resp.data;
            });
        }
    }

    //xoa form
    $scope.reset = function () {
        $scope.form = {
            createDate: new Date(),
            image: 'cloud-upload.jpg',
            ivailable: true,
            variants: []
        };
    }

    //thêm variant
    $scope.addVariant = function () {
        if (!$scope.form.variants) {
            $scope.form.variants = [];
        }

        $scope.form.variants.push({
            sku: "",
            color: "",
            size: "",
            price: 0,
            costPrice: 0,
            stockQuantity: 0
        });
    }
    //xoa variant
    $scope.removeVariant = function (index) {
        $scope.form.variants.splice(index, 1);
    }

    //hien thi len form
    $scope.edit = function (item) {
        $scope.form = angular.copy(item);
        // Load đúng subcates của category đã chọn
        $scope.loadSubcategories();
        $(".nav-tabs a:eq(0)").tab('show');
    }

    //tao sp moi
    $scope.newProduct = function () {
        $scope.reset();
        $(".nav-tabs a:eq(0)").tab('show');
    }
    //them sp moi
    $scope.create = function () {
        var item = angular.copy($scope.form);
        $http.post(`${url}`, item).then(resp => {
            resp.data.createDate = new Date(resp.data.createDate)
            $scope.items.push(resp.data);
            $scope.reset();
            sweetalert("Thêm mới thành công!");
        }).catch(error => {
            sweetalert("Lỗi thêm mới sản phẩm!");
            console.log("Error", error);
        });
    }

    //cap nhat sp
    $scope.update = function () {
        var item = angular.copy($scope.form);
        $http.put(`${url}/${item.productId}`, item).then(resp => {
            var index = $scope.items.findIndex(p => p.productId == item.productId);
            $scope.items[index] = item;
            $scope.reset();
            sweetalert("Cập nhật sản phẩm thành công!");
        }).catch(error => {
            sweetalert("Lỗi cập nhật sản phẩm!");
            console.log("Error", error);
        });
    }

    //xoa sp
    $scope.delete = function (item) {
        $http.delete(`${url}/${item.productId}`).then(resp => {
            var index = $scope.items.findIndex(p => p.productId == item.productId);
            $scope.items.splice(index, 1);
            $scope.initialize();
            $scope.reset();
            sweetalert("Xóa sản phẩm thành công!");
        }).catch(error => {
            sweetalert("Lỗi xóa sản phẩm!");
            console.log("Error", error);
        });
    }

    //upload hinh
    $scope.imageChanged = function (files) {
        if (!files || files.length === 0) return;

        // Khởi tạo array nếu chưa có
        if (!$scope.form.imageUrls) $scope.form.imageUrls = [];

        // Upload từng file
        for (let i = 0; i < files.length; i++) {
            let data = new FormData();
            data.append('file', files[i]);

            $http.post(url2, data, {
                transformRequest: angular.identity,
                headers: { 'Content-Type': undefined }
            }).then(resp => {
                // Thêm file mới vào mảng imageUrls
                $scope.form.imageUrls.push({
                    imageUrl: '/assetss/img/' + resp.data.name, // hoặc resp.data.path tuỳ API
                    isPrimary: i === 0, // ảnh đầu mặc định là primary
                    position: $scope.form.imageUrls.length + 1
                });
            }).catch(error => {
                sweetalert("Lỗi tải lên hình ảnh!");
                console.log("Error", error);
            });
        }
    }

    


});