import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Loader from 'react-loader-spinner';
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css';

import './index.css';

const BlogItemDetails = () => {
  const { id } = useParams();  // Accessing the route parameter using useParams hook
  const [blogData, setBlogData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getBlogItemData = async () => {
      const response = await fetch(`https://apis.ccbp.in/blogs/${id}`);
      const data = await response.json();

      const updatedData = {
        title: data.title,
        imageUrl: data.image_url,
        content: data.content,
        avatarUrl: data.avatar_url,
        author: data.author,
      };

      setBlogData(updatedData);
      setIsLoading(false);
    };

    getBlogItemData();
  }, [id]);

  return (
    <div className="blog-container">
      {isLoading ? (
        <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
      ) : (
        <div className="blog-info">
          <h2 className="blog-details-title">{blogData.title}</h2>
          <div className="author-details">
            <img className="author-pic" src={blogData.avatarUrl} alt={blogData.author} />
            <p className="details-author-name">{blogData.author}</p>
          </div>
          <img className="blog-image" src={blogData.imageUrl} alt={blogData.title} />
          <p className="blog-content">{blogData.content}</p>
        </div>
      )}
    </div>
  );
};

export default BlogItemDetails;


