import { useState } from "react";
import Header from "./components/Header";
import AttentionBanner from "./components/AttentionBanner";
import ActionButtons from "./components/ActionButtons";
import StatCard from "./components/StatCard";
import SalesChart from "./components/SalesChart";
import InventoryList from "./components/InventoryList";
import TipsCard from "./components/TipsCard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Customers from "./pages/Customers";
import Login from "./pages/Login";
import AddSaleModal from "./components/AddSaleModal";

function App() {
  const [page, setPage] = useState("dashboard");
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const [showAddSale, setShowAddSale] = useState(false);
  const [sales, setSales] = useState([]);

  const handleAddSale = () => {
    setShowAddSale(true);
  };

  const handleAddStock = () => alert("Add Stock clicked");
  const handleRegisterCustomer = () => alert("Register Customer clicked");

  const handleSaveSale = (saleData) => {
    setSales((prev) => [...prev, saleData]);
    console.log("Saved Sale:", saleData);
    // Do NOT close modal here — modal will show "Print Sale" button
  };

  // If not logged in, show Login screen
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <Header
          onProfileClick={() => setPage("profile")}
          onSettingsClick={() => setPage("settings")}
        />

        {/* Top Navigation Buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => setPage("dashboard")}
            className={`px-4 py-2 rounded-lg ${
              page === "dashboard"
                ? "bg-green-500 text-white"
                : "bg-white border"
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => setPage("customers")}
            className={`px-4 py-2 rounded-lg ${
              page === "customers"
                ? "bg-green-500 text-white"
                : "bg-white border"
            }`}
          >
            Customers
          </button>

          <button
            onClick={() => setPage("profile")}
            className={`px-4 py-2 rounded-lg ${
              page === "profile"
                ? "bg-green-500 text-white"
                : "bg-white border"
            }`}
          >
            Profile
          </button>

          <button
            onClick={() => setPage("settings")}
            className={`px-4 py-2 rounded-lg ${
              page === "settings"
                ? "bg-green-500 text-white"
                : "bg-white border"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Pages */}
        {page === "profile" && <Profile />}
        {page === "settings" && <Settings />}
        {page === "customers" && <Customers />}

        {page === "dashboard" && (
          <>
            <AttentionBanner />

            <ActionButtons
              onAddSale={handleAddSale}
              onAddStock={handleAddStock}
              onRegister={handleRegisterCustomer}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard
                title="Money Made Today"
                value={1240}
                subtitle="+12% from yesterday"
                color="text-green-600"
              />
              <StatCard
                title="Needs Ordering"
                value={5}
                subtitle="Running low on essentials"
                color="text-yellow-500"
              />
              <StatCard
                title="Unpaid"
                value={450}
                subtitle="Pending payments"
                color="text-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <SalesChart />
                <InventoryList />
              </div>
              <TipsCard />
            </div>
          </>
        )}
      </div>

      {/* Add Sale Modal */}
      <AddSaleModal
        open={showAddSale}
        onClose={() => setShowAddSale(false)}
        onSave={handleSaveSale}
      />
    </div>
  );
}

export default App;
