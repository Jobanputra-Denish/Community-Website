import about from '../assests/about.png'
import { Link } from "react-router-dom";
function Abouthome() {
    return (
        <>
            <section className="py-5">
                <div className="container">

                    <div className="row align-items-center mb-5">

                        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
                            <img src={about} alt="User Management" className="img-fluid" />
                        </div>
                        <div className="col-12 col-md-6">
                            <h1 className="fw-bold mb-3">
                                About the  Community
                            </h1>

                            <p className="text-muted fs-5 mb-4">
                                This community platform connects people through directories, magazines, employment news, business promotions and more. Our goal is to bring information and opportunities in one place.
                            </p>
                            <Link className='btn btn-dark btn-lg px-4 py-2' to="/dashboard/Dashboard">
                                Dashboard
                            </Link>
                        </div>


                    </div>



                </div>
            </section>
        </>
    )
}

export default Abouthome;