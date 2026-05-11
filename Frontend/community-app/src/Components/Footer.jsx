function Footer() {
    return (
        <footer className="bg-black text-light pt-5 pb-3">
            <div className="container">
                <div className="row gy-4">

                    <div className="col-6 col-md-3">
                        <h6 className="fw-semibold fs-5">Product</h6>
                        <ul className="list-unstyled small">
                            <li><a href="#" className="text-decoration-none text-white fs-6">Home</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Features</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Dashboard</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Documentation</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Contact</a></li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-3">
                        <h6 className="fw-semibold fs-5">Security</h6>
                        <ul className="list-unstyled small">
                            <li><a href="#" className="text-decoration-none text-white fs-6">Authentication</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Access Control</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Data Protection</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">System Status</a></li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-3">
                        <h6 className="fw-semibold fs-5">Legal</h6>
                        <ul className="list-unstyled small">
                            <li><a href="#" className="text-decoration-none text-white fs-6">Privacy Policy</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Terms of Service</a></li>
                            <li><a href="#" className="text-decoration-none text-white fs-6">Security</a></li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-3 text-md-start">
                        <h6 className="fw-semibold fs-5">Follow Us</h6>
                        <div className="d-flex gap-3 justify-content-md-start">
                            <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="text-white fs-5"><i className="bi bi-linkedin"></i></a>
                            <a href="#" className="text-white fs-5"><i className="bi bi-youtube"></i></a>
                            <a href="#" className="text-white fs-5"><i className="bi bi-instagram"></i></a>
                        </div>
                    </div>

                </div>

                <hr className="border-secondary mt-4" />
                <div className="text-center small text-white">
                    © 2025 User Management System. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
