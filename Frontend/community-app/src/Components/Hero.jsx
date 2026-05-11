import welcome from '../assests/welcome.png'
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="py-3 py-md-5">
            <div className="container">
                <div className="position-relative overflow-hidden rounded shadow">

                    <img src={welcome} alt="Welcome Banner" className="img-fluid w-100" style={{ minHeight: "250px", objectFit: "cover" }} />

                    <div className="position-absolute top-0 start-0 w-100 h-100"
                    ></div>

                    <div className="position-absolute top-50 start-50 translate-middle text-center text-md-start text-dark px-3 px-md-5 w-100">
                        <h1 className="fw-bold display-6 display-md-4">
                            Welcome to Community   <br className="d-none d-md-block" />
                            Connect, Share &nbsp; & <br className="d-none d-md-block" />
                            Grow Together
                        </h1>

                        <p className="mt-2 fs-6 fs-md-5">
                            A complete platform for news, directory, <br className="d-none d-md-block" />
                            jobs, business promotions and community updates.
                        </p>
                        <Link className="btn btn-dark btn-lg px-4" to="/signin">
                            Login
                        </Link>
                    </div>



                </div>
            </div>
        </section>
    );
}

export default Hero;
