import { useDispatch } from 'react-redux';
import { deletePost, likePost } from '../redux/postSlice';
import { Link } from 'react-router-dom';

function PostCard({ post }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${post.title}"?`)) {
      dispatch(deletePost(post.id));
    }
  };

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '15px', 
      margin: '15px 0',
      borderRadius: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3>{post.title}</h3>
      <p>{post.content.substring(0, 150)}...</p>
      <p>❤️ Likes: {post.likes || 0}</p>
      <p>📅 {new Date(post.date).toLocaleDateString()}</p>
      
      <div style={{ marginTop: '10px' }}>
        <button 
          onClick={() => dispatch(likePost(post.id))}
          style={{
            padding: '5px 10px',
            marginRight: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          👍 Like
        </button>
        
        <Link to={`/edit/${post.id}`}>
          <button style={{
            padding: '5px 10px',
            marginRight: '10px',
            backgroundColor: '#ffc107',
            color: 'black',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}>
            ✏️ Edit
          </button>
        </Link>
        
        <button 
          onClick={handleDelete}
          style={{
            padding: '5px 10px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          ❌ Delete
        </button>
        
        <Link to={`/post/${post.id}`}>
          <button style={{
            padding: '5px 10px',
            marginLeft: '10px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}>
            🔍 Read More
          </button>
        </Link>
      </div>
    </div>
  );
}

export default PostCard;