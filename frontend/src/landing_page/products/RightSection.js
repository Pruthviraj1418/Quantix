import React from "react";

function RightSection({
  ImageURL,
  ProductName,
  ProductDescription,
  LearnMore,
}) {
  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-6">
          <h1 className="mt-5">{ProductName}</h1>
          <p className="mt-2">{ProductDescription}</p>
          <a style={{ textDecoration: "none" }} href={LearnMore}>
            LearnMore <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="col-6">
          <img  src={ImageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
