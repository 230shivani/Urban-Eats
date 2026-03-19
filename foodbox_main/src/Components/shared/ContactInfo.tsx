import React from 'react';

const ContactInfo: React.FC = () => {
  return (
    <section className="ftco-section contact-section bg-light">
      <div className="container">
        <div className="row d-flex contact-info">
          <div className="col-md-12">
            <h2 className="h4 font-weight-bold">Contact Information</h2>
          </div>
          <div className="w-100" />
          <div className="col-md-3 d-flex">
            <div className="dbox">
              <p><span>Address:</span> noida, Sector 63</p>
            </div>
          </div>
          <div className="col-md-3 d-flex">
            <div className="dbox">
              <p><span>Phone:</span> <a href="tel://1234567920">+ 1235 2355 98</a></p>
            </div>
          </div>
          <div className="col-md-3 d-flex">
            <div className="dbox">
              <p><span>Email:</span> <a href="mailto:app@yoursite.com">app@yoursite.com</a></p>
            </div>
          </div>
          <div className="col-md-3 d-flex">
            <div className="dbox">
              <p><span>Website:</span> <a href="#">yoursite.com</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
