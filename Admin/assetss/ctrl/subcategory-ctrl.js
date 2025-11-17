app.controller("subcategory-ctrl", function ($scope, $http) {
    var url = "http://localhost:8080/api/subcategories";
    var url1 = "http://localhost:8080/api/categories";
    $scope.items = [];
    $scope.categories = [];
    $scope.form = {};
    
    var sweetalert = function (text) {
        Swal.fire({
            icon: "success",
            title: text,
            showConfirmButton: false,
            timer: 2000,
        });
    }

    $scope.initialize = function () {
        //load loai sp con
        $http.get(url).then(resp => {
            $scope.items = resp.data;
            console.log("Dữ liệu loại sản phẩm con từ API:", $scope.items);
        });

        $http.get(url1).then(resp => {
            $scope.categories = resp.data;
            console.log("Dữ liệu loại sản phẩm từ API:", $scope.categories);
        });
    }

    //khoi dau
    $scope.initialize();

    //xoa form
    $scope.reset = function () {
        $scope.form = {};
    }

    //hien thi len form
    $scope.edit = function (item) {
        $scope.form = angular.copy(item);

        if ($scope.form.category) {
        $scope.form.categoryId = $scope.form.category.categoryId;
        }
        // convert ngày về yyyy-MM-dd
        if ($scope.form.createdAt) {
            $scope.form.createdAt = new Date($scope.form.createdAt);
        }

        $(".nav-tabs a:eq(0)").tab('show');
    }

    //tao sp moi
    $scope.newSubCategory = function () {
        $scope.reset();
        $(".nav-tabs a:eq(0)").tab('show');
    }
    
    //them sp moi
    $scope.create = function () {
        var item = angular.copy($scope.form);
        $http.post(`${url}`, item).then(resp => {
            resp.data.createdAt = new Date(resp.data.createdAt)
            $scope.items.push(resp.data);
            $scope.reset();
            sweetalert("Thêm mới thành công!");
        }).catch(error => {
            sweetalert("Lỗi thêm mới danh mục!");
            console.log("Error", error);
        });
    }

    //cap nhat sp
    $scope.update = function () {
        var item = angular.copy($scope.form);
        $http.put(`${url}/${item.subcategoryId}`, item).then(resp => {
            var index = $scope.items.findIndex(p => p.subcategoryId == item.subcategoryId);

            $scope.items[index] = item;
            $scope.reset();
            sweetalert("Cập nhật danh mục con thành công!");
        }).catch(error => {
            sweetalert("Lỗi cập nhật danh mục con!");
            console.log("Error", error);
        });
    }

    //xoa sp
    $scope.delete = function (item) {
        $http.delete(`${url}/${item.subcategoryId}`).then(resp => {
            var index = $scope.items.findIndex(p => p.subcategoryId == item.subcategoryId);

            $scope.items.splice(index, 1);
            $scope.reset();
            sweetalert("Xóa danh mục con thành công!");
        }).catch(error => {
            sweetalert("Lỗi xóa danh mục con!");
            console.log("Error", error);
        });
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