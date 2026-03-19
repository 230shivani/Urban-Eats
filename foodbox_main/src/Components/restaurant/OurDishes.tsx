import { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import Breadcrumb from "../shared/BreadCrumb";
import DishCard from "../shared/DishCard";
import ShimmerGrid from "../shimmers/ui";
import { DishCartItems } from "../../utils";
import { addToCart } from "../../utils/utilityFunctions";
import LoginModal from "../modals/LoginModal";
import SelectCity from "../shared/SelectCity";
import ModalWrapper from "../shared/ModalWrapper";
import { toast } from 'react-toastify';

const OurDishes: React.FC = () => {
  const API_BASE = import.meta.env.VITE_API_BASE_URL as string;
  const userId = localStorage.getItem("userid");

  const [allDishes, setAllDishes] = useState<DishCartItems[]>([]);
  const [dishes, setDishes] = useState<DishCartItems[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [vegFilter, setVegFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // city modal & selected city (id + name)
  const [showCityModal, setShowCityModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState<{ id: string; name: string } | null>(null);

  // Initialize city from storage
  useEffect(() => {
    const saved = localStorage.getItem("selectedCity");
    if (!saved) {
      setShowCityModal(true);
    } else {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.id && parsed?.name) {
          setSelectedCity(parsed);
          setShowCityModal(false);
        }
      } catch {
        setShowCityModal(true);
      }
    }
  }, []);

  const handleCitySelect = (city: { id: string; name: string }) => {
    localStorage.setItem("selectedCity", JSON.stringify(city));
    setSelectedCity(city);
    setShowCityModal(false);
  };

  const fetchDishes = async () => {
    try {
      setLoading(true);

      const menuRes = await axiosInstance.get<DishCartItems[]>(`menu/getmenus`);
      let data = menuRes.data;

      let favoriteIds: string[] = [];
      let cartIds: string[] = [];

      if (userId) {
        const [favoritesRes, cartRes] = await Promise.all([
          axiosInstance.get(`favorite/byuser/${userId}`),
          axiosInstance.get(`cart/byuser/${userId}`),
        ]);
        favoriteIds = favoritesRes.data.map((item: any) => item.menu_id);
        cartIds = cartRes.data.map((item: any) => item.menu_id);
      }

      const dishesWithFlags = data.map((dish) => ({
        ...dish,
        isSaved: favoriteIds.includes(dish.menu_id),
        isInCart: cartIds.includes(dish.menu_id),
      }));

      setAllDishes(dishesWithFlags);
      setDishes(dishesWithFlags);

      const uniqueCats = Array.from(new Set(data.map((d) => d.category).filter(Boolean)));
      setCategories(uniqueCats);
    } catch (err) {
      console.error(err);
      setError("Failed to load dishes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDishes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let filtered = allDishes;

    if (selectedCategory) {
      filtered = filtered.filter((d) => d.category === selectedCategory);
    }

    if (vegFilter !== "all") {
      filtered =
        vegFilter === "veg"
          ? filtered.filter((d) => d.is_veg === 1)
          : filtered.filter((d) => d.is_veg === 0);
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter((d) =>
        d.dish_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setDishes(filtered);
  }, [selectedCategory, vegFilter, searchTerm, allDishes]);

  const handleSaveDish = async (dishId: string) => {
    if (!userId) {
      setIsLoginOpen(true);
      return;
    }
    try {
      await axiosInstance.post(`favorite/addtofavorite`, {
        userid: userId,
        menu_id: dishId,
      });
      setDishes((prev) =>
        prev.map((d) => (d.menu_id === dishId ? { ...d, isSaved: true } : d))
      );
      setAllDishes((prev) =>
        prev.map((d) => (d.menu_id === dishId ? { ...d, isSaved: true } : d))
      );
    } catch (err) {
      console.error("Error saving dish:", err);
    }
  };

  const handleDeleteSaveDish = async (dishId: string) => {
    try {
      await axiosInstance.delete(`favorite/${userId}/${dishId}`);
      setDishes((prev) =>
        prev.map((d) => (d.menu_id === dishId ? { ...d, isSaved: false } : d))
      );
      setAllDishes((prev) =>
        prev.map((d) => (d.menu_id === dishId ? { ...d, isSaved: false } : d))
      );
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  };

  const handleAddToCart = async (menu_id: string, forceClear?: boolean) => {
  if (!userId) {
    setIsLoginOpen(true);
    return;
  }

  try {
    const res = await addToCart({
      userid: userId,
      menu_id,
      quantity: 1,
      forceClear: !!forceClear,
    });

    setDishes((prev) =>
      prev.map((d) => (d.menu_id === menu_id ? { ...d, isInCart: true } : d))
    );
    setAllDishes((prev) =>
      prev.map((d) => (d.menu_id === menu_id ? { ...d, isInCart: true } : d))
    );

    toast.success("Dish added successfully");
  } catch (err) {
    console.error("Error adding to cart:", err);
    toast.error("Failed to add to cart. Please try again.");
  }
};


  if (loading) {
    // Render the full page layout but show shimmer placeholders for dishes
    return (
      <>
        <Breadcrumb
          title="All Dishes"
          paths={[
            { name: "Home", url: "/" },
            { name: "Restaurants", url: "/restaurants" },
            { name: "All Dishes" },
          ]}
        />

        <section className="bg-gray-100 py-12 min-h-screen">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">All Dishes</h3>

            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
              <div className="w-40 h-10 bg-white rounded border animate-pulse" />
              <div className="w-32 h-10 bg-white rounded border animate-pulse" />
              <div className="flex-1 h-10 bg-white rounded border animate-pulse" />
              <div className="w-40 h-10 bg-orange-100 rounded-lg text-orange-600 font-medium cursor-pointer animate-pulse" />
            </div>

            <ShimmerGrid count={9} />
          </div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <section className="bg-gray-100 py-12 min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
          {error}
        </div>
      </section>
    );
  }

  return (
    <>
      {isLoginOpen && (
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={() => {
            setIsLoginOpen(false);
            fetchDishes();
          }}
        />
      )}

      <ModalWrapper isOpen={showCityModal} onClose={() => setShowCityModal(false)}>
        <SelectCity onCitySelect={handleCitySelect} />
      </ModalWrapper>

      <Breadcrumb
        title="All Dishes"
        paths={[
          { name: "Home", url: "/" },
          { name: "Restaurants", url: "/restaurants" },
          { name: "All Dishes" },
        ]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">All Dishes</h3>

          <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border rounded px-3 py-2"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={vegFilter}
              onChange={(e) => setVegFilter(e.target.value)}
              className="border rounded px-3 py-2"
            >
              <option value="all">All</option>
              <option value="veg">Veg</option>
              <option value="nonveg">Non-Veg</option>
            </select>

            <input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 border rounded px-3 py-2"
            />

            <div
              onClick={() => setShowCityModal(true)}
              className="flex items-center gap-2 bg-orange-100 px-3 py-2 rounded-lg text-orange-600 font-medium cursor-pointer hover:bg-orange-200 transition"
            >
              <i className="fas fa-map-marker-alt" />
              <span>{selectedCity ? selectedCity.name : "Select City"}</span>
            </div>
          </div>

          {dishes.length === 0 ? (
            <div className="text-center text-gray-600 text-lg">
              No dishes found.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dishes.map((dish) => (
                <DishCard
                  key={dish.menu_id}
                  dish={dish}
                  onSave={handleSaveDish}
                  onDelete={handleDeleteSaveDish}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default OurDishes;
