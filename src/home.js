import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const ShippingIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="#d4af37">
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  );

  const QualityIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="#d4af37">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
    </svg>
  );

  const ReturnIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="#d4af37">
      <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
  );

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f8f8f8 100%)",
          color: "#000000",
          padding: "100px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Logo FASHION với tagline */}
        <div
          style={{
            margin: "0 auto 30px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "4rem",
              fontWeight: "bold",
              color: "#000000",
              letterSpacing: "8px",
              marginBottom: "10px",
              textTransform: "uppercase",
              fontFamily: "'Arial Black', sans-serif",
            }}
          >
            FASHION
          </div>
          <div
            style={{
              fontSize: "1.2rem",
              color: "#d4af37",
              fontWeight: "300",
              letterSpacing: "3px",
              textTransform: "uppercase",
              borderTop: "2px solid #d4af37",
              paddingTop: "10px",
              display: "inline-block",
            }}
          >
            Super Đỉnh Style
          </div>
        </div>

        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "20px",
            color: "#000000",
            fontWeight: "bold",
          }}
        >
          Super Đỉnh Fashion
        </h1>
        <p
          style={{
            fontSize: "1.5rem",
            marginBottom: "30px",
            color: "#d4af37",
            fontWeight: "300",
          }}
        >
          Thời trang nam cao cấp - Phong cách đẳng cấp
        </p>
        <Link
          to="/products"
          style={{
            padding: "15px 30px",
            background: "#d4af37",
            color: "#000000",
            textDecoration: "none",
            borderRadius: "8px",
            fontSize: "1.2rem",
            fontWeight: "bold",
            transition: "all 0.3s ease",
            display: "inline-block",
            border: "2px solid #d4af37",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 25px rgba(212, 175, 55, 0.4)";
            e.target.style.background = "#000000";
            e.target.style.color = "#d4af37";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
            e.target.style.background = "#d4af37";
            e.target.style.color = "#000000";
          }}
        >
          Mua sắm ngay
        </Link>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <h2
          style={{
            color: "#000000",
            marginBottom: "50px",
            fontSize: "2.5rem",
          }}
        >
          Vì sao chọn chúng tôi?
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
            maxWidth: "1200px",
            margin: "40px auto",
          }}
        >
          <div
            style={{
              padding: "40px 20px",
              backgroundColor: "#f8f8f8",
              borderRadius: "10px",
              border: "2px solid #e0e0e0",
              textAlign: "center",
            }}
          >
            <div style={{ marginBottom: "20px" }}>
              <ShippingIcon />
            </div>
            <h3 style={{ color: "#d4af37", marginBottom: "15px" }}>
              Giao hàng nhanh
            </h3>
            <p style={{ color: "#000000" }}>Giao hàng toàn quốc trong 24h</p>
          </div>
          <div
            style={{
              padding: "40px 20px",
              backgroundColor: "#f8f8f8",
              borderRadius: "10px",
              border: "2px solid #e0e0e0",
              textAlign: "center",
            }}
          >
            <div style={{ marginBottom: "20px" }}>
              <QualityIcon />
            </div>
            <h3 style={{ color: "#d4af37", marginBottom: "15px" }}>
              Chất lượng
            </h3>
            <p style={{ color: "#000000" }}>Cam kết chất lượng tốt nhất</p>
          </div>
          <div
            style={{
              padding: "40px 20px",
              backgroundColor: "#f8f8f8",
              borderRadius: "10px",
              border: "2px solid #e0e0e0",
              textAlign: "center",
            }}
          >
            <div style={{ marginBottom: "20px" }}>
              <ReturnIcon />
            </div>
            <h3 style={{ color: "#d4af37", marginBottom: "15px" }}>
              Đổi trả dễ dàng
            </h3>
            <p style={{ color: "#000000" }}>Đổi trả trong 7 ngày</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
