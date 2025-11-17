app.controller("product-ctrl", function ($scope, $http) {
    var url = "http://localhost:8080/api/products";
    // var url1 = "http://localhost:8080/api/categories";
    var url2 = "http://localhost:8080/api/upload/images";
    $scope.items = [];
    $scope.cates = [];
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
            $scope.items = resp.data;
            // $scope.items.forEach(item => {
            //     item.createDate = new Date(item.createDate)
            //})
            console.log("Dữ liệu sản phẩm từ API:", $scope.items);
        });

        //load categories
        // $http.get(url1).then(resp => {
        //     $scope.cates = resp.data;
        // });
    }

    //khoi dau
     $scope.initialize();

    //xoa form
    $scope.reset = function () {
        $scope.form = {
            createDate: new Date(),
            image: 'cloud-upload.jpg',
            ivailable: true,
        };
    }

    //hien thi len form
    $scope.edit = function (item) {
        $scope.form = angular.copy(item);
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
        var data = new FormData();
        data.append('file', files[0]);
        $http.post(url2, data, {
            transformRequest: angular.identity,
            headers: { 'Content-Type': undefined }
        }).then(resp => {
            $scope.form.image = resp.data.name;
        }).catch(error => {
            sweetalert("Lỗi tải lên hình ảnh!");
            console.log("Error", error);
        })
    }

    //phan trang
    //    $scope.pager = {
    //        page: 0,
    //        size: 10,
    //        get items() {
    //            var start = this.page * this.size;
    //            return $scope.items.slice(start, start + this.size);
    //        },
    //        get count() {
    //            return Math.ceil(1.0 * $scope.items.length / this.size)
    //        },
    //        first() {
    //            this.page = 0;
    //        },
    //        prev() {
    //            this.page--;
    //            if (this.page < 0) {
    //                this.last();
    //            }
    //        },
    //        next() {
    //            this.page++;
    //            if (this.page >= this.count) {
    //                this.first();
    //            }
    //        },
    //        last() {
    //            this.page = this.count - 1;
    //        }
    //    }
});