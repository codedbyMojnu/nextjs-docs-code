import NavLink from "./components/NavLink";
import "./globals.css";

export const metadata = {
  title: "Mojnu Miah Personal Portfolio",
  description: "Hello, I'm Mojnu Miah, a passionate frontend web developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 ml-1 lg:ml-20 md:ml-10 text-gray-900">
        <NavLink />


        {children}
      </body>
    </html>
  );
}
