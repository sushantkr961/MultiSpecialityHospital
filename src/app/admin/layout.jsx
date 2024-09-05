import { Inter } from "next/font/google";
import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";
import Breadcrumb from "@/components/admin/Breadcrumb";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin - MultiSpiciality Hospital",
  description: "Developed by sushant kumar",
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex flex-col flex-1">
            <Navbar />
            <main className="flex-1 p-4 overflow-auto bg-white dark:bg-gray-800">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
