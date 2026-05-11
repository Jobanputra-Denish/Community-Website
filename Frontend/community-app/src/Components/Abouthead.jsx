import about from '../assests/about1.jpg'

function Abouthead() {
    return (
        <>
            <section className="py-5 bg-light">
                <div className="container">
                    <h1 className="fw-bold mb-5 text-center">
                        About Our Community Platform
                    </h1>
                    <div className="row align-items-center mb-3">

                        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
                            <img src={about} alt="User Management" className="img-fluid" />
                        </div>
                        <div className="col-12 col-md-6">
                            <h1 className="fw-bold mb-3 text-center">
                               Who We Are
                            </h1>

                            <p className="text-muted fs-5 mb-3">
                                We are a dedicated community platform created to bring people together through information, opportunities, and connections. Our goal is to build a strong digital space where members can share knowledge, explore opportunities, and stay updated with community activities.
                            </p>
                        </div>


                    </div>



                </div>
            </section>
        </>
    )
}

export default Abouthead;