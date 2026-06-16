import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({href, children}) => {
    const pathname= usePathname();

    return (
        <Link className={pathname == href ? "bg-blue-500 px-3 py-2 rounded" : ""} href={href}>{children}</Link>
    );
};

export default NavLink;