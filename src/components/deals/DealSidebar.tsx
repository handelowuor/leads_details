import React from "react";
import { Avatar } from "@/components/ui/avatar";
import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ChevronUp, ChevronDown } from "lucide-react";

interface DealSidebarProps {
  activeView?: "pipeline" | "list";
  deals?: DealCategory[];
  onViewChange?: (view: "pipeline" | "list") => void;
  onDealSelect?: (deal: any) => void;
}

interface DealCategory {
  name: string;
  value: string;
  deals: number;
  items?: DealItem[];
}

interface DealItem {
  title: string;
  address: string;
  contact: {
    name: string;
    initial: string;
  };
  value: string;
  counts: {
    notes: number;
    tasks: number;
    files?: number;
    emails?: number;
  };
}

const DealSidebar = ({
  activeView = "pipeline",
  deals = defaultDeals,
  onViewChange,
  onDealSelect,
}: DealSidebarProps) => {
  return (
    <div className="w-[260px] h-full bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 bg-[#3d3d3d] text-white">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold">Deals Pipeline</h1>
          <div className="flex flex-col">
            <ChevronUp className="h-3 w-3 text-gray-400" />
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </div>
        </div>

        <div className="flex bg-[#2d2d2d] rounded-lg p-1 mb-3">
          <button
            onClick={() => onViewChange?.("pipeline")}
            className={`flex-1 py-2 px-3 text-xs rounded-md transition-colors flex items-center justify-center space-x-2 ${
              activeView === "pipeline"
                ? "bg-black text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <span>Pipeline</span>
          </button>
          <button
            onClick={() => onViewChange?.("list")}
            className={`flex-1 py-2 px-3 text-xs rounded-md transition-colors flex items-center justify-center space-x-2 ${
              activeView === "list"
                ? "bg-black text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
            <span>List</span>
          </button>
        </div>

        <div className="text-xs text-gray-400">Project</div>
      </div>

      <div className="flex-1 overflow-auto bg-white">
        {deals.map((category, index) => (
          <div key={index} className="border-b border-gray-200">
            <div className="p-3 bg-gray-100">
              <div className="text-[10px] text-gray-500 uppercase font-semibold mb-1 tracking-wide">
                {category.name}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">
                  {category.value}
                </span>
                <span className="text-xs text-gray-500">
                  {category.deals} deals
                </span>
              </div>
            </div>

            {category.items?.map((item, idx) => (
              <div
                key={idx}
                className="px-4 py-3 border-t border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => onDealSelect?.(item)}
              >
                <div className="font-medium text-gray-900 text-sm">
                  {item.title}
                </div>
                <div className="text-xs text-gray-500 mt-1">{item.address}</div>

                <div className="flex items-center mt-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center mr-2 font-medium">
                    {item.contact.initial}
                  </div>
                  <span className="text-xs text-gray-700">
                    {item.contact.name}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <span className="font-bold text-gray-900 text-sm">
                    {item.value}
                  </span>
                  <div className="flex items-center space-x-2">
                    {item.counts.notes > 0 && (
                      <div className="flex items-center text-xs text-gray-400">
                        <svg
                          className="w-3 h-3 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                        {item.counts.notes}
                      </div>
                    )}
                    {item.counts.tasks > 0 && (
                      <div className="flex items-center text-xs text-gray-400">
                        <svg
                          className="w-3 h-3 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                          />
                        </svg>
                        {item.counts.tasks}
                      </div>
                    )}
                    {item.counts.files && item.counts.files > 0 && (
                      <div className="flex items-center text-xs text-gray-400">
                        <svg
                          className="w-3 h-3 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                        {item.counts.files}
                      </div>
                    )}
                    {item.counts.emails && item.counts.emails > 0 && (
                      <div className="flex items-center text-xs text-gray-400">
                        <svg
                          className="w-3 h-3 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        {item.counts.emails}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const defaultDeals: DealCategory[] = [
  {
    name: "PROSPECTION",
    value: "$6,500.00",
    deals: 8,
    items: [],
  },
  {
    name: "Plumbing Services",
    value: "$850.00",
    deals: 1,
    items: [
      {
        title: "Plumbing Services",
        address: "345 Park Ave S",
        contact: {
          name: "Jane Cooper",
          initial: "J",
        },
        value: "$850.00",
        counts: {
          notes: 1,
          tasks: 2,
        },
      },
    ],
  },
  {
    name: "Roofing Repairs",
    value: "$1,250.00",
    deals: 1,
    items: [
      {
        title: "Roofing Repairs",
        address: "4517 Washington Ave",
        contact: {
          name: "Annette Willie",
          initial: "A",
        },
        value: "$1,250.00",
        counts: {
          notes: 1,
          tasks: 2,
          files: 1,
        },
      },
    ],
  },
  {
    name: "Paint & Drywall Repairs",
    value: "$2,480.00",
    deals: 1,
    items: [
      {
        title: "Paint & Drywall Repairs",
        address: "255 Columbus Cir",
        contact: {
          name: "Kathryn Murphy",
          initial: "K",
        },
        value: "$2,480.00",
        counts: {
          notes: 1,
          tasks: 3,
          files: 1,
          emails: 6,
        },
      },
    ],
  },
  {
    name: "Cleaning",
    value: "$350.00",
    deals: 1,
    items: [
      {
        title: "Cleaning",
        address: "190 Beach 64th St",
        contact: {
          name: "Bryan Smith",
          initial: "B",
        },
        value: "$350.00",
        counts: {
          notes: 1,
          tasks: 2,
          files: 1,
          emails: 8,
        },
      },
    ],
  },
  {
    name: "Chimney Sweeps",
    value: "$1,200.00",
    deals: 1,
    items: [
      {
        title: "Chimney Sweeps",
        address: "8502 Preston St",
        contact: {
          name: "Eleanor Pena",
          initial: "E",
        },
        value: "$1,200.00",
        counts: {
          notes: 0,
          tasks: 0,
        },
      },
    ],
  },
];

export default DealSidebar;
