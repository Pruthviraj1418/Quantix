import React from "react";

function Hero() {
  return (
    <section className="container-fluid " id="supportHero">
      <div id="supportWrapper">
        <h4 className="mt-5 ">
          <i class="fa-solid fa-headset"></i> Support Portal
        </h4>
        <a className="mt-5" href="#" style={{ color: "white" }}>
          Track tickets <i class="fa-solid fa-arrow-right-long"></i>
        </a>
      </div>
      <div className="row p-5 mx-3">
        <div className="col-6 p-5 ">
          <h4>
            Search for an answer of browse help topics to create a ticket :
          </h4>
          <input placeholder="E.g How do i activate F&O" />
          <a href="#" style={{ color: "white", marginRight: "40px" }}>
            Track account opening
          </a>
          <a href="#" style={{ color: "white", marginRight: "40px" }}>
            Track segment activation
          </a>
          <a href="#" style={{ color: "white", marginRight: "40px" }}>
            Intraday margins
          </a>
          <br />
          <a href="#" style={{ color: "white", marginRight: "40px" }}>
            Kite user manual
          </a>
        </div>
        <div className="col-6 mt-5">
          <h5 className="mx-5">Featured</h5>
          <ul className="mx-4">
            <li>
              <a href="#" style={{ color: "white" }}>
                1. Current Takeovers and Delisting -January 2024
              </a>
            </li>
            <li>
              <a href="#" style={{ color: "white" }}>
                2. Latest Intradav Leverages- MIS & CO
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
