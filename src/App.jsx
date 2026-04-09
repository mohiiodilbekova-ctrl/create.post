import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import AddPost from './pages/AddPost';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ 
          padding: '15px', 
          background: '#2c3e50', 
          color: 'white',
          marginBottom: '20px'
        }}>
          <Link to="/" style={{ margin: '10px', color: 'white', textDecoration: 'none' }}>
            🏠 Home
          </Link>
          <Link to="/add" style={{ margin: '10px', color: 'white', textDecoration: 'none' }}>
            ➕ Add Post
          </Link>
        </nav>
        
        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddPost />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/edit/:id" element={<AddPost />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;