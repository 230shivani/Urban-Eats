import AdminDashboardNavigation from "../../Components/admin/AdminDashboardNavigation"
import ReviewsList from "../../Components/admin/ReviewsList"
import Breadcrumb from "../../Components/shared/BreadCrumb"

const AdminReviews: React.FC = ()=>{
    return(
            <>
      <Breadcrumb
        title="Reviews"
        paths={[{ name: "Home", url: "/" }, { name: "Reviews" }]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <AdminDashboardNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
            <ReviewsList/>
            </main>
          </div>
        </div>
      </section>
    </>
    )
}
export default AdminReviews
