import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import { Link } from "react-router-dom";

function ListProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetchProducts();
    updateCartCount();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from("products").select("*");

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalItems);
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        Đang tải sản phẩm...
      </div>
    );
  }

  if (error) {
    return <div style={{ padding: "20px", color: "red" }}>Lỗi: {error}</div>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1>Danh sách sản phẩm</h1>
        <Link
          to="/cart"
          style={{
            padding: "10px 20px",
            backgroundColor: "#e74c3c",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            position: "relative",
          }}
        >
          🛒 Giỏ hàng
          {cartCount > 0 && (
            <span
              style={{
                backgroundColor: "#ff4757",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                fontSize: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              padding: "20px",
              backgroundColor: "white",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "15px",
                }}
              />
            )}

            <h3
              style={{
                margin: "0 0 10px 0",
                fontSize: "18px",
                color: "#2c3e50",
                minHeight: "50px",
              }}
            >
              {product.name}
            </h3>

            <p
              style={{
                color: "#666",
                marginBottom: "15px",
                fontSize: "14px",
                lineHeight: "1.4",
                minHeight: "40px",
              }}
            >
              {product.description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  color: "#e74c3c",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                {product.price?.toLocaleString("vi-VN")} VNĐ
              </span>

              <div style={{ display: "flex", gap: "10px" }}>
                <Link
                  to={`/product/${product.id}`}
                  style={{
                    padding: "8px 12px",
                    border: "1px solid #3498db",
                    color: "#3498db",
                    textDecoration: "none",
                    borderRadius: "5px",
                    fontSize: "14px",
                  }}
                >
                  Chi tiết
                </Link>

                <button
                  onClick={() => addToCart(product)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#e74c3c",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Thêm giỏ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListProducts;
