app.controller("category-ctrl", function ($scope, $http) {
    var url = "http://localhost:8080/api/categories";
    $scope.items = [];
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
        //load loai sp 
        $http.get(url).then(resp => {
            $scope.items = resp.data;
            console.log("Dữ liệu loại sản phẩm từ API:", $scope.items);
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

        // convert ngày về yyyy-MM-dd
        if ($scope.form.createdAt) {
            $scope.form.createdAt = new Date($scope.form.createdAt);
        }

        $(".nav-tabs a:eq(0)").tab('show');
    }

    //tao sp moi
    $scope.newCategory = function () {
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
        $http.put(`${url}/${item.categoryId}`, item).then(resp => {
            var index = $scope.items.findIndex(p => p.categoryId == item.categoryId);

            $scope.items[index] = item;
            $scope.reset();
            sweetalert("Cập nhật danh mục thành công!");
        }).catch(error => {
            sweetalert("Lỗi cập nhật danh mục!");
            console.log("Error", error);
        });
    }

    //xoa sp
    $scope.delete = function (item) {
        $http.delete(`${url}/${item.categoryId}`).then(resp => {
            var index = $scope.items.findIndex(p => p.categoryId == item.categoryId);

            $scope.items.splice(index, 1);
            $scope.reset();
            sweetalert("Xóa danh mục thành công!");
        }).catch(error => {
            sweetalert("Lỗi xóa danh mục!");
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