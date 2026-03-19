import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import { blogItem } from "../../utils";
import axiosInstance from "../../utils/axiosInstance";

const BlogDetails = () => {
  const { blogName, blogId } = useParams<{
    blogName: string;
    blogId: string;
  }>();
  const [blog, setBlog] = useState<blogItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const fetchBlog = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axiosInstance.get(`blogs/blog/${blogId}`);
      setBlog(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load blog");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <>
        <Breadcrumb
          title="Blog Details"
          paths={[
            { name: "Home", url: "/" },
            { name: "Blogs", url: "/blogs" },
            { name: "Details" },
          ]}
        />
        <section className="bg-gray-100 py-12 min-h-screen flex items-center justify-center">
          <div className="text-center text-gray-600 text-lg">Loading blog details...</div>
        </section>
      </>
    );
  }

  if (error || !blog) {
    return (
      <>
        <Breadcrumb
          title="Blog Details"
          paths={[
            { name: "Home", url: "/" },
            { name: "Blogs", url: "/blogs" },
            { name: "Details" },
          ]}
        />
        <section className="bg-gray-100 py-12 min-h-screen flex items-center justify-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
            {error || "Blog not found."}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Breadcrumb
        title={blogName || ""}
        paths={[
          { name: "Home", url: "/" },
          { name: "Blogs", url: "/blogs" },
          { name: blogName || "" },
        ]}
      />

      <section className="ftco-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 ftco-animate fadeInUp ftco-animated">
              <h2 className="mb-3">{blog.title}</h2>
              {blog.blogtext ? blog.blogtext.split(".")[0] : (
                <p>
                  Temporibus ad error suscipit exercitationem hic molestiae totam obcaecati rerum, eius aut, in. Exercitationem atque quidem tempora maiores ex architecto voluptatum aut officia doloremque. Error dolore voluptas, omnis molestias odio dignissimos culpa ex earum nisi consequatur quos odit quasi repellat qui officiis reiciendis incidunt hic non? Debitis commodi aut, adipisci.
                </p>
              )}
              <p>
                <img src={baseURL + blog.blog_img} alt="Image Not visible" className="img-fluid" />
              </p>
              <p>{blog.blogtext || ""}</p>
              <div className="tag-widget post-tag-container mb-5 mt-5">
                <div className="tagcloud">
                  <a href="#" className="tag-cloud-link">Dish</a>
                  <a href="#" className="tag-cloud-link">Food</a>
                  <a href="#" className="tag-cloud-link">Lunch</a>
                  {blog.tags ? blog.tags.split(" ").map((tag, idx) => <a href="#" className="tag-cloud-link" key={idx}>{tag.slice(1)}</a>) : ''}
                </div>
              </div>

              <div className="about-author d-flex p-4 bg-light">
                <div className="bio mr-5">
                  <img src="images/person_1.jpg" alt="Image placeholder" className="img-fluid mb-4" />
                </div>
                <div className="desc">
                  <h3>{blog.author}</h3>
                </div>
              </div>

              <div className="pt-5 mt-5">
                <h3 className="mb-5 h4 font-weight-bold p-4 bg-light">07 Feedbacks</h3>
                <ul className="comment-list">
                  <li className="comment">
                    <div className="vcard bio">
                      <img src="images/person_1.jpg" alt="Image placeholder" />
                    </div>
                    <div className="comment-body">
                      <h3>John Doe</h3>
                      <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                      <p><a href="#" className="reply">Reply</a></p>
                    </div>
                  </li>

                  <li className="comment">
                    <div className="vcard bio">
                      <img src="images/person_1.jpg" alt="Image placeholder" />
                    </div>
                    <div className="comment-body">
                      <h3>John Doe</h3>
                      <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                      <p><a href="#" className="reply">Reply</a></p>
                    </div>

                    <ul className="children">
                      <li className="comment">
                        <div className="vcard bio">
                          <img src="images/person_1.jpg" alt="Image placeholder" />
                        </div>
                        <div className="comment-body">
                          <h3>John Doe</h3>
                          <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                          <p><a href="#" className="reply">Reply</a></p>
                        </div>

                        <ul className="children">
                          <li className="comment">
                            <div className="vcard bio">
                              <img src="images/person_1.jpg" alt="Image placeholder" />
                            </div>
                            <div className="comment-body">
                              <h3>John Doe</h3>
                              <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                              <p><a href="#" className="reply">Reply</a></p>
                            </div>

                            <ul className="children">
                              <li className="comment">
                                <div className="vcard bio">
                                  <img src="images/person_1.jpg" alt="Image placeholder" />
                                </div>
                                <div className="comment-body">
                                  <h3>John Doe</h3>
                                  <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                                  <p><a href="#" className="reply">Reply</a></p>
                                </div>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>

                  <li className="comment">
                    <div className="vcard bio">
                      <img src="images/person_1.jpg" alt="Image placeholder" />
                    </div>
                    <div className="comment-body">
                      <h3>John Doe</h3>
                      <div className="meta mb-2">August 3, 2020 at 2:21pm</div>
                      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                      <p><a href="#" className="reply">Reply</a></p>
                    </div>
                  </li>
                </ul>

                <div className="comment-form-wrap pt-5">
                  <h3 className="mb-5 h4 font-weight-bold p-4 bg-light">Leave a comment</h3>
                  <form action="#" className="p-4 p-md-5 bg-light">
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input type="text" className="form-control" id="name" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input type="email" className="form-control" id="email" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="website">Website</label>
                      <input type="url" className="form-control" id="website" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea name="" id="message" cols={30} rows={10} className="form-control"></textarea>
                    </div>
                    <div className="form-group">
                      <input type="submit" value="Post Comment" className="btn py-3 px-4 btn-primary" />
                    </div>

                  </form>
                </div>
              </div>
            </div>

            <div className="col-lg-4 sidebar ftco-animate fadeInUp ftco-animated">
              <div className="sidebar-box">
                <form action="#" className="search-form">
                  <div className="form-group">
                    <span className="icon icon-search"></span>
                    <input type="text" className="form-control" placeholder="Type a keyword and hit enter" />
                  </div>
                </form>
              </div>
              <div className="sidebar-box ftco-animate fadeInUp ftco-animated">
                <h3>Category</h3>
                <ul className="categories">
                  <li><a href="#">Breakfast <span>(6)</span></a></li>
                  <li><a href="#">Lunch <span>(8)</span></a></li>
                  <li><a href="#">Dinner <span>(2)</span></a></li>
                  <li><a href="#">Desserts <span>(2)</span></a></li>
                  <li><a href="#">Drinks <span>(2)</span></a></li>
                  <li><a href="#">Wine <span>(2)</span></a></li>
                </ul>
              </div>

              <div className="sidebar-box ftco-animate fadeInUp ftco-animated">
                <h3>Popular Articles</h3>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4"></a>
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar"></span> Aug. 3, 2020</a></div>
                      <div><a href="#"><span className="icon-person"></span> Dave Lewis</a></div>
                      <div><a href="#"><span className="icon-chat"></span> 19</a></div>
                    </div>
                  </div>
                </div>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4" ></a>
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar"></span> Aug. 3, 2020</a></div>
                      <div><a href="#"><span className="icon-person"></span> Dave Lewis</a></div>
                      <div><a href="#"><span className="icon-chat"></span> 19</a></div>
                    </div>
                  </div>
                </div>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4" ></a>
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar"></span> Aug. 3, 2020</a></div>
                      <div><a href="#"><span className="icon-person"></span> Dave Lewis</a></div>
                      <div><a href="#"><span className="icon-chat"></span> 19</a></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sidebar-box ftco-animate fadeInUp ftco-animated">
                <h3>Tag Cloud</h3>
                <ul className="tagcloud m-0 p-0">
                  <a href="#" className="tag-cloud-link">Dish</a>
                  <a href="#" className="tag-cloud-link">Food</a>
                  <a href="#" className="tag-cloud-link">Lunch</a>
                  {blog.tags ? (blog.tags.split(" ")).map((tag,idx) => <a href="#" className="tag-cloud-link" key={idx}>{tag.slice(1)}</a> ):''}
                </ul>
              </div>

              <div className="sidebar-box ftco-animate fadeInUp ftco-animated">
                <h3>Archives</h3>
                <ul className="categories">
                  <li><a href="#">January 2020 <span>(20)</span></a></li>
                  <li><a href="#">February 2020 <span>(30)</span></a></li>
                  <li><a href="#">March 2020 <span>(20)</span></a></li>
                  <li><a href="#">April 2020 <span>(6)</span></a></li>
                  <li><a href="#">May 2020 <span>(8)</span></a></li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetails;
