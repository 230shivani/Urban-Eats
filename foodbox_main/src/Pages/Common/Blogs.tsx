import React, { useEffect, useState } from "react";
import BlogCard from "../../Components/shared/BlogCard";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import { blogItem } from "../../utils";
import Pagination from "../../Components/shared/Pagination";
import BlogCardShimmer from "../../Components/shimmers/blog-card-shimmer";
import axiosInstance from "../../utils/axiosInstance";

const Blogs: React.FC = () => {
  const [items, setItems] = useState<blogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBlogs, setTotalBlogs] = useState(0);

  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const [shimmerItem, setShimmerItem] = useState<number[]>([]);

  const blogsPerpage = 6;
  const fetchList = async (page = 1) => {
    setLoading(true);
    setError("");
    try {
      const response = await axiosInstance.get("blogs/active-blogs", {
        params: { page, limit: blogsPerpage },
      });
      setItems(response.data.blogs);
      setTotalBlogs(response.data.pagination?.totalBlogs || 0);
      setTotalPages(response.data.pagination?.totalPages || 1);
    } catch (err) {
      console.error(err);
      setError("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  useEffect(()=>{
    shimmerItemPopulation();
  }, []);

  function shimmerItemPopulation(){
    let randInt = Math.floor(Math.random() * 5) + 1;
    let firstArr = [...Array(randInt)];
    let fillArr: number[] = [];
    firstArr.map((_, index)=>fillArr.push(index));
    setShimmerItem(fillArr);
  }

  return (
    <>
      <Breadcrumb
        title="Blogs"
        paths={[{ name: "Home", url: "/" }, { name: "Blogs" }]}
      />
      <section className="ftco-section bg-light">
        <div className="container">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {!loading && (
            <div className="mb-4 w-full flex justify-end items-center ">
              <span className="text-m text-grey-500 font-bold">
                Showing {items.length} of {totalBlogs} Blogs
              </span>
            </div>
          )}

          {loading ? (
            <div className="w-full">
              <div className="grid grid-cols-3 gap-4 m-4">
                {shimmerItem.map((i)=><BlogCardShimmer key={i} />)}
              </div>
            </div>
          ) : items.length === 0 ? (
            <p className="text-center py-8 text-gray-400">No Blogs found.</p>
          ) : (
            <div className="row">
              {items.map((item) => (
                <BlogCard
                  key={item.blogid}
                  title={item.title}
                  date={item.created_on}
                  author={item.author}
                  // comments={post.comments}
                  image={baseURL + item.blog_img}
                  link={`/blogdetails/${item.title}/${item.blogid}`}
                />
              ))}
            </div>
          )}
          <center>
            {totalPages > 1 && (
              <div className="row no-gutters my-5 center">
                <div className="col text-center">
                  <div className="block-27">
                    <Pagination
                      totalPages={totalPages}
                      currentPage={currentPage}
                      visiblePages={5}
                      onPageChange={handlePageChange}
                    />
                  </div>
                </div>
              </div>
            )}
          </center>
        </div>
      </section>
    </>
  );
};

export default Blogs;
