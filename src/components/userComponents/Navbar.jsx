import { IoNotificationsOutline } from "react-icons/io5";
import { FiSettings } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };
  return (
    <nav className="h-[70px] border-b border-[#2B2B2B] flex items-center justify-between px-8 bg-[#0B0D11]">
      <div>
        <h1 className="text-[#F6E7B2] text-4xl font-bold">Book Management</h1>
      </div>

      <div className="flex gap-10 text-[#C9C9C9] font-medium">
        <button className="text-[#F6E7B2] border-b-2 border-[#F6E7B2] pb-1">
          Dashboard
        </button>
        <button onClick={handleLogout}>Log out</button>
      </div>

      <div className="flex items-center gap-5">
        <IoNotificationsOutline size={24} className="text-[#D4D4D4]" />

        <div className="w-11 h-11 rounded-full border bg-[#F6E7B2] justify-center items-center flex border-[#F6E7B2]">
          <p className="text-[#2B2B2B]">U</p>
        </div>
      </div>
    </nav>
  );
}
