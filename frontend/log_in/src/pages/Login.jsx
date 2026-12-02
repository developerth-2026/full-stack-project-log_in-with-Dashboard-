import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const changehandler = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/token/", form);
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/profile");
    } catch (error) {
      setError("نام کاربری یا رمز عبور اشتباه است.");
    } finally {
      setLoading(false);
    }
  };
    return (
         <div className="container py-5" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-4">ورود</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">نام کاربری</label>
                  <input id="username" name="username" className="form-control"
                    value={form.username} onChange={changehandler} />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">رمز عبور</label>
                  <input id="password" name="password" type="password" className="form-control"
                    value={form.password} onChange={changehandler} />
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "در حال ورود..." : "ورود"}
                </button>
              </form>
              <p className="text-center mt-3 mb-0">
                حساب ندارید؟ <Link to="/register">ثبت‌نام</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    )

}
