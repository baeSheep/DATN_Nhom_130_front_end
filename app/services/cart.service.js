app.service("CartService", function($rootScope) {
    let cart = [];

    function notifyUpdate() {
        $rootScope.$broadcast('cartUpdated');
    }

    this.getCart = function() {
        return cart;
    };

    this.addToCart = function(product, qty = 1, size = null) {
        let item = cart.find(i => i.product.id === product.id && i.size === size);
        if (item) {
            item.qty += qty;
        } else {
            cart.push({ product, qty, size });
        }
        notifyUpdate();
    };

    this.removeItem = function(index) {
        cart.splice(index, 1);
        notifyUpdate();
    };

    this.getCount = function() {
        return cart.reduce((sum, item) => sum + item.qty, 0);
    };

    this.getSubtotal = function() {
        return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    };

    this.getTotal = function() {
        return this.getSubtotal();
    };
    this.updateItemSize = function(index, newSize) {
        cart[index].size = newSize;
        notifyUpdate();
    };

    this.updateCart = function(newCart) {
        cart = newCart;
        notifyUpdate();
    };

});
