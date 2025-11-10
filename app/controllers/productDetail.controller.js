app.controller("ProductDetailCtrl", function($scope, $state, $stateParams, ProductService, CartService) {
    var vm = this;
    vm.qty = 1;
    vm.selectedSize = null;
    vm.selectedColor = null;
    vm.selectedVariant = null; // THÊM BIẾN NÀY
    vm.currentImage = null;
    vm.product = {};

    ProductService.getProductById($stateParams.id)
      .then(function(p) {
          vm.product = {
              id: p.productId,
              name: p.productName,
              description: p.description,
              images: p.imageUrls && p.imageUrls.length > 0 ? p.imageUrls : ['assets/img/no-image.png'],
              price: (p.variants && p.variants.length>0) ? p.variants[0].price : 0,
              variants: p.variants || [],
              category: p.category ? p.category.categoryName : '',
              sizes: Array.from(new Set((p.variants || []).map(v => v.size))),
              colors: Array.from(
                new Map(
                  (p.variants || []).map(v => [v.color, { name: v.color, color_code: v.color_code }])
                ).values()
              ),
          };

          vm.currentImage = vm.product.images[0];
          
          // Auto-select first color
          if (vm.product.colors.length > 0) {
              vm.selectColor(vm.product.colors[0]);
          }
          
          $scope.$applyAsync();
      })
      .catch(function(err) {
          console.error("Lỗi fetch product detail:", err);
      });

    vm.selectSize = function(s) { 
        vm.selectedSize = s;
        vm.updateSelectedVariant();
    };
    
    vm.selectColor = function(color) { 
        vm.selectedColor = color.name || color;
        vm.updateSelectedVariant();
    };

    // HÀM QUAN TRỌNG: Tìm variant phù hợp
    vm.updateSelectedVariant = function() {
        if (!vm.selectedSize || !vm.selectedColor) {
            vm.selectedVariant = null;
            return;
        }

        vm.selectedVariant = vm.product.variants.find(v => 
            v.size === vm.selectedSize && v.color === vm.selectedColor
        );

        if (vm.selectedVariant) {
            vm.product.price = vm.selectedVariant.price;
            console.log("Selected variant:", vm.selectedVariant);
        } else {
            console.warn("Không tìm thấy variant phù hợp");
        }
    };
    
    vm.selectImage = function(img) { vm.currentImage = img; };
    vm.increaseQty = function(){ if (vm.qty < 99) vm.qty++; };
    vm.decreaseQty = function(){ if (vm.qty > 1) vm.qty--; };

    vm.addToCart = function() {
        if (!vm.selectedSize) { 
            alert('⚠️ Vui lòng chọn size'); 
            return; 
        }
        if (!vm.selectedColor) { 
            alert('⚠️ Vui lòng chọn màu'); 
            return; 
        }
        if (!vm.selectedVariant) {
            alert('⚠️ Không tìm thấy sản phẩm với size và màu này');
            return;
        }

        console.log("Adding to cart:", vm.selectedVariant, vm.qty);

        CartService.addToCart(vm.selectedVariant, vm.qty)
            .then(() => {
                alert("✅ Đã thêm vào giỏ hàng!");
            })
            .catch(err => {
                console.error("Lỗi add to cart:", err);
            });
    };

    vm.buyNow = function() {
        if (!vm.selectedSize || !vm.selectedColor || !vm.selectedVariant) {
            alert('⚠️ Vui lòng chọn đầy đủ size và màu');
            return;
        }
        
        CartService.addToCart(vm.selectedVariant, vm.qty)
            .then(() => {
                $state.go('cart');
            })
            .catch(err => {
                console.error("Lỗi:", err);
            });
    };
});