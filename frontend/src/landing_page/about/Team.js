import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row text-center border-top">
        <h1 className=" mt-5 ">People</h1>
      </div>
      <div className="row text-center ">
        <div
          className="col-6 mt-4 p-5 text-center"
          style={{ lineHeight: "1.8rem" }}
        >
          <img
            src="media/images/team.jpg"
            alt="Team"
            style={{ width: "45%", borderRadius: "100%", width: "200px" }}
          />
          <h6 className="mt-3">
            <i>Pruthviraj Yadav</i>
          </h6>
          <p>Founder, CEO</p>
        </div>
        <div className="col-6 mt-4 p-5" style={{ lineHeight: "1.8rem" }}>
          <p>
            Pruthviraj founded Quantix with a passion for technology and a vision to make trading platforms simpler and more accessible.
          </p>
          <p>
            What started as a development project inspired by Zerodha represents his journey of learning, experimenting, and building modern web
            applications.
          </p>
          <p>
            {" "}
            He is an aspiring software engineer with a interest in full-stack
            development and problem-solving.
          </p>
          <p>
            {" "}
            Connect on{" "}
            <a style={{ textDecoration: "none" }} href="">
              GitHub{" "}
            </a>{" "}
            /
            <a style={{ textDecoration: "none" }} href="">
              LinkedIn{" "}
            </a>{" "}
            /
            <a style={{ textDecoration: "none" }} href="">
              Portfolio
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
