app.service("CartService", function($http, $rootScope, AuthService) {
    const BASE_API = "http://localhost:8080/api/cart";
    let cachedCart = [];

    // --- Thông báo cập nhật cart ---
    function notifyUpdate() {
        $rootScope.$broadcast("cartUpdated", cachedCart);
    }

    // --- Lấy userId từ AuthService ---
    function getCurrentUserId() {
        const user = AuthService.getCurrentUser();
        if (!user) {
            console.error("❌ User null - chưa đăng nhập");
            return null;
        }

        const userId = user.userId || user.userID || user.id;
        if (!userId) {
            alert("⚠️ Lỗi xác thực. Vui lòng đăng nhập lại.");
            return null;
        }
        return userId;
    }

    // --- Load cart từ backend ---
    this.loadCart = function() {
        const userId = getCurrentUserId();
        if (!userId) return Promise.resolve([]);

        return $http.get(`${BASE_API}/${userId}`)
            .then(res => {
                cachedCart = Array.isArray(res.data) ? res.data : (res.data.items || []);
                notifyUpdate();
                return cachedCart;
            })
            .catch(err => {
                console.error("❌ Lỗi load cart:", err);
                cachedCart = [];
                notifyUpdate();
                return [];
            });
    };

    // --- Thêm vào cart ---
    this.addToCart = function(variant, qty = 1) {
        const userId = getCurrentUserId();
        if (!userId) {
            alert("⚠️ Vui lòng đăng nhập để thêm vào giỏ hàng");
            return Promise.reject();
        }

        const variantId = variant.variantId || variant.id;
        if (!variantId) {
            alert("⚠️ Sản phẩm không hợp lệ");
            return Promise.reject();
        }

        const payload = { userId, variantId, quantity: qty };
        return $http.post(`${BASE_API}/add`, payload)
            .then(res => {
                cachedCart = res.data.items || [];
                notifyUpdate();
                return cachedCart;
            })
            .catch(err => {
                console.error("❌ Lỗi addToCart:", err);
                alert("❌ Không thể thêm vào giỏ hàng");
                throw err;
            });
    };

    // --- Xóa item ---
    this.removeItem = function(cartItemId) {
        return $http.delete(`${BASE_API}/delete/${cartItemId}`)
            .then(() => this.loadCart())
            .catch(err => {
                console.error("❌ Error removing item:", err);
                throw err;
            });
    };

    // --- Cập nhật số lượng ---
    this.updateQty = function(cartItemId, quantity) {
        if (quantity < 1) return Promise.resolve();
        return $http.put(`${BASE_API}/update`, { cartItemId, quantity })
            .then(() => this.loadCart())
            .catch(err => {
                console.error("❌ Error updating qty:", err);
                throw err;
            });
    };

    // --- Reset cart sau checkout ---
    this.clearCart = function() {
        const userId = getCurrentUserId();
        if (!userId) return Promise.resolve([]);

        return $http.delete(`${BASE_API}/clear/${userId}`)
            .then(() => {
                cachedCart = [];
                notifyUpdate();
                return cachedCart;
            })
            .catch(err => {
                console.error("❌ Error clearing cart:", err);
                throw err;
            });
    };

    // --- Getter ---
    this.getCart = () => cachedCart;
    this.getCount = () => cachedCart.reduce((t, i) => t + (i.quantity || 0), 0);
    this.getSubtotal = () => cachedCart.reduce((t, i) => t + (i.price * i.quantity), 0);
});
