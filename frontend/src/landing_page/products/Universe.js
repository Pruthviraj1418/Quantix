import React from "react";
import { Link } from "react-router-dom";


function Universe() {
  return (
    <div className="container">
      <div className="row mt-5 border-top text-center">
        <h1 className="text-center mt-3 ">The Quantix Universe</h1>
        <p className="text-center mt-3">
          Extend your trading and investments even further with our partner
          platforms.
        </p>
        <div className="col-4 p-3 mt-5">
          <img className="text-center" src="media/images/smallcaselogo.png" />
          <p className="text-small text-muted mt-5">
            Thematic investment platform{" "}
          </p>
          <img
            style={{ width: "180px", marginTop: "60px" }}
            src="media/images/zerodhaFundhouse.png"
          />
          <p className="text-small text-muted mt-5">Assset management </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img style={{ width: "160px" }} src="media/images/streaklogo.png" />
          <p className="text-small text-muted mt-5">
            Algo & strategy platform{" "}
          </p>
          <img
            style={{ width: "150px", marginTop: "60px", height: "40px" }}
            src="media/images/goldenpiLogo.png"
          />
          <p className="text-small text-muted mt-5">Bonds trading platform </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            style={{ width: "160px", height: "50px" }}
            src="media/images/sensibullLogo.svg"
          />
          <p className="text-small text-muted mt-5">
            Options trading platform{" "}
          </p>
          <img
            style={{ width: "110px", marginTop: "60px", height: "50px" }}
            src="media/images/dittoLogo.png"
          />
          <p className="text-small text-muted mt-5">Insurance</p>
        </div>
        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup/Login
        </Link>
      </div>
    </div>
  );
}

export default Universe;
