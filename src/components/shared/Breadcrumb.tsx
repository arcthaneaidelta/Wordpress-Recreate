import React from "react";
import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] font-medium leading-[1.4] mb-3">
      <div className="flex flex-wrap items-center text-[#4F5E71]">
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && (
              <span className="mx-1.5 inline-flex items-center" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="5"
                  height="11"
                  viewBox="0 0 5 11"
                  fill="none"
                >
                  <path
                    d="M4.571 0.199999L1.736 10.784H0.56L3.395 0.199999H4.571Z"
                    fill="#AAAFB6"
                  />
                </svg>
              </span>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[#4F5E71]">{item.label}</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}
