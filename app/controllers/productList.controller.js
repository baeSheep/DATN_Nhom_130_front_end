app.controller("ProductListCtrl", function($scope, $http, CartService) {
    // Initialize all required variables
    $scope.currentPage = 1;
    $scope.itemsPerPage = 8;
    $scope.maxPagesToShow = 5;
    $scope.totalPages = 0;
    $scope.pages = [];
    
    // Filter and sort variables
    $scope.selectedCategory = null;
    $scope.selectedPriceRange = null;
    $scope.sortOption = '';
    $scope.products = [];
    $scope.filteredProducts = [];
    $scope.displayedProducts = [];

    // Watch for changes in filters and pagination
    $scope.$watchGroup(['selectedCategory', 'selectedPriceRange', 'currentPage', 'sortOption'], function() {
        $scope.filterAndSortProducts();
        $scope.updateDisplayedProducts();
    });

    $scope.filterAndSortProducts = function() {
        // First, filter products
        $scope.filteredProducts = $scope.products.filter(function(product) {
            // Category filter
            if ($scope.selectedCategory && product.category !== $scope.selectedCategory) {
                return false;
            }
            
            // Price filter
            if ($scope.selectedPriceRange) {
                if (product.price < $scope.selectedPriceRange.min || 
                    product.price > $scope.selectedPriceRange.max) {
                    return false;
                }
            }
            
            return true;
        });

        // Then, sort filtered products
        if ($scope.sortOption) {
            $scope.filteredProducts.sort(function(a, b) {
                switch($scope.sortOption) {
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

        // Update pagination
        $scope.totalPages = Math.ceil($scope.filteredProducts.length / $scope.itemsPerPage);
        $scope.updatePagination();
    };

    $scope.updateDisplayedProducts = function() {
        var startIndex = ($scope.currentPage - 1) * $scope.itemsPerPage;
        var endIndex = startIndex + $scope.itemsPerPage;
        $scope.displayedProducts = $scope.filteredProducts.slice(startIndex, endIndex);
    };

    $scope.updatePagination = function() {
        $scope.pages = [];
        var startPage = Math.max(1, $scope.currentPage - Math.floor($scope.maxPagesToShow / 2));
        var endPage = Math.min($scope.totalPages, startPage + $scope.maxPagesToShow - 1);
        
        // Adjust startPage if we're near the end
        if (endPage - startPage < $scope.maxPagesToShow - 1) {
            startPage = Math.max(1, endPage - $scope.maxPagesToShow + 1);
        }

        for (var i = startPage; i <= endPage; i++) {
            $scope.pages.push(i);
        }
    };

    $scope.changePage = function(page) {
        if (page < 1 || page > $scope.totalPages) return;
        $scope.currentPage = page;
    };

    // Initial data load
    $http.get("assets/js/data/products.json").then(function(res) {
        $scope.products = res.data;
        $scope.filterAndSortProducts();
        $scope.updateDisplayedProducts(); // Make sure to update displayed products after loading
    });

    // Add to cart
    $scope.addQuick = function(p) {
        CartService.addToCart(p, 1, null);
        alert("Đã thêm sản phẩm vào giỏ hàng");
    };

    $scope.addQuick = function(p) {
        CartService.addToCart(p, 1, null);
        alert("Đã thêm sản phẩm vào giỏ hàng");
    };
});
