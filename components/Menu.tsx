// components/Menu.tsx
import React from "react";
import Link from "next/link";
import { XMarkIcon, Bars3Icon } from "@heroicons/react/24/outline";
import { DynamicFormExample } from "./DynamicFormExample";

type MenuProps = {
  open: boolean;
  toggle: () => void;
};

const Menu: React.FC<MenuProps> = ({ open, toggle }) => {
  return (
    <>
      {/* <button onClick={toggle} className="focus:outline-none md:hidden">
        {open ? (
          <XMarkIcon className="w-8 h-8 text-gray-800" />
        ) : (
          <Bars3Icon className="w-8 h-8 text-gray-800" />
        )}
      </button> */}

      {/* Slide-in Menu */}
      {/* {open && ( */}
        <div className="absolute top-16 left-0 w-full bg-white shadow-md z-50 p-4  px-8 flex flex-col space-y-4">
          {/* <Link href="/" className="text-lg font-medium hover:text-blue-500">
            Home
          </Link> */}
          <DynamicFormExample formId="loginForm" />
        </div>
      {/* )} */}
    </>
  );
};

export default Menu;
