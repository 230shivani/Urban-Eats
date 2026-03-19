import React, { useState } from "react";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import UserDashboardNavigation from "../../Components/user/UserDashboardNavigation";
import CreateComplaint from "../../Components/admin/CreateComplaint";
import UserComplaints from "../../Components/user/UserComplaints";

interface Complaint {
  cid: number;
  order_id?: string;
  subject?: string;
  message: string;
  status: string;
  created_on?: string;
}

const UserComplaintsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<"list" | "add" | "edit">("list");
  const [editComplaint, setEditComplaint] = useState<Complaint | null>(null);

  const handleAdd = () => {
    setEditComplaint(null);
    setViewMode("add");
  };

  const handleEdit = (complaint: Complaint) => {
    setEditComplaint(complaint);
    setViewMode("edit");
  };

  const handleBack = () => {
    setEditComplaint(null);
    setViewMode("list");
  };

  return (
    <>
      <Breadcrumb
        title="Complaints"
        paths={[{ name: "Home", url: "/" }, { name: "Complaints" }]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <UserDashboardNavigation />

            {/* Main content */}
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              {viewMode === "list" && (
                <UserComplaints onAdd={handleAdd} onEdit={handleEdit} />
              )}

              {(viewMode === "add" || viewMode === "edit") && (
                <CreateComplaint
                  onBack={handleBack}
                  initialValues={editComplaint ?? undefined}
                  isEdit={viewMode === "edit"}
                />
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserComplaintsPage;
