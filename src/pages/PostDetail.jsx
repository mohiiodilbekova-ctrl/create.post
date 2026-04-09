import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { deletePost, likePost } from '../redux/postSlice';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const post = useSelector(state => 
    state.posts.posts.find(p => p.id === parseInt(id))
  );

  if (!post) {
    return (
      <div>
        <h2>Post not found!</h2>
        <button onClick={() => navigate('/')}>⬅️ Back to Home</button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(parseInt(id)));
      navigate('/');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>{post.title}</h1>
      <p>❤️ Likes: {post.likes || 0}</p>
      <p>📅 {new Date(post.date).toLocaleDateString()}</p>
      <hr />
      <p style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>
      <hr />
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={() => dispatch(likePost(post.id))}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          👍 Like
        </button>
        
        <button 
          onClick={() => navigate(`/edit/${post.id}`)}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: '#ffc107',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ✏️ Edit
        </button>
        
        <button 
          onClick={handleDelete}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ❌ Delete
        </button>
        
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ⬅️ Back to Home
        </button>
      </div>
    </div>
  );
}

export default PostDetail;