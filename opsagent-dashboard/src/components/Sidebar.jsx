import { motion } from "framer-motion";
import { Home, User, Settings } from "lucide-react";

export default function Sidebar({ active, setActive }) {
  return (
    <motion.div 
      initial={{ x: -200 }}
      animate={{ x: 0 }}
      className="h-screen w-64 bg-gray-900 text-white p-5 fixed"
    >
      <h1 className="text-2xl font-bold mb-10">OpsAgent</h1>

      <ul className="space-y-6">
        <li onClick={() => setActive("dashboard")} className="cursor-pointer flex gap-2">
          <Home /> Dashboard
        </li>
        <li onClick={() => setActive("profile")} className="cursor-pointer flex gap-2">
          <User /> Profile
        </li>
        <li onClick={() => setActive("settings")} className="cursor-pointer flex gap-2">
          <Settings /> Settings
        </li>
      </ul>
    </motion.div>
  );
}
