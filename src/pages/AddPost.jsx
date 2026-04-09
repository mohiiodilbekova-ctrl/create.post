import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPost, updatePost } from '../redux/postSlice';
import { useNavigate, useParams } from 'react-router-dom';

function AddPost() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // Edit uchun ID
    
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editMode, setEditMode] = useState(false);

  // Agar edit mode bo'lsa, postni yuklash
  const posts = useSelector(state => state.posts.posts);
  const existingPost = id ? posts.find(p => p.id === parseInt(id)) : null;

  useEffect(() => {
    if (existingPost) {
      setEditMode(true);
      setTitle(existingPost.title);
      setContent(existingPost.content);
    }
  }, [existingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill all fields!');
      return;
    }
    
    if (editMode && existingPost) {
      // UPDATE MODE
      dispatch(updatePost({
        id: existingPost.id,
        title: title.trim(),
        content: content.trim()
      }));
      alert('Post updated successfully!');
    } else {
      // ADD MODE
      const newPost = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        likes: 0,
        date: new Date().toISOString()
      };
      dispatch(addPost(newPost));
      alert('Post added successfully!');
    }
    
    // Formani tozalash
    setTitle('');
    setContent('');
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>{editMode ? '✏️ Edit Post' : '➕ Add New Post'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            placeholder="Enter post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ 
              width: '100%', 
              padding: '10px', 
              margin: '10px 0',
              border: '1px solid #ccc',
              borderRadius: '5px'
            }}
          />
        </div>
        
        <div>
          <label>Content:</label>
          <textarea
            placeholder="Enter post content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="10"
            style={{ 
              width: '100%', 
              padding: '10px', 
              margin: '10px 0',
              border: '1px solid #ccc',
              borderRadius: '5px'
            }}
          />
        </div>
        
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: editMode ? '#ffc107' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {editMode ? '✏️ Update Post' : '➕ Add Post'}
        </button>
        
        {editMode && (
          <button 
            type="button"
            onClick={() => navigate('/')}
            style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            ❌ Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default AddPost;