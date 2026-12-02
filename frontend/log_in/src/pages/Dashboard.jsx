import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
export default function Dashboard() {
    const navigate = useNavigate();
    const [profile,setProfile] = useState(null)
    const [error, setError] = useState("");

    useEffect(()=>{
        api
      .get("/me/")
      .then((res) => setProfile(res.data))
      .catch(() => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login", { replace: true });
      });
  }, [navigate])

   const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login", { replace: true });
  };

   if (!profile) {
    return (
      <div className="container py-5 text-center" dir="rtl">
        <div className="spinner-border" role="status" />
      </div>
    );
  }
  const fields = [
    { label: "نام کاربری", value: profile.username },
    { label: "ایمیل", value: profile.email },
    { label: "کد ملی", value: profile.number_id },
    { label: "تلفن", value: profile.phone || "—" },
    { label: "شغل", value: profile.job || "—" },
  ];


  return (
    <div className="container py-5" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h3 className="mb-1">
                    سلام، {profile.firstname} {profile.lastname} 👋
                  </h3>
                  <span className="text-muted">به داشبورد خود خوش آمدید</span>
                </div>
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                  خروج
                </button>
              </div>

              <hr />

              <div className="row g-3">
                {fields.map((f) => (
                  <div key={f.label} className="col-12 col-sm-6">
                    <div className="p-3 bg-light rounded">
                      <div className="text-muted small">{f.label}</div>
                      <div className="fw-semibold">{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}
