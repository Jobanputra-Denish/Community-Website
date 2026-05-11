import React, { useEffect, useState } from "react";
import axios from "axios";
import { HeartFill, EyeFill, PersonFill, TagFill, Calendar3, ArrowLeft, Heart } from "react-bootstrap-icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NewsListUser() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null); 
  const token = localStorage.getItem("token");

  const fetchNews = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:5000/api/news/admin/published", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNews(data.news);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    try {
      setLikeLoading(id);
      const { data } = await axios.put(
        `http://localhost:5000/api/news/admin/${id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      const updatedNews = (prev) => prev.map((n) => (n._id === id ? { ...n, likes: data.likes } : n));
      setNews(updatedNews);
      
      if (selectedNews && selectedNews._id === id) {
        setSelectedNews({ ...selectedNews, likes: data.likes });
      }
    } catch (error) {
      toast.error("Action failed");
    } finally {
      setLikeLoading(null);
    }
  };

  const handleViewDetails = async (item) => {
    setSelectedNews(item);
    window.scrollTo(0, 0); 
    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/news/admin/${item._id}/views`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNews((prev) => prev.map((n) => (n._id === item._id ? { ...n, views: data.views } : n)));
      setSelectedNews(prev => ({...prev, views: data.views}));
    } catch (e) { console.log("View update failed"); }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (!selectedNews) {
    return (
      <div className="news-wrapper py-5">
        <ToastContainer position="top-right" autoClose={2000} />
        <div className="container">
          <div className="header-section text-center mb-5">
            <h2 className="fw-bold display-5">Latest News</h2>
            <p className="text-muted">Discover stories that matter to you</p>
          </div>

          {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
          ) : (
            <div className="row row-cols-1 row-cols-lg-2 g-4">
              {news.map((item) => (
                <div className="col" key={item._id}>
                  <div className="card list-card border-0 shadow-sm h-100">
                    <div className="row g-0 h-100">
                      <div className="col-md-5">
                        <img 
                          src={`http://localhost:5000/uploads/${item.image}`} 
                          className="list-img" 
                          alt="news" 
                        />
                      </div>
                      <div className="col-md-7 p-4 d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="badge bg-primary-soft text-primary">{item.category}</span>
                          <span className="text-muted small"><HeartFill className="text-danger me-1"/>{item.likes?.length || 0}</span>
                        </div>
                        <h4 className="fw-bold text-dark mb-3">{item.title}</h4>
                        <p className="text-muted small mb-4">{item.description?.slice(0, 100)}...</p>
                        <button 
                          className="btn btn-primary mt-auto rounded-pill fw-bold" 
                          onClick={() => handleViewDetails(item)}
                        >
                          Read Full Story
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <style>{styles}</style>
      </div>
    );
  }

  return (
    <div className="news-wrapper py-5">
      <div className="container bg-white rounded-4 shadow-lg overflow-hidden p-0">
        <div className="row g-0">
         
          <div className="col-lg-4 sidebar-bg p-4 text-white">
            <button className="btn btn-link text-white p-0 mb-4 text-decoration-none" onClick={() => setSelectedNews(null)}>
              <ArrowLeft className="me-2" /> Back to News
            </button>
            
            <img 
              src={`http://localhost:5000/uploads/${selectedNews.image}`} 
              className="img-fluid rounded-4 shadow mb-4 w-100 detail-main-img" 
              alt="news-cover" 
            />

            <div className="sidebar-info-group">
              <h6 className="text-uppercase small fw-bold opacity-75 mb-3">Information</h6>
              
              <div className="d-flex align-items-center mb-3">
                <TagFill className="me-3 fs-5" />
                <div><small className="d-block opacity-75">Category</small><strong>{selectedNews.category}</strong></div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <Calendar3 className="me-3 fs-5" />
                <div><small className="d-block opacity-75">Identity (Slug)</small><strong>{selectedNews.slug}</strong></div>
              </div>

              <div className="d-flex align-items-center mb-4">
                <PersonFill className="me-3 fs-5" />
                <div><small className="d-block opacity-75">Author</small><strong>{selectedNews.createdBy?.name || "Admin"}</strong></div>
              </div>
            </div>

            <hr className="opacity-25" />

            <div className="d-flex gap-3 mt-4">
              <button 
                className={`btn flex-fill rounded-pill fw-bold ${likeLoading === selectedNews._id ? 'btn-light disabled' : 'btn-outline-light'}`}
                onClick={() => handleLike(selectedNews._id)}
              >
                <HeartFill className="me-2" /> {selectedNews.likes?.length || 0} Likes
              </button>
              <div className="btn btn-light flex-fill rounded-pill fw-bold pointer-none" style={{cursor: 'default'}}>
                <EyeFill className="me-2 text-primary" /> {selectedNews.views || 0} Views
              </div>
            </div>
          </div>

          <div className="col-lg-8 p-5">
            <div className="d-flex justify-content-between align-items-start mb-4">
              <h1 className="fw-bold display-6">{selectedNews.title}</h1>
              <button className="btn-close d-lg-none" onClick={() => setSelectedNews(null)}></button>
            </div>

            <div className="summary-box p-4 rounded-4 mb-5">
              <h5 className="fw-bold text-primary mb-2">Brief Summary</h5>
              <p className="text-muted mb-0 lead fs-6">{selectedNews.description}</p>
            </div>

            <div className="full-content">
              <h5 className="fw-bold mb-3">Full Story</h5>
              <div className="content-text">
                {selectedNews.content}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{styles}</style>
    </div>
  );
}

const styles = `
  .news-wrapper { background: #f0f2f5; min-height: 100vh; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
  
  /* Grid Card Styling */
  .list-card { border-radius: 20px; transition: 0.3s ease; overflow: hidden; }
  .list-card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important; }
  .list-img { width: 100%; height: 100%; object-fit: cover; min-height: 220px; }
  .bg-primary-soft { background: #e7f0ff; color: #0d6efd; }
  
  /* Detail View Sidebar */
  .sidebar-bg { background: linear-gradient(135deg, #0d6efd 0%, #003d99 100%); }
  .detail-main-img { height: 250px; object-fit: cover; }
  .sidebar-info-group { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; }
  
  /* Content Styling */
  .summary-box { background: #f8fbff; border-left: 5px solid #0d6efd; }
  .content-text { line-height: 1.8; color: #444; font-size: 1.1rem; white-space: pre-line; }
  
  .pointer-none { pointer-events: none; }
`;

export default NewsListUser;