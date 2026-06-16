import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="my-6 flex justify-between items-center flex-wrap">
      <Link href={"/"} className="text-4xl py-3">🏪My story</Link>
      <nav className="space-x-4">
        <Link href={'/about'}>About</Link>
        <Link href={'/story'}>Story</Link>
        <Link href={'/tutorials'}>Tutorials</Link>
        <Link href={'/register'}>Register</Link>
        <Link href={'/login'}>Login</Link>
      </nav>
    </div>
  );
};

export default Navbar;
