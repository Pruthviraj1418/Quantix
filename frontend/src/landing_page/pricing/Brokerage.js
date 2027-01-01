import React from "react";

function Brokrage() {
  return (
    <div className="container border-top">
      <div className="row mt-5 ">
        <div className="col-8 ">
          <a href="#" style={{ textDecoration: "none" }}>
            <h5 className=" mb-5 text-center">Brokerage calculator</h5>
          </a>
          <ul>
            <li className="mt-4 text-muted">
              Call & Trade and RMS auto-squareoff: Additional charges of 50 +
              GST per order.
              <li className="mt-4 text-muted">
                Digital contract notes will be sent via e-mail.
              </li>
              <li className="mt-4 text-muted">
                Physical copies of contract notes, if required, shall be charged
                20 per contract note. Courier charges apply.
              </li>
              <li className="mt-4 text-muted">
                For NRI account (non-PIS), 0.5% or ₹100 per executed order for
                equity (whichever is lower).
              </li>
              <li className="mt-4 text-muted">
                For NRI account (PIS), 0.5% or ₹200 per executed order for
                equity (whichever is lower).
              </li>
              <li className="mt-4 text-muted">
                If the account is in debit balance, any order placed will be
                charged 40 per executed order instead of 20 per executed order.
              </li>
            </li>
          </ul>
        </div>
        <div className="col">
          <a href="#" style={{ textDecoration: "none" }}>
            <h5>List of charges</h5>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokrage;
