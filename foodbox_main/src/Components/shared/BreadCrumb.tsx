import React from 'react';
// import bgImage from '../../assets/bg_5.jpg';
import { Link } from 'react-router-dom';
import bg5 from '../../assets/bg_5.jpg';


interface BreadcrumbProps {
  title: string;
  paths: { name: string; url?: string }[]; 
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ title, paths }) => {
  return (
    <section
      className="ftco-section testimony-section relative"
      style={{
        backgroundImage: `url(${bg5})`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>{" "}
      <div className="relative z- container mx-auto px-4">
        <div className="flex flex-col items-center justify-center">
          {" "}
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-3 leading-tight">
            {title}
          </h1>
          <p className="text-white  text-lg sm:text-xl flex items-center justify-center flex-wrap">
            {paths.map((path, index) => (
              <React.Fragment key={index}>
                {path.url ? (
                  <Link
                    to={path.url}
                    className="text-white hover:text-[#e52b34] font-medium transition-colors duration-200 mx-"
                  >
                    {path.name}
                  </Link>
                ) : (
                  <span className="text-white mx-">{path.name}</span>
                )}
                {index < paths.length - 1 && (
                  <i className="fa fa-chevron-right text-white text-sm mx-2"></i>
                )}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;
