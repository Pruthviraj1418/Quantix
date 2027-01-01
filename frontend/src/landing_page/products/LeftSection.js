import React from "react";

function Leftsection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  LearnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row mt-5 p-3">
        <div className="col-6">
          <img src={imageURL} />
        </div>
        <div className="col-6 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className=" d-flex gap-3">
            <a href={tryDemo} style={{ textDecoration: 'none' }}>
              Try Demo <i class="fa-solid fa-arrow-right-long"></i>
            </a>
            <a href={LearnMore} style={{ textDecoration: 'none' }}>
              Learn More <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
          <div className="mt-4  d-flex gap-4">
            <a href={googlePlay}>
              <img src="/media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img src="/media/images/appStoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leftsection;
