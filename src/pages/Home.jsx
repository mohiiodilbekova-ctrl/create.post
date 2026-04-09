import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import PostCard from '../components/PostCard';

function Home() {
  const posts = useSelector(state => state.posts.posts);
  const [search, setSearch] = useState('');
  
  // Debug uchun
  useEffect(() => {
    console.log('Posts in Home:', posts);
  }, [posts]);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>📝 Blog Posts</h1>
      
      {/* SEARCH INPUT */}
      <input
        type="text"
        placeholder="🔍 Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          margin: '20px 0',
          border: '1px solid #ccc',
          borderRadius: '5px',
          fontSize: '16px'
        }}
      />
      
      <p>📊 Total posts: {posts.length} | Found: {filteredPosts.length}</p>
      
      {/* POSTLAR RO'YXATI */}
      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', background: '#f9f9f9' }}>
          <p>📭 No posts yet!</p>
          <p>Click "Add Post" to create your first post.</p>
        </div>
      ) : filteredPosts.length === 0 ? (
        <p>🔍 No posts found matching "{search}"</p>
      ) : (
        filteredPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))
      )}
    </div>
  );
}

export default Home;