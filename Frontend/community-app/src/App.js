import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Components/Navbar';
import Signin from './pages/Signin';
import Home from './pages/Home';
import About from './pages/About';
import Forgot from './pages/Forgot';
import Signup from './pages/Signup';
import Footer from './Components/Footer'
import Service from './pages/Service';
import Contact from './pages/Contact';
import UserLayout from './Dashboard/User/UserLayout';
import AdminLayout from './Dashboard/Admin/AdminLayout';
import BusinessDirectory from './Dashboard/User/Directory';
import FormDirectory from './Dashboard/User/DirectoryForm';
import Job from './Dashboard/User/Job';
import FormJob from './Dashboard/User/JobForm';
import PendingDirectory from './Dashboard/Admin/BusinessDirectoryAdmin/PendingDirectory';
import ApprovedDirectory from './Dashboard/Admin/BusinessDirectoryAdmin/ApprovedDirectory';
import RejectedDirectory from './Dashboard/Admin/BusinessDirectoryAdmin/RejectedDirectory';
import HiddenDirectory from './Dashboard/Admin/BusinessDirectoryAdmin/HiddenDirectory';
import MyProfile from './pages/MyProfile';
import PendingJob from './Dashboard/Admin/JobDirectoryAdnmin/PendingJob'
import ApprovedJob from './Dashboard/Admin/JobDirectoryAdnmin/ApprovedJob';
import RejectedJob from './Dashboard/Admin/JobDirectoryAdnmin/RejectedJob';
import ExpireJob from './Dashboard/Admin/JobDirectoryAdnmin/ExpiredJob';
import JobCard from './Dashboard/User/Jobdisplay';
import AllUsers from './Dashboard/Admin/UserManagementAdmin/AllUser';
import AllNews from './Dashboard/Admin/News/AllNews';
import PublishedNews from './Dashboard/Admin/News/PublishedNews';
import DraftNews from './Dashboard/Admin/News/DraftNews';
import ArchiveNews from './Dashboard/Admin/News/ArchiveNews';
import NewsForm from './Dashboard/Admin/News/NewsForm';
import NewsListUser from './Dashboard/User/News'
import AllEvents from './Dashboard/Admin/Community-Event/Allevent';
import EventForm from './Dashboard/Admin/Community-Event/Addevent';
import UpcomingEvent from './Dashboard/Admin/Community-Event/Upcomingevent';
import PastEvent from './Dashboard/Admin/Community-Event/Pastevent';
import EventCard from './Dashboard/User/Event';
import Business from './Dashboard/User/Business';
import CreateBusiness from './Dashboard/User/BusinessForm';
import PendingBusiness from './Dashboard/Admin/BusinessPromotion/PromotionRequest';
import TotalJob from './Dashboard/Admin/Dashboard/TotalJob';
import Dashboard from './Dashboard/User/Dashboard';

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<Signin />} />
          <Route path='/forgot' element={<Forgot />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/MyProfile' element={<MyProfile />}></Route>

          <Route path="/dashboard" element={<UserLayout />}>
            <Route path="MyProfile" element={<MyProfile />} />
            <Route path="directory" element={<BusinessDirectory />} />
            <Route path='directoryform' element={<FormDirectory />} />
            <Route path='job' element={<Job />} />
            <Route path='jobform' element={<FormJob />} />
            <Route path='jobCard' element={<JobCard />} />
            <Route path='dashboard' element={<Dashboard />} />
            <Route path='news' element={<NewsListUser />} />
            <Route path='event' element={<EventCard />} />
            <Route path='business' element={<Business />} />
            <Route path='businessform' element={<CreateBusiness />} />
          </Route>

          <Route path="/dashboardadmin" element={<AdminLayout />}>
            <Route path='Pending-directory' element={<PendingDirectory />}></Route>
            <Route path='Approve-directory' element={<ApprovedDirectory />}></Route>
            <Route path='Reject-directory' element={<RejectedDirectory />}></Route>
            <Route path='Hidden-directory' element={<HiddenDirectory />}></Route>

            <Route path='Pending-job' element={<PendingJob />}></Route>
            <Route path='Approve-job' element={<ApprovedJob />}></Route>
            <Route path='Reject-job' element={<RejectedJob />}></Route>
            <Route path='Expire-job' element={<ExpireJob />}></Route>


            <Route path='All-user' element={<AllUsers />}></Route>

            <Route path='All-news' element={<AllNews />}></Route>
            <Route path='Publish-news' element={<PublishedNews />}></Route>
            <Route path='Draft-news' element={<DraftNews />}></Route>
            <Route path='Archive-news' element={<ArchiveNews />}></Route>
            <Route path='Add-news' element={<NewsForm />}></Route>


            <Route path='All-event' element={<AllEvents />}></Route>
            <Route path='Add-event' element={<EventForm />}></Route>
            <Route path='Upcoming-event' element={<UpcomingEvent />}></Route>
            <Route path='Past-event' element={<PastEvent />}></Route>

            <Route path='Pending-Business' element={<PendingBusiness />}></Route>

            <Route path='Total-job' element={<TotalJob />}></Route>
          </Route>

        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
