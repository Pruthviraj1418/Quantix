import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row text-center">
        <h1 className="fs-3 mt-5 mb-5">
          {" "}
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>
      <div className="row text-center border-top">
        <div className="col-6 mt-4 p-5" style={{ lineHeight: "1.8rem" }}>
          <p>
            We kick-started Quantix with the goal of removing the friction that
            everyday traders and investors face in India when it comes to cost,
            clarity, and execution speed.
            <br/><br/> The name Quantix reflects our focus on quantitative precision and modern technology—bringing
            institutional-grade tools to retail participants. 
            <br/><br/>Today, our transparent pricing models and in-house full-stack engineering power
            a fast, reliable trading ecosystem built for simplicity.
            <br/><br/> Thousands of active users rely on our platform every day to track markets,
            manage portfolios, and execute trades seamlessly across equities,
            derivatives, and mutual funds.
          </p>
        </div>
        <div className="col-6 mt-4 p-5" style={{ lineHeight: "1.8rem" }}>
          <p>
            In addition, we build open learning resources and community-driven
            tools to help new retail investors understand market fundamentals,
            risk management, and data-backed decision-making.
            <br/><br/> <a href="" style={{ textDecoration: 'none' }}>Quantix Labs</a>, our
            product innovation wing, continuously experiments with cleaner
            analytics, real-time visualizations, and smarter portfolio insights
            to make investing more accessible.
            <br/><br/> And yet, we are always building
            something new every day. Check out our latest releases on our blog
            or explore what our community is saying about us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
