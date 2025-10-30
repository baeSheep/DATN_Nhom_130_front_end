app.controller("SearchCtrl", function($scope, $state, ProductService) {
    $scope.showSearch = false;
    $scope.searchQuery = '';
    $scope.searchResults = [];

    // Toggle search dropdown
    $scope.toggleSearch = function() {
        $scope.showSearch = !$scope.showSearch;
        if (!$scope.showSearch) {
            $scope.clearSearch();
        } else {
            // Focus the input when opening
            setTimeout(() => {
                document.querySelector('.search-input-wrapper input').focus();
            }, 100);
        }
    };

    // Close search when clicking outside
    document.addEventListener('click', function(event) {
        var searchDropdown = document.querySelector('.search-dropdown');
        var searchIcon = document.querySelector('.bi-search');
        if (searchDropdown && !searchDropdown.contains(event.target) && 
            !searchIcon.contains(event.target)) {
            $scope.$apply(function() {
                $scope.showSearch = false;
                $scope.clearSearch();
            });
        }
    });

    // Clear search
    $scope.clearSearch = function() {
        $scope.searchQuery = '';
        $scope.searchResults = [];
    };

    // Perform search
    $scope.search = function() {
        if (!$scope.searchQuery) {
            $scope.searchResults = [];
            return;
        }

        ProductService.searchProducts($scope.searchQuery).then(function(results) {
            $scope.searchResults = results.slice(0, 5); // Show only first 5 results
        });
    };

    // Navigate to product
    $scope.goToProduct = function(product) {
        $state.go('product-detail', { id: product.id });
        $scope.showSearch = false;
        $scope.clearSearch();
    };
});