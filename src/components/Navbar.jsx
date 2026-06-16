'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import NavLink from "./NavLink";

const Navbar = () => {
  const pathname = usePathname();
  console.log(pathname);

  if (pathname.startsWith("/dashboard")) return <></>;
  return (
    <div className="my-6 flex justify-between items-center flex-wrap">
      <Link href={"/"} className="text-4xl py-3">
        🏪My story
      </Link>
      <nav className="space-x-4">
        <NavLink href={"/about"}>About</NavLink>
        <NavLink href={"/story"}>Story</NavLink>
        <NavLink href={"/tutorials"}>Tutorials</NavLink>
        <NavLink href={"/register"}>Register</NavLink>
        <NavLink href={"/login"}>Login</NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
