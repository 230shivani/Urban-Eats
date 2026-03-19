import React, { useState, useEffect } from "react";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import AdminDashboardNavigation from "../../Components/admin/AdminDashboardNavigation";
import axiosInstance from '../../utils/axiosInstance';

export interface ContactItem {
  contactid: number;
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingContact, setEditingContact] = useState<ContactItem | null>(null);

  const baseURL = import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, "");

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`contact/getcontacts`);
      setContacts(res.data.data || res.data);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    } finally {
      setLoading(false);
    }
  };

  // Delete contact
  const deleteContact = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      await axiosInstance.delete(`contact/deletecontact/${id}`, {
        headers: { "x-access-token": localStorage.getItem("token") || "" },
      });
      fetchContacts();
    } catch (err) {
      console.error("Error deleting contact:", err);
    }
  };

  // Start editing
  const handleEdit = (contact: ContactItem) => {
    setEditingContact(contact);
  };

  // Update contact
  const handleUpdate = async () => {
    if (!editingContact) return;
    try {
      await axiosInstance.put(
        `contact/updatecontact/${editingContact.contactid}`,
        editingContact,
        {
          headers: { "x-access-token": localStorage.getItem("token") || "" },
        }
      );
      setEditingContact(null);
      fetchContacts();
    } catch (err) {
      console.error("Error updating contact:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  if (loading) return <p className="p-6">Loading contacts...</p>;

  return (
    <>
      <Breadcrumb
        title="Contacts"
        paths={[{ name: "Home", url: "/" }, { name: "Contacts" }]}
      />
      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <AdminDashboardNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-xl font-bold mb-6">All Contacts</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 text-sm">
                 <thead>
                   <tr className="bg-gray-100 text-left">
                     <th className="border px-4 py-2 text-xs font-semibold">CONTACT ID</th>
                     <th className="border px-4 py-2 text-xs font-semibold">NAME</th>
                     <th className="border px-4 py-2 text-xs font-semibold">EMAIL</th>
                     <th className="border px-4 py-2 text-xs font-semibold">MOBILE</th>
                     <th className="border px-4 py-2 text-xs font-semibold">SUBJECT</th>
                     <th className="border px-4 py-2 text-xs font-semibold">MESSAGE</th>
                     <th className="border px-4 py-2 text-xs font-semibold">ACTIONS</th>
                   </tr>
                 </thead>
                  <tbody>
                    {contacts.map((c) => (
                      <tr key={c.contactid} className="hover:bg-gray-50">
                        <td className="border px-4 py-2">{c.contactid}</td>
                        <td className="border px-4 py-2 font-semibold">{c.name}</td>
                        <td className="border px-4 py-2">{c.email}</td>
                        <td className="border px-4 py-2">{c.mobile}</td>
                        <td className="border px-4 py-2">{c.subject}</td>
                        <td className="border px-4 py-2">{c.message}</td>
                        <td className="px-4 py-2">
                         <div className="flex gap-2">
                           <button
                             className="text-blue-600 hover:underline"
                             onClick={() => handleEdit(c)}
                           >
                             Edit
                           </button>
                           <button
                             className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                             onClick={() => deleteContact(c.contactid)}
                           >
                             Delete
                           </button>
                         </div>
                       </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Edit Modal */}
              {editingContact && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                  <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
                    <h3 className="text-lg font-bold mb-4">Edit Contact</h3>

                    <input
                      type="text"
                      className="border w-full mb-2 p-2"
                      placeholder="Name"
                      value={editingContact.name}
                      onChange={(e) =>
                        setEditingContact({
                          ...editingContact,
                          name: e.target.value,
                        })
                      }
                    />
                    <input
                      type="email"
                      className="border w-full mb-2 p-2"
                      placeholder="Email"
                      value={editingContact.email}
                      onChange={(e) =>
                        setEditingContact({
                          ...editingContact,
                          email: e.target.value,
                        })
                      }
                    />
                    <input
                      type="text"
                      className="border w-full mb-2 p-2"
                      placeholder="Mobile"
                      value={editingContact.mobile}
                      onChange={(e) =>
                        setEditingContact({
                          ...editingContact,
                          mobile: e.target.value,
                        })
                      }
                    />
                    <input
                      type="text"
                      className="border w-full mb-2 p-2"
                      placeholder="Subject"
                      value={editingContact.subject}
                      onChange={(e) =>
                        setEditingContact({
                          ...editingContact,
                          subject: e.target.value,
                        })
                      }
                    />
                    <textarea
                      className="border w-full mb-2 p-2"
                      placeholder="Message"
                      value={editingContact.message}
                      onChange={(e) =>
                        setEditingContact({
                          ...editingContact,
                          message: e.target.value,
                        })
                      }
                    />

                    <div className="flex justify-end gap-2 mt-2">
                      <button
                        className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                        onClick={() => setEditingContact(null)}
                      >
                        Cancel
                      </button>
                      <button
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        onClick={handleUpdate}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacts;
