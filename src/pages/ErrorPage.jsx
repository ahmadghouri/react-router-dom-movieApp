import "./ErrorPage.css";
import { NavLink, useNavigate } from "react-router-dom";
function ErrorPage() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    console.log(navigate);
    // navigate("/")
    navigate(-1);
  };
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <NavLink to="/" className="back-home">
        Go Back Home
      </NavLink>
      <button className="btn" onClick={handleGoBack}>
        Go Back
      </button>
    </div>
  );
}

export default ErrorPage;
