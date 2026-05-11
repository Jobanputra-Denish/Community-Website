import React from "react";
import { Container,Row,Col,Card,Button,} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ArrowRight,Briefcase,TrendingUp,Users,Building2,} from "lucide-react";
import job from "../../assests/job.png";
import business from "../../assests/business.jpg";

function Dashboard() {

    const navigate = useNavigate();

    const stats = [
        {
            number: "120+",
            title: "Jobs",
            icon: <Briefcase size={20} />,
        },
        {
            number: "8",
            title: "Events",
            icon: <TrendingUp size={20} />,
        },
        {
            number: "45+",
            title: "Businesses",
            icon: <Users size={20} />,
        },
        {
            number: "50+",
            title: "Companies",
            icon: <Building2 size={20} />,
        },
    ];

    return (
        <>
            <Container fluid className="dashboard-container p-lg-4 p-3">

                <div className="dashboard-header">

                    <h1 className="dashboard-title">
                        Dashboard
                    </h1>

                    <p className="dashboard-subtitle">
                        Welcome back  Explore jobs, business growth,
                        and opportunities from your dashboard.
                    </p>

                </div>

                <Row className="g-3 mb-4">

                    {stats.map((item, index) => (

                        <Col lg={3} md={6} key={index}>

                            <div className="minimal-stat-card">

                                <div className="minimal-icon">
                                    {item.icon}
                                </div>

                                <div>

                                    <h4>{item.number}</h4>

                                    <p>{item.title}</p>

                                </div>

                            </div>

                        </Col>

                    ))}

                </Row>

                {/* Main Cards */}
                <Row className="g-4">

                    {/* Job Card */}
                    <Col lg={6}>

                        <Card className="dashboard-card border-0">

                            <Row className="align-items-center">

                                <Col md={6}>

                                    <span className="dashboard-badge">
                                        Career
                                    </span>

                                    <h3 className="fw-bold mt-3 mb-3">
                                        Recommended Jobs
                                    </h3>

                                    <p className="text-muted mb-4">
                                        Find opportunities based on your
                                        profile, skills, and interests.
                                    </p>

                                    <Button
                                        className="dashboard-btn"
                                        onClick={() =>
                                            navigate("/dashboard/jobCard")
                                        }
                                    >
                                        View Jobs
                                        <ArrowRight size={18} />
                                    </Button>

                                </Col>

                                <Col md={6} className="text-center" >

                                    <img src={job}  alt="Job Portal" className="dashboard-image img-fluid" />
                                </Col>
                            </Row>
                        </Card>

                    </Col>

                    {/* Business Card */}
                    <Col lg={6}>

                        <Card className="dashboard-card border-0">

                            <Row className="align-items-center">

                                <Col md={6}>

                                    <span className="dashboard-badge business">
                                        Business
                                    </span>

                                    <h3 className="fw-bold mt-3 mb-3">
                                        Promote Your Business
                                    </h3>

                                    <p className="text-muted mb-4">
                                        Showcase products and services to thousands of users.
                                    </p>

                                    <Button
                                        className="dashboard-btn"
                                        onClick={() =>navigate("/dashboard/business")}
                                    >
                                        View Listings
                                        <ArrowRight size={18} />
                                    </Button>

                                </Col>

                                <Col
                                    md={6}
                                    className="text-center"
                                >

                                    <img
                                        src={business}
                                        alt="Business"
                                        className="dashboard-image img-fluid"
                                    />

                                </Col>

                            </Row>

                        </Card>

                    </Col>

                </Row>

               
            </Container>

            {/* CSS */}
            <style jsx>{`

                .dashboard-container{
                    background:#f6f8fc;
                    min-height:100vh;
                }

                /* HEADER */

                .dashboard-header{
                    margin-bottom:28px;
                }

                .dashboard-title{
                    font-size:2.2rem;
                    font-weight:700;
                    color:#111827;
                    margin-bottom:8px;
                }

                .dashboard-subtitle{
                    color:#6b7280;
                    max-width:650px;
                    font-size:0.98rem;
                }

                /* STATS */

                .minimal-stat-card{
                    background:white;
                    border-radius:20px;
                    padding:18px 20px;
                    display:flex;
                    align-items:center;
                    gap:16px;
                    border:1px solid #eef2f7;
                    transition:0.3s ease;
                }

                .minimal-stat-card:hover{
                    transform:translateY(-4px);

                    box-shadow:
                        0 8px 24px
                        rgba(15,23,42,0.06);
                }

                .minimal-icon{
                    width:50px;
                    height:50px;
                    border-radius:14px;
                    background:#eff6ff;
                    color:#2563eb;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    flex-shrink:0;
                }

                .minimal-stat-card h4{
                    margin:0;
                    font-size:1.2rem;
                    font-weight:700;
                    color:#111827;
                }

                .minimal-stat-card p{
                    margin:2px 0 0;
                    color:#6b7280;
                    font-size:0.9rem;
                }

                /* MAIN CARDS */

                .dashboard-card{
                    border-radius:24px;
                    padding:28px;
                    background:white;
                    border:1px solid #edf2f7;
                    transition:0.3s ease;
                    height:100%;
                }

                .dashboard-card:hover{
                    transform:translateY(-4px);

                    box-shadow:
                        0 12px 30px
                        rgba(15,23,42,0.06);
                }

                .dashboard-badge{
                    background:#eef2ff;
                    color:#4338ca;
                    padding:7px 14px;
                    border-radius:30px;
                    font-size:0.82rem;
                    font-weight:600;
                }

                .dashboard-badge.business{
                    background:#ecfdf5;
                    color:#059669;
                }

                .dashboard-btn{
                    background:#2563eb;
                    border:none;
                    border-radius:12px;
                    padding:11px 20px;
                    display:inline-flex;
                    align-items:center;
                    gap:8px;
                    font-weight:600;
                }

                .dashboard-btn:hover{
                    background:#1d4ed8;
                }

                .dashboard-image{
                    max-height:190px;
                    object-fit:contain;
                }

                /* SMALL CARDS */

                .small-dashboard-card{
                    background:white;
                    border-radius:22px;
                    padding:24px;
                    border:1px solid #edf2f7;
                    height:100%;
                }

                .section-title{
                    font-size:1.05rem;
                    font-weight:700;
                    margin-bottom:20px;
                    color:#111827;
                }

                /* RESPONSIVE */

                @media(max-width:768px){

                    .dashboard-title{
                        font-size:1.8rem;
                    }

                    .dashboard-card,
                    .small-dashboard-card{
                        padding:22px;
                    }

                    .dashboard-image{
                        max-height:160px;
                        margin-top:15px;
                    }

                }

            `}</style>
        </>
    );
}

export default Dashboard;