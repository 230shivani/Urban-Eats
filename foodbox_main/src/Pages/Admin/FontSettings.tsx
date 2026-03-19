import React from "react";
import { useFont } from "./FontContext";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import AdminDashboardNavigation from "../../Components/admin/AdminDashboardNavigation";

// const availableFonts = [
//   "Arial, sans-serif",
//   "Georgia, serif",
//   "Tahoma, sans-serif",
//   "Verdana, sans-serif",
//   "Courier New, monospace",
//   "Times New Roman, serif",
//   "'Trebuchet MS', sans-serif",
//   "'Comic Sans MS', cursive, sans-serif",
//   "'Lucida Console', monospace",
//   "'Segoe UI', sans-serif",
// ];
const availableFonts = [
  "Arial, sans-serif",
  "Georgia, serif",
  "Tahoma, sans-serif",
  "Verdana, sans-serif",
  "Courier New, monospace",
  "Times New Roman, serif",
  "'Trebuchet MS', sans-serif",
  "'Comic Sans MS', cursive, sans-serif",
  "'Lucida Console', monospace",
  "'Segoe UI', sans-serif",
  "'Gill Sans', sans-serif",
  "'Palatino Linotype', Palatino, serif",
  "'Bookman Old Style', serif",
  "'Garamond', serif",
  "'Candara', sans-serif",
  "'Optima', sans-serif",
  "'Franklin Gothic Medium', sans-serif",
  "'Rockwell', serif",
  "'Century Gothic', sans-serif",
  "'Futura', sans-serif",
  "'Calibri', sans-serif",
  "'Cambria', serif",
  "'Helvetica', sans-serif",
  "'Impact', sans-serif",
  "'Monaco', monospace",
  "'Brush Script MT', cursive",
  "'Courier', monospace",
  "'Andale Mono', monospace",
  "'Copperplate Gothic', serif",
  "'Didot', serif"
];


const FontSettings: React.FC = () => {
  const { font, setFont } = useFont();

  return (
    <>
      <Breadcrumb title="Font Settings" paths={[{ name: "Admin", url: "/admindashboard" }, { name: "Font Settings" }]} />
      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <AdminDashboardNavigation />

            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6">Font Settings</h2>
              <p className="mb-4">Select a font and it will be applied globally.</p>

              <select
                value={font}
                onChange={(e) => setFont(e.target.value)}
                className="border rounded p-2"
              >
                {availableFonts.map((f) => (
                  <option key={f} value={f} style={{ fontFamily: f }}>
                    {f}
                  </option>
                ))}
              </select>

              <div className="mt-6 p-4 border rounded bg-gray-50" style={{ fontFamily: font }}>
                <p>This is a preview text using <b>{font}</b>.</p>
              </div>
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default FontSettings;
