import React from "react";
import visionImg from "../assests/about2.jpg";   // You will add image in assets folder

function Aboutvision() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src={visionImg}
              alt="Our Vision"
              className="img-fluid rounded shadow"
            />
          </div>


          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Our Vision</h2>

            <p className="text-muted">
              To build a strong and connected digital community platform where people can share knowledge, explore opportunities, and grow together in a trusted environment.
            </p>

            <ul className="list-unstyled mt-4">
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-black me-2"></i>
                Strengthen community connections
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-black me-2"></i>
                Provide trusted and verified information
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-black me-2"></i>
                Support businesses and professionals
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-black me-2"></i>
                Create opportunities for growth
              </li>
            </ul>

            <button className="btn btn-dark mt-3">
              Join the Community
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Aboutvision;
