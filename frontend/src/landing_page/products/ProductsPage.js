import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data,
         advanced charts, an elegant UI, and more. njoy the Kite experience seamlessly on your android and iOS devices."
        tryDemo=""
        LearnMore=" "
        googlePlay=""
        appStore=""
      />

      <RightSection
        ImageURL="media/images/kiteconnect.png"
        ProductName="Kite Connect API"
        ProductDescription="Build powerful trading platform and experiences with our super simple HTTP/JSON APIs.
        If you are a startup, build your investment app and showcase it to our client base."
        LearnMore=""
      />

      <LeftSection
        imageURL="media/images/Coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your demat account.
        Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        LearnMore=" "
        googlePlay=""
        appStore=""
      />

      <RightSection
        ImageURL="media/images/console.png"
        ProductName="Console"
        ProductDescription="The central dashboard for your Quantix account.
        Gain in sights into your trades and investments with in-depth reports and visualizations."
        LearnMore=""
      />

      <LeftSection
        imageURL="media/images/Varsity.png"
        productName="Varsity Mobile"
        productDescription="An easy to grasp collection of stock market lessons with in-depth coverage and illustrations.
        Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        LearnMore=" "
        googlePlay=""
        appStore=""
      />
      <p className="text-center">
        Want to know more about our technology stack? Check out our Quatix.tech
        blog.
      </p>
      <Universe />
    </>
  );
}

export default ProductsPage;
