import React from "react";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import RestaurantDashbaordNavigation from "../../Components/restaurant/RestaurantDashbaordNavigation";
import ProfileSetting from "../../Components/shared/ProfileSetting";

const RestaurantProfileSettings: React.FC = () => {
  return (
    <>
      <Breadcrumb title="Profile Settings" paths={[{ name: 'Home', url: '/' }, { name: 'Profile Settings' }]} />
      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <RestaurantDashbaordNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-8">
              <ProfileSetting />
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default RestaurantProfileSettings;
