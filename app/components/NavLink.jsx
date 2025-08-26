"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-end p-4">
      <ul className="flex space-x-4">
        <li>
          <Link
            href="/"
            className={`text-blue-500 hover:underline ${
              pathname === "/" ? "font-bold" : ""
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className={`text-blue-500 hover:underline ${
              pathname === "/about" ? "font-bold" : ""
            }`}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/projects"
            className={`text-blue-500 hover:underline ${
              pathname === "/projects" ? "font-bold" : ""
            }`}
          >
            Projects
          </Link>
        </li>

        <li>
          <Link
            href="/skills"
            className={`text-blue-500 hover:underline ${
              pathname === "/skills" ? "font-bold" : ""
            }`}
          >
            Skills
          </Link>
        </li>
        <li>
          <Link
            href="/blog"
            className={`text-blue-500 hover:underline ${
              pathname === "/blog" ? "font-bold" : ""
            }`}
          >
            Blog
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className={`text-blue-500 hover:underline ${
              pathname === "/contact" ? "font-bold" : ""
            }`}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
