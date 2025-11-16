import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

function LoginPage() {
  const [email, setEmail] = useState("23661035@email.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const autoRegisterAndLogin = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Đang thử đăng ký tài khoản...");

      // Bước 1: Thử đăng ký
      const { data: signUpData, error: signUpError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password: password,
        });

      if (signUpError) {
        if (signUpError.message.includes("already exists")) {
          console.log("Tài khoản đã tồn tại, thử đăng nhập...");
          await handleDirectLogin();
          return;
        }
        throw signUpError;
      }

      console.log("Đăng ký thành công:", signUpData);

      if (signUpData.user) {
        setTimeout(async () => {
          await handleDirectLogin();
        }, 1000);
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error);
      setError(`Lỗi: ${error.message}`);
      setLoading(false);
    }
  };

  const handleDirectLogin = async () => {
    try {
      console.log("Đang đăng nhập...");

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;

      console.log("Đăng nhập thành công:", data.user);
      alert("Đăng nhập thành công!");
      navigate("/admin");
    } catch (loginError) {
      console.error("Lỗi đăng nhập:", loginError);
      setError(`Lỗi đăng nhập: ${loginError.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await autoRegisterAndLogin();
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{ textAlign: "center", marginBottom: "30px", color: "#2c3e50" }}
      >
        Đăng nhập Quản trị
      </h2>

      {error && (
        <div
          style={{
            padding: "10px",
            backgroundColor: "#ffebee",
            color: "#c62828",
            borderRadius: "5px",
            marginBottom: "20px",
            border: "1px solid #ffcdd2",
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Email:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "5px",
              fontSize: "16px",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Mật khẩu:
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "5px",
              fontSize: "16px",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#95a5a6" : "#3498db",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {loading ? "Đang xử lý..." : "Đăng nhập / Tự động đăng ký"}
        </button>
      </form>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#f8f9fa",
          borderRadius: "5px",
          fontSize: "14px",
          color: "#666",
        }}
      >
        <strong>Thông tin tài khoản:</strong>
        <br />
        Email: 23661035@email.com
        <br />
        Password: 123456
        <br />
        <br />
        <strong>Chức năng:</strong>
        <br />
        • Nếu tài khoản chưa có sẽ tự động đăng ký
        <br />• Nếu đã có sẽ đăng nhập trực tiếp
      </div>

      {/* Nút reset để test */}
      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "8px 16px",
            backgroundColor: "#95a5a6",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Reset Trang
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
