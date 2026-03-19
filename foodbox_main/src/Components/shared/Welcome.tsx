import React from 'react'
import aboutImg from '../../assets/about.jpg'


const Welcome : React.FC= () => {
  return (
    <section className="ftco-section ftco-wrap-about ftco-no-pb ftco-no-pt">
  <div className="container">
    <div className="row no-gutters">
      <div className="col-sm-4 p-4 p-md-5 d-flex align-items-center justify-content-center bg-primary">
        <form action="#" className="appointment-form">
          <h3 className="mb-3">Book your Table</h3>
          <div className="row">
            <div className="col-md-12">
              <div className="form-group">
                <input
                  type="name"
                  className="form-control"
                  placeholder="Name"
                />
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone"
                />
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <div className="input-wrap">
                  <div className="icon">
                    <span className="fa fa-calendar" />
                  </div>
                  <input
                    type="text"
                    className="form-control book_date"
                    placeholder="Check-In"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <div className="input-wrap">
                  <div className="icon">
                    <span className="fa fa-clock-o" />
                  </div>
                  <input
                    type="text"
                    className="form-control book_time ui-timepicker-input"
                    placeholder="Time"
                    autoComplete="off"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <div className="form-field">
                  <div className="select-wrap">
                    <div className="icon">
                      <span className="fa fa-chevron-down" />
                    </div>
                    <select name="" id="" className="form-control">
                      <option value="">Guest</option>
                      <option value="">1</option>
                      <option value="">2</option>
                      <option value="">3</option>
                      <option value="">4</option>
                      <option value="">5</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <input
                  type="submit"
                  defaultValue="Book Your Table 0 Now"
                  className="btn btn-white py-3 px-4"
                />
              </div>
            </div>
          </div>
        </form>
      </div>
      <div
        className="col-sm-8 wrap-about py-5 ftco-animate img fadeInUp ftco-animated"
        style={{ backgroundImage: `url(${aboutImg}` }}
      >
        <div className="row pb-5 pb-md-0">
          <div className="col-md-12 col-lg-7">
            <div className="heading-section mt-5 mb-4">
              <div className="pl-lg-3 ml-md-5">
                <span className="subheading">About</span>
                <h2 className="mb-4">Welcome to Urban Eats</h2>

              </div>
            </div>
            <div className="pl-lg-3 ml-md-5">
              <p>
              Where hunger meets happiness, anytime, anywhere!
              We believe that great food should never be out of reach. Whether you’re craving a quick snack, a hearty meal, or something healthy on-the-go, we’ve got you covered 24x7.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default Welcome
