import React from "react";

function Hero() {
  return (
    <div className="container border-bottom">
      <div className="row mt-5 mb-5 text-center">
        <h1>Pricing</h1>
        <p className="mt-4">
          Free equity investments and flat ₹20 traday and F&O trades
        </p>

        <div className="col-4 text-center mt-5">
          <img src="media/images/pricingEquity.svg" />
          <h1 className="fs-3 p-3">Free equity delivery</h1>
          <p className="text-muted">
            {" "}
            All equity delivery investments(NSE, BSE),
            <br /> are absolutely free -- ₹0 brokerage{" "}
          </p>
        </div>
        <div className="col-4 text-center mt-5">
          <img src="media/images/intradayTrades.svg" />
          <h1 className="fs-3 p-3 ">Intraday and F&O trades</h1>
          <p className="text-muted">
            Flat Rs. 20 or 0.03% (whichever is lower)
            <br /> per executed order on intraday trades across
            <br /> equity, currency, and commodity trades
          </p>
        </div>
        <div className="col-4 text-center mt-5">
          <img src="media/images/pricingEquity.svg" />
          <h1 className="fs-3 p-3 ">Free direct MF</h1>
          <p className="text-muted">All direct mutual fund ivestments are absolutely free -- ₹0 comissions & DP charges </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
