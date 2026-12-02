import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const labels = {
  username: "نام کاربری",
  password: "رمز عبور",
  firstname: "نام",
  lastname: "نام خانوادگی",
  email: "ایمیل",
  number_id: "کد ملی",
  phone: "تلفن (اختیاری)",
  job: "شغل (اختیاری)",
};

export default function Register() {
    const navigate = useNavigate();
    const [form,setForm] = useState({
            username: "",
            password: "",
            firstname: "",
            lastname: "",
            email: "",
            number_id: "",
            phone: "",
            job: "",
});
 const [errors, setErrors] = useState({});
 const [loading, setLoading] = useState(false);
 const changehandler = (e) =>{
    setForm({ ...form, [e.target.name]: e.target.value });
 }
 const handleSubmit = async (e) => {
     e.preventDefault();
     setErrors({});
     try {
        await api.post("/register/", form);
        navigate("/login");

     }catch (error){
        setErrors(error.response?.data || { detail: "خطا در ارتباط با سرور" });
     }finally {
        setLoading(false);
     }
 };
     return(
       <div className="container py-5" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-4">ثبت‌نام</h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  {Object.keys(form).map((name) => {
                    const half = ["firstname", "lastname", "phone", "job"].includes(name);
                    return (
                      <div key={name} className={half ? "col-12 col-sm-6" : "col-12"}>
                        <label htmlFor={name} className="form-label">
                          {labels[name]}
                        </label>
                        <input
                          id={name}
                          name={name}
                          type={name === "password" ? "password" : name === "email" ? "email" : "text"}
                          className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                          value={form[name]}
                          onChange={changehandler}
                        />
                        {errors[name] && (
                          <div className="invalid-feedback">
                            {[].concat(errors[name]).join(" ")}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {errors.detail && (
                  <div className="alert alert-danger mt-3 mb-0">{errors.detail}</div>
                )}

                <button type="submit" className="btn btn-primary w-100 mt-4" disabled={loading}>
                  {loading ? "در حال ارسال..." : "ثبت‌نام"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}