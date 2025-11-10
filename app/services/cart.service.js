app.service("CartService", function($http, $rootScope, AuthService) {
    const BASE_API = "http://localhost:8080/api/cart";
    let cachedCart = [];

    function notifyUpdate() {
        $rootScope.$broadcast("cartUpdated");
    }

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

    this.loadCart = function() {
        const userId = getCurrentUserId();
        if (!userId) return Promise.resolve([]);

        return $http.get(`${BASE_API}/${userId}`)
            .then(res => {
                cachedCart = Array.isArray(res.data) ? res.data : (res.data.items || []);
                return cachedCart;
            })
            .catch(err => {
                console.error("❌ Lỗi load cart:", err);
                cachedCart = [];
                return [];
            });
    };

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
                return res.data;
            })
            .catch(err => {
                console.error("❌ Lỗi addToCart:", err);
                alert("❌ Không thể thêm vào giỏ hàng");
                throw err;
            });
    };

    this.removeItem = function(cartItemId) {
        return $http.delete(`${BASE_API}/delete/${cartItemId}`)
            .then(() => this.loadCart())
            .catch(err => {
                console.error("❌ Error removing item:", err);
                throw err;
            });
    };

    this.updateQty = function(cartItemId, quantity) {
        if (quantity < 1) return Promise.resolve();
        return $http.put(`${BASE_API}/update`, { cartItemId, quantity })
            .then(() => this.loadCart())
            .catch(err => {
                console.error("❌ Error updating qty:", err);
                throw err;
            });
    };

    this.getCart = () => cachedCart;
    this.getCount = () => cachedCart.reduce((t, i) => t + (i.quantity || 0), 0);
    this.getSubtotal = () => cachedCart.reduce((t, i) => t + (i.price * i.quantity), 0);
});
