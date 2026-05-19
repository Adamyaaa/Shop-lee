"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRef } from "react";

import { ProfileIcon } from "@/shared/components/icons/svgIcons";
import Button from "@/shared/components/UI/button";
import { useToggleMenu } from "@/shared/hooks/useToggleMenu";
import { cn } from "@/shared/utils/styling";

const NavBarProfile = () => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useToggleMenu(false, menuRef);
  const { data: session } = useSession();

  const toggleMenu = () => {
    setIsActive((prev) => !prev);
  };

  return (
    <div className="relative">
      <Button
        onClick={toggleMenu}
        className={cn(
          "border-white h-9 hover:border-gray-300 transition-all text-gray-500 text-sm duration-300",
          isActive && "border-gray-300 bg-gray-50"
        )}
      >
        <ProfileIcon width={16} className="fill-white transition-all duration-300 stroke-gray-500 stroke-2" />
        <span className="select-none hidden lg:block ml-1">
          {session?.user?.name ? `Hi, ${session.user.name.split(" ")[0]}` : "Account"}
        </span>
      </Button>
      
      <div
        ref={menuRef}
        className={cn(
          "w-[160px] absolute rounded-lg overflow-hidden flex flex-col items-center top-[42px] right-0 border border-gray-300 bg-white shadow-md scale-[0.97] invisible opacity-0 transition-all duration-300 p-1 z-10",
          isActive && "scale-100 visible opacity-100"
        )}
      >
        {session ? (
          <>
            <Link 
              href="/admin" 
              onClick={() => setIsActive(false)}
              className="w-full text-center py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Dashboard
            </Link>
            <button
              onClick={() => {
                setIsActive(false);
                signOut();
              }}
              className="w-full text-center py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-md transition-colors border-0 bg-transparent cursor-pointer"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link 
              href="/login" 
              onClick={() => setIsActive(false)}
              className="w-full text-center py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              onClick={() => setIsActive(false)}
              className="w-full text-center py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default NavBarProfile;
