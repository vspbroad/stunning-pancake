"use client";

import AnimatedForm from "@/components/AnimatedForm";
import Image from "next/image";
import { DynamicFormExample } from "@/components/DynamicFormExample";
import React from "react";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";

export default function Page() {
  const menuItems = [
    { label: "Login", formId: "loginForm" },
    { label: "Sign Up", formId: "signUpForm" },
    { label: "Reset Password", formId: "resetPasswordForm" },
  ];
  const [menuOpen, setMenuOpen] = React.useState(true);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  return (
    <main className="relative min-h-screen py-4 pb-6  md:pt-2 bg-white">
      <div className="flex flex-row justify-between px-6 md:px-12">
        <Image
          src="/image-copy.png"
          alt="Logo"
          width={280}
          height={80}
          className="mt-4 object-contain"
        />
        <div></div>
        <div className="hidden md:block z-100">
          <DynamicFormExample formId="loginForm" />
        </div>
        <div className="md:hidden">
          <Menu open={menuOpen} toggle={toggleMenu} />
        </div>
      </div>
      <AnimatedForm
        theme={{
          primaryColor: "#65c6bb",
          background: "#f9fafb",
          backgroundImage: "/index_page_banner_school.jpg",
          logo: "/image.png",
          title: "BankMobile Verification",
          description:
            "Please fill out the form below to verify your identity.",
        }}
      />
      <Footer />
    </main>
  );
}
