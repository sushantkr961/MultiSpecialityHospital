import Breadcrumb from "@/components/admin/Breadcrumb";
import React from "react";

const Admin = () => {
  // Define breadcrumb items for the Admin Dashboard
  const breadcrumbItems = [{ label: "Dashboard", href: "/admin" }];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />

      {/* Admin dashboard content */}
      <h1>Welcome to the Admin Dashboard</h1>
    </div>
  );
};

export default Admin;
