import { useState, useRef, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { LogOut } from "lucide-react";

const UserMenu = () => {
  const { user, handleLogout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initial = user?.username?.charAt(0).toUpperCase() || "U";

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        type="button"
        className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-heading font-semibold text-xs flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {initial}
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-52 rounded-xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-2 flex flex-col gap-1.5 z-50"
          role="menu"
        >
          <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 px-3 py-2 truncate border-b border-neutral-200 dark:border-neutral-800">
            {user?.username}
          </p>
          <button
            type="button"
            className="flex items-center gap-2 w-full px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
            onClick={handleLogout}
            role="menuitem"
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
