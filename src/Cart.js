import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  };

  const saveCart = (newCart) => {
    localStorage.setItem("cart", JSON.stringify(newCart));
    setCart(newCart);
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;

    const newCart = [...cart];
    newCart[index].quantity = newQuantity;
    saveCart(newCart);
  };

  const removeItem = (index) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      const newCart = cart.filter((_, i) => i !== index);
      saveCart(newCart);
    }
  };

  const clearCart = () => {
    if (window.confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
      localStorage.removeItem("cart");
      setCart([]);
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  if (cart.length === 0) {
    return (
      <div
        style={{
          padding: "50px 20px",
          textAlign: "center",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <h2>Giỏ hàng của bạn đang trống</h2>
        <p style={{ color: "#666", marginBottom: "30px" }}>
          Hãy thêm một vài sản phẩm vào giỏ hàng để bắt đầu mua sắm!
        </p>
        <Link
          to="/products"
          style={{
            padding: "12px 30px",
            backgroundColor: "#e74c3c",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1>Giỏ hàng của bạn</h1>
        <button
          onClick={clearCart}
          style={{
            padding: "8px 16px",
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Xóa giỏ hàng
        </button>
      </div>

      <div style={{ marginBottom: "30px" }}>
        {cart.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "15px",
              backgroundColor: "white",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                borderRadius: "5px",
                marginRight: "20px",
              }}
            />

            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50" }}>
                {item.name}
              </h3>
              <p
                style={{
                  color: "#e74c3c",
                  fontWeight: "bold",
                  fontSize: "18px",
                  margin: 0,
                }}
              >
                {item.price?.toLocaleString("vi-VN")} VNĐ
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <button
                  onClick={() => updateQuantity(index, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  style={{
                    padding: "5px 10px",
                    border: "1px solid #ddd",
                    backgroundColor: item.quantity <= 1 ? "#f5f5f5" : "white",
                    cursor: item.quantity <= 1 ? "not-allowed" : "pointer",
                    borderRadius: "3px",
                  }}
                >
                  -
                </button>
                <span
                  style={{
                    padding: "5px 15px",
                    border: "1px solid #ddd",
                    borderRadius: "3px",
                  }}
                >
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(index, item.quantity + 1)}
                  style={{
                    padding: "5px 10px",
                    border: "1px solid #ddd",
                    backgroundColor: "white",
                    cursor: "pointer",
                    borderRadius: "3px",
                  }}
                >
                  +
                </button>
              </div>

              <div style={{ textAlign: "right", minWidth: "120px" }}>
                <div style={{ fontWeight: "bold", color: "#2c3e50" }}>
                  {(item.price * item.quantity).toLocaleString("vi-VN")} VNĐ
                </div>
              </div>

              <button
                onClick={() => removeItem(index)}
                style={{
                  padding: "8px 12px",
                  backgroundColor: "#ff4757",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tổng kết */}
      <div
        style={{
          borderTop: "2px solid #ddd",
          paddingTop: "20px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div>
            <h3>Tổng số lượng: {getTotalItems()} sản phẩm</h3>
            <h2 style={{ color: "#e74c3c", margin: 0 }}>
              Tổng tiền: {getTotalPrice().toLocaleString("vi-VN")} VNĐ
            </h2>
          </div>

          <Link
            to="/checkout"
            style={{
              padding: "15px 30px",
              backgroundColor: "#27ae60",
              color: "white",
              textDecoration: "none",
              borderRadius: "5px",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            Thanh toán
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
