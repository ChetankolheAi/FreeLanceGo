import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/HomeComponents/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

// import Navbar from "./Components/Navbar";
import FreelancerNavbar from "./Components/Freelancer/FreelancerNavbar";
//import ClientNavbar from "./Components/Client/ManagePages/ClientNavbar";

import Footer from "./Components/Footer";
import RobotAssistant from "./Components/RobotAssistant";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import FreelancerProfile from "./Components/Freelancer/FreelancerProfile";
import FreelancerDashboard from "./Pages/Freelancer/FreelancerDashboard";

import RecommendedProjects from "./Pages/Freelancer/RecommendedProjects";
import EarningsPayments from "./Pages/Freelancer/EarningsPayments";
import BrowseProjects from "./Components/Freelancer/BrowseProjects";
import MyProposals from "./Components/Freelancer/MyProposals";

import ClientDashboard from "./Components/Client/ManagePages/ClientDashboard";
import BrowseFreelancers from "./Components/Client/ManagePages/BrowseFreelancers";
import PostProject from "./Components/Client/ManagaeProjects/PostProject";
import ActiveProjects from "./Components/Client/ManagaeProjects/ActiveProjects";
import AllProjects from "./Components/Client/ManagaeProjects/AllProjects";
import ClientPaymentHistory from "./Components/Client/ManagePayments/ClientPaymentHistory";
import PaymentsEscrow from "./Components/Client/ManagePayments/PaymentsEscrow";
import Contracts from "./Components/Client/ManageContracts/Contracts";
import ClientProposals from "./Components/Client/ClientProposals";
import ClientProfile from "./Components/Client/ManageProfile/ClientProfile";
import MyProjects from "./Components/Freelancer/MyProjects";
import AllContracts from "./Components/Freelancer/AllContracts";
import EditFreelancerProfile from "./Components/Freelancer/EditFreelancerProfile";
function App() {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
    <FreelancerNavbar/>
    {/* <ClientNavbar/> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />



        <Route path="/freelancer/ProfilePage" element={<FreelancerProfile />} />
        <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
        <Route path="/freelancer/RecommendedProjects" element={<RecommendedProjects />} />
        <Route path="/freelancer/EarningsPayments" element={<EarningsPayments />} />
        <Route path="/freelancer/browse-projects" element={<BrowseProjects />} />
        <Route path="/freelancer/proposals" element={<MyProposals />} />
        <Route path="/freelancer/all-projects" element={<MyProjects />} />
        <Route path="/freelancer/all-contracts" element={<AllContracts />} />
        <Route path="/freelancer/edit-profile" element={<EditFreelancerProfile />} />
        
        <Route path="/client/dashboard" element={<ClientDashboard/>} />
        <Route path="/client/browse-freelancer" element={<BrowseFreelancers/>} />
        <Route path="/client/post-project" element={<PostProject/>} />
        <Route path="/client/active-projects" element={<ActiveProjects/>} />
        <Route path="/client/all-projects" element={<AllProjects/>} />
        <Route path="/client/payment-history" element={<ClientPaymentHistory/>} />
        <Route path="/client/payment-escrow" element={<PaymentsEscrow/>} />
        <Route path="/client/contracts" element={<Contracts/>} />
        <Route path="/client/proposals" element={<ClientProposals/>} />
        <Route path="/client/profile" element={<ClientProfile/>} />

      </Routes>

      <Footer />
      <RobotAssistant />
    </BrowserRouter>
  );
}

export default App;