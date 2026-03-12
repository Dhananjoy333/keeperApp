import { useState, useRef, useEffect } from "react";

export default function ProfileMenu(props) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
   }, []);


  return (
    <div className="relative inline-block z-50" ref={menuRef}>
      {/* Profile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 rounded-full bg-gray-200 px-4 py-2 hover:bg-gray-300 cursor-pointer"
      >
        <img
          src={props.img_src}
          alt="user"
          className="h-10 w-10 rounded-full"
        />
        <span className="font-medium">{props.name}</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg border">
          <ul className="py-1">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={props.onClick_myAccount}>
              My Account
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Settings
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500">
              Logout
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
