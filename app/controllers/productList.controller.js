app.controller("ProductListCtrl", function($scope, ProductService, CartService) {
    // --- KHỞI TẠO BIẾN ---
    $scope.currentPage = 1;
    $scope.itemsPerPage = 8;
    $scope.maxPagesToShow = 5;
    $scope.products = [];
    $scope.filteredProducts = [];
    $scope.displayedProducts = [];
    $scope.totalPages = 0;
    $scope.selectedCategory = null;
    $scope.selectedPriceRange = null;
    $scope.sortOption = '';

    // --- LẤY DỮ LIỆU TỪ BACKEND ---
    ProductService.getAllProducts()
        .then(function(response) {
            console.log("Dữ liệu nhận từ API:", response.data);
            $scope.products = response.data;

            // Map dữ liệu backend -> format frontend
            $scope.products = $scope.products.map(function(p) {
                return {
                    id: p.id || p.productId,
                    name: p.name || p.productName,
                    price: p.variants?.[0]?.price || 0,
                    image: p.imageUrls && p.imageUrls.length > 0
                        ? p.imageUrls[0]
                        : "assets/img/no-image.png",
                    category: p.category?.categoryName || "Khác",
                    description: p.description || ""
                };
            });


            $scope.filterAndSortProducts();
            $scope.updateDisplayedProducts();
        })
        .catch(function(error) {
            console.error("Lỗi khi gọi API sản phẩm:", error);
        });

    // --- LỌC VÀ SẮP XẾP ---
    $scope.filterAndSortProducts = function() {
        // Lọc sản phẩm
        $scope.filteredProducts = $scope.products.filter(function(product) {
            // Lọc theo danh mục
            if ($scope.selectedCategory && product.category !== $scope.selectedCategory) {
                return false;
            }

            // Lọc theo khoảng giá
            if ($scope.selectedPriceRange) {
                if (product.price < $scope.selectedPriceRange.min ||
                    product.price > $scope.selectedPriceRange.max) {
                    return false;
                }
            }

            return true;
        });

        // Sắp xếp
        if ($scope.sortOption) {
            $scope.filteredProducts.sort(function(a, b) {
                switch ($scope.sortOption) {
                    case 'priceAsc':
                        return a.price - b.price;
                    case 'priceDesc':
                        return b.price - a.price;
                    case 'nameAsc':
                        return a.name.localeCompare(b.name);
                    case 'newest':
                        return b.id - a.id;
                    default:
                        return 0;
                }
            });
        }

        // Cập nhật tổng số trang (ít nhất 1 page nếu có items)
        $scope.totalPages = $scope.filteredProducts.length === 0 ? 0 :
                            Math.ceil($scope.filteredProducts.length / $scope.itemsPerPage);

        // Nếu currentPage vượt, đặt về page hợp lệ
        if ($scope.totalPages > 0 && $scope.currentPage > $scope.totalPages) {
            $scope.currentPage = $scope.totalPages;
        } else if ($scope.totalPages === 0) {
            $scope.currentPage = 1;
        }

        $scope.updatePagination();
        $scope.updateDisplayedProducts();
    };

    // --- PHÂN TRANG ---
    $scope.updateDisplayedProducts = function() {
        if (!$scope.filteredProducts) { $scope.displayedProducts = []; return; }
        var startIndex = ($scope.currentPage - 1) * $scope.itemsPerPage;
        var endIndex = startIndex + $scope.itemsPerPage;
        $scope.displayedProducts = $scope.filteredProducts.slice(startIndex, endIndex);
    };

    $scope.updatePagination = function() {
        $scope.pages = [];
        if ($scope.totalPages <= 0) return;

        var half = Math.floor($scope.maxPagesToShow / 2);
        var startPage = Math.max(1, $scope.currentPage - half);
        var endPage = Math.min($scope.totalPages, startPage + $scope.maxPagesToShow - 1);

        // điều chỉnh startPage nếu endPage ko đủ maxPagesToShow
        if (endPage - startPage < $scope.maxPagesToShow - 1) {
            startPage = Math.max(1, endPage - $scope.maxPagesToShow + 1);
        }

        for (var i = startPage; i <= endPage; i++) {
            $scope.pages.push(i);
        }
    };

    $scope.changePage = function(page) {
        if (page < 1 || page > ($scope.totalPages || 1)) return;
        $scope.currentPage = page;
        $scope.updateDisplayedProducts();
        $scope.updatePagination();
        // Scroll lên đầu danh sách khi đổi trang (tuỳ chọn)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Watch: nếu filter ui (category/price/sort) thay đổi -> cập nhật
    $scope.$watchGroup(['selectedCategory','selectedPriceRange','sortOption'], function() {
        $scope.currentPage = 1;
        $scope.filterAndSortProducts();
    });

    // Theo dõi thay đổi để tự động lọc và cập nhật
    $scope.$watchGroup(['selectedCategory', 'selectedPriceRange', 'currentPage', 'sortOption'], function() {
        $scope.filterAndSortProducts();
        $scope.updateDisplayedProducts();
    });

    // --- GIỎ HÀNG ---
//     $scope.add = (product) => {
//     if (!product.variants || product.variants.length === 0) {
//         alert("Sản phẩm này chưa có variant");
//         return;
//     }

//     const variant = product.variants[0]; // variant object
//     CartService.addToCart(variant.variantId, 1).then(() => {
//         alert("Đã thêm vào giỏ hàng!");
//     }).catch(err => {
//         console.error(err);
//         alert("Lỗi thêm giỏ!");
//     });
// };

$scope.addQuick = function(product) {
    // QUAN TRỌNG: Phải load full product detail để có variants
    if (!product.id) {
        alert("Sản phẩm không hợp lệ");
        return;
    }

    ProductService.getProductById(product.id)
        .then(function(fullProduct) {
            if (!fullProduct.variants || fullProduct.variants.length === 0) {
                alert("Sản phẩm này chưa có biến thể");
                return;
            }

            const firstVariant = fullProduct.variants[0];
            console.log("Adding variant:", firstVariant);

            return CartService.addToCart(firstVariant, 1);
        })
        .then(() => {
            alert("✅ Đã thêm vào giỏ hàng!");
        })
        .catch(err => {
            console.error("Lỗi add to cart:", err);
            alert("❌ Không thể thêm vào giỏ hàng");
        });
};



    // $scope.selectedCategory = function(category) {
    //     $scope.selectedCategory = category.id; // hoặc category.key nếu bạn dùng dạng key
    //     $scope.filterAndSortProducts();
    // };
});
