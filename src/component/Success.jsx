import { Link } from "react-router-dom";
import "./Success.css";
import logo from "../../images/iteration-1-images/logo.svg";

function Success({ data }) {
  const createdAtText = data?.createdAt
    ? new Date(data.createdAt).toLocaleString("tr-TR")
    : "-";

  if (!data) {
    return (
      <main className="success-page">
        <img src={logo} alt="Teknolojik Yemekler" className="success-logo" />
        <h1>Sipariş bilgisi bulunamadı.</h1>
        <Link to="/pizza" className="success-link">Sipariş ekranına dön</Link>
      </main>
    );
  }

  return (
    <main className="success-page">
      <img src={logo} alt="Teknolojik Yemekler" className="success-logo" />
      <h1 className="success-main-title">
        TEBRİKLER!
        <br />
        SİPARİŞİNİZ ALINDI!
      </h1>
      <div className="success-response">
        <p>Sipariş No: {data.id || "-"}</p>
        <p>Oluşturulma: {createdAtText}</p>
      </div>
    </main>
  );
}

export default Success;
