import TableContent from "@/components/TableContent";
import TableHeader from "@/components/TableHeader";
import doctors from "@/data/doctors";
import React from "react";

const headers = ["img", "Name", "Status", "Role", "Email address", "Teams"];
const keys = ["img", "name", "status", "role", "email", "teams"];

const DoctorsList = () => {
  return (
    <section className="container px-4 mx-auto">
      <div className="flex items-center gap-x-3">
        <h2 className="text-lg font-medium text-gray-800 dark:text-white">
          Team members
        </h2>
        <span className="px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-full dark:bg-gray-800 dark:text-blue-400">
          {doctors.length} doctors
        </span>
      </div>
      <div className="flex flex-col mt-6">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden border border-gray-200 dark:border-gray-700 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <TableHeader headers={headers} />
                <TableContent
                  datas={doctors}
                  keys={keys}
                  editable={true}
                  deleteable={true}
                />
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorsList;
