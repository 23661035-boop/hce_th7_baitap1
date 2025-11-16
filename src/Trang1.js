import React from "react";

function Trang1() {
  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1
        style={{ textAlign: "center", marginBottom: "40px", color: "#2c3e50" }}
      >
        Giới thiệu về Super Đỉnh Fashion
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
          marginBottom: "50px",
        }}
      >
        <div>
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500"
            alt="Cửa hàng thời trang"
            style={{
              width: "100%",
              borderRadius: "10px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          />
        </div>
        <div>
          <h2 style={{ color: "#e74c3c", marginBottom: "20px" }}>
            Câu chuyện của chúng tôi
          </h2>
          <p style={{ lineHeight: "1.8", fontSize: "16px", color: "#555" }}>
            Super Đỉnh Fashion được thành lập với sứ mệnh mang đến những sản
            phẩm thời trang nam chất lượng cao với giá cả hợp lý. Chúng tôi tin
            rằng phong cách không chỉ là mặc đẹp mà còn là cách thể hiện cá tính
            và sự tự tin của mỗi người đàn ông.
          </p>
          <p style={{ lineHeight: "1.8", fontSize: "16px", color: "#555" }}>
            Với đội ngũ thiết kế tài năng và nhân viên tận tâm, chúng tôi không
            ngừng sáng tạo để mang đến những xu hướng thời trang mới nhất, phù
            hợp với phong cách sống hiện đại.
          </p>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "40px",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2c3e50", marginBottom: "30px" }}>
          Giá trị cốt lõi
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
          }}
        >
          <div>
            <h3 style={{ color: "#e74c3c" }}>🎯 Chất lượng</h3>
            <p>Cam kết chất lượng sản phẩm tốt nhất với giá thành hợp lý</p>
          </div>
          <div>
            <h3 style={{ color: "#e74c3c" }}>💝 Dịch vụ</h3>
            <p>Đội ngũ chăm sóc khách hàng 24/7, hỗ trợ tận tâm</p>
          </div>
          <div>
            <h3 style={{ color: "#e74c3c" }}>🚀 Đổi mới</h3>
            <p>Luôn cập nhật xu hướng thời trang mới nhất</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Trang1;
