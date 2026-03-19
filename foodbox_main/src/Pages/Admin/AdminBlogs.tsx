import React, { useState } from "react";
import AdminDashboardNavigation from "../../Components/admin/AdminDashboardNavigation";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import { blogItem } from "../../utils";
import BlogLists from "../../Components/admin/BlogLists";
import CreateBlog from "../../Components/admin/CreateBlog";

const AdminBlogs = () => {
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
            <AdminDashboardNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              {viewMode === "list" && (
                <BlogLists
                  onAddClick={handleAdd}
                  onEditClick={handleEdit}
                ></BlogLists>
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

export default AdminBlogs;
