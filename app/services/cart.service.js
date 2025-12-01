app.service("CartService", function($http, $rootScope, AuthService) {
    const BASE_API = "http://localhost:8080/api/cart";
    let cachedCart = [];

    function getCurrentUserId() {
        const user = AuthService.getCurrentUser();
        return user ? (user.userId || user.userID || user.id) : null;
    }

    function notifyUpdate() {
        $rootScope.$broadcast("cartUpdated", cachedCart);
    }

    this.loadCart = function() {
        const userId = getCurrentUserId();
        if (!userId) {
            cachedCart = [];  // reset nếu chưa login
            notifyUpdate();
            return Promise.resolve([]);
        }

        return $http.get(`${BASE_API}/${userId}`)
            .then(res => {
                cachedCart = res.data.items || [];
                notifyUpdate();
                return cachedCart;
            })
            .catch(err => {
                cachedCart = [];
                notifyUpdate();
                return [];
            });
    };

    this.resetCart = function() {
        cachedCart = [];
        notifyUpdate();
    };

    this.addToCart = function(variant, qty = 1) {
        const userId = getCurrentUserId();
        if (!userId) return Promise.reject("Chưa đăng nhập");

        const payload = { userId, variantId: variant.variantId || variant.id, quantity: qty };
        return $http.post(`${BASE_API}/add`, payload)
            .then(res => {
                cachedCart = res.data.items || [];
                notifyUpdate();
                return cachedCart;
            });
    };

    this.removeItem = function(cartItemId) {
        return $http.delete(`${BASE_API}/delete/${cartItemId}`)
            .then(() => this.loadCart());
    };

    this.updateQty = function(cartItemId, quantity) {
        if (quantity < 1) return Promise.resolve();
        return $http.put(`${BASE_API}/update`, { cartItemId, quantity })
            .then(() => this.loadCart());
    };

    this.clearCart = function() {
        const userId = getCurrentUserId();
        if (!userId) return Promise.resolve([]);
        return $http.delete(`${BASE_API}/clear/${userId}`)
            .then(() => {
                cachedCart = [];
                notifyUpdate();
                return cachedCart;
            });
    };

    this.getCart = () => cachedCart;
    this.getCount = () => cachedCart.reduce((t, i) => t + (i.quantity || i.qty), 0);
    this.getSubtotal = () => cachedCart.reduce((t, i) => t + ((i.price || i.product?.price) * (i.quantity || i.qty)), 0);

    // Load cart khi app khởi tạo
    this.loadCart();
});
