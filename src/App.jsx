import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Browse from './pages/Browse';
import ComponentDetail from './pages/ComponentDetail';
import UploadComponent from './pages/UploadComponent';
import SearchResults from './pages/SearchResults';
import AdminPanel from './pages/AdminPanel';
import UserProfile from './pages/UserProfile';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-dark">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/component/:id" element={<ComponentDetail />} />
            <Route path="/upload" element={<UploadComponent />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/profile/:id" element={<UserProfile />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
