import React, { useState } from "react";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import RestaurantDashbaordNavigation from "../../Components/restaurant/RestaurantDashbaordNavigation";
import { blogItem } from "../../utils";
import BlogsList from "../../Components/restaurant/BlogsList";
import CreateBlog from "../../Components/restaurant/CreateBlog";

const RestaurantBlogs: React.FC = () => {
  const [viewMode, setViewMode] = useState<"list" | "add" | "edit">("list");
  const [editItem, setEditItem] = useState<blogItem | null>(null);


  const handleAdd = () => {
    setEditItem(null);
    setViewMode("add");
  };

  const handleEdit = (item: blogItem) => {
    setEditItem(item);
    setViewMode("edit");
  };

  const handleBackToList = () => {
    setEditItem(null);
    setViewMode("list");
  };

  return (
    <>
      <Breadcrumb
        title="Blogs"
        paths={[{ name: "Home", url: "/" }, { name: "Blogs" }]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <RestaurantDashbaordNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              {viewMode === "list" && (
                <BlogsList
                  onAddClick={handleAdd}
                  onEditClick={handleEdit}
                ></BlogsList>
              )}
              {viewMode === "add" && <CreateBlog onBack={handleBackToList} />}
              {viewMode === "edit" && editItem && (
                <CreateBlog
                  onBack={handleBackToList}
                  initialValues={editItem}
                />
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default RestaurantBlogs;
