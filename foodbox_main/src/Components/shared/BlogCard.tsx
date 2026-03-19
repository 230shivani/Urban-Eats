import React from 'react';
import { formatDate } from '../../utils/formatDate';
import { Link } from 'react-router-dom';

interface BlogCardProps {
  title: string;
  date: string;
  author: string;
  // comments: number;
  image: string;
  link: string;
  
}

const BlogCard: React.FC<BlogCardProps> = ({ title, date, author, image,link }) => {
  return (
    <div className="col-md-4 ftco-animate fadeInUp ftco-animated">
      <div className="blog-entry">
        <Link to={link} className="block-20" style={{ backgroundImage:`url(${image})`}}></Link>
        <div className="text px-4 pt-3 pb-4">
          <div className="meta">
            <div>{formatDate(date)}</div>
            <div>{author}</div>
          </div>
          <h3 className="heading">{title}</h3>
          <p className="clearfix">
            <Link to={link} className="float-left read btn btn-primary">Read more</Link>
            <a href="#" className="float-right meta-chat">
              <span className="fa fa-comment"></span> {''}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
