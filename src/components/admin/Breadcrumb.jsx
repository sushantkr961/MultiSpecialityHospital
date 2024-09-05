import Link from "next/link";
import React from "react";

function Breadcrumb({ items }) {
  return (
    <div className="flex items-center overflow-x-auto whitespace-nowrap">
      {items?.map((item, index) => (
        <React.Fragment key={index}>
          <Link
            href={item.href}
            className={`text-gray-600 dark:text-gray-200 hover:underline ${
              index === items.length - 1
                ? "text-blue-600 dark:text-blue-400"
                : ""
            }`}
          >
            {item.label}
          </Link>

          {/* Show arrows between breadcrumb items, except after the last item */}
          {index < items.length - 1 && (
            <span className="mx-5 text-gray-500 dark:text-gray-300 rtl:-scale-x-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default Breadcrumb;
