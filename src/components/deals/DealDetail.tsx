"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Calendar,
  Clock,
  MapPin,
  MoreVertical,
  ChevronRight,
  X,
  Info,
} from "lucide-react";

interface DealDetailProps {
  deal?: {
    id: string;
    title: string;
    address: string;
    amount: number;
    stage: string;
    stageTime: string;
    contact: {
      name: string;
      email: string;
      phone: string;
      source: string;
    };
    salesperson: {
      name: string;
      avatar: string;
    };
    createdAt: string;
  };
}

const DealDetail = ({ deal }: DealDetailProps) => {
  return (
    <div className="bg-white h-full flex relative">
      {/* Left Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200 bg-white">
          <div className="text-sm text-gray-500">
            2 of 7 in Proposal Sent Stage
          </div>
          <button className="text-[#84cc16] hover:text-[#65a30d] font-medium text-sm transition-colors">
            Close
          </button>
        </div>

        {/* Deal Info Section */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-2 mb-3">
            <Badge className="bg-[#fce7f3] text-[#be185d] hover:bg-[#fce7f3] text-[10px] font-semibold px-2 py-0.5 uppercase">
              HOT LEADS
            </Badge>
            <Badge className="bg-[#e5e7eb] text-[#4b5563] hover:bg-[#e5e7eb] text-[10px] font-semibold px-2 py-0.5 uppercase">
              REPEAT
            </Badge>
          </div>

          <div className="text-sm text-gray-500 mb-1">Deal #192748</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Paint & Drywall Repairs
          </h1>
          <div className="text-gray-600 mb-4">2972 Washington Ave</div>

          <div className="flex items-center space-x-2">
            <Button className="bg-[#84cc16] hover:bg-[#65a30d] text-white px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors">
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>New Proposal</span>
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 px-3 py-2 hover:bg-gray-50 transition-colors"
            >
              <Calendar className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 px-3 py-2 hover:bg-gray-50 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Pipeline Section */}
        <div className="px-6 py-5 border-b border-gray-200 bg-white">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Pipeline:</span>
              <span className="font-semibold text-gray-900">
                Deals Pipeline
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Stage:</span>
              <span className="font-semibold text-gray-900">Proposal Sent</span>
              <button className="text-gray-400 hover:text-gray-600">
                <Info className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-sm text-gray-500 mb-4">
            Been this stage for 48 minutes
          </div>

          <div className="flex items-center space-x-0">
            <div className="flex-1 bg-[#a7f3d0] text-[#065f46] text-center py-2.5 px-2 rounded-l-md text-xs font-medium relative">
              New Leads
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[8px] border-l-[#a7f3d0]"></div>
            </div>
            <div className="flex-1 bg-[#a7f3d0] text-[#065f46] text-center py-2.5 px-2 text-xs font-medium relative">
              Request Rec...
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[8px] border-l-[#a7f3d0]"></div>
            </div>
            <div className="flex-1 bg-[#a7f3d0] text-[#065f46] text-center py-2.5 px-2 text-xs font-medium relative">
              In Draft
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[8px] border-l-[#a7f3d0]"></div>
            </div>
            <div className="flex-1 bg-[#10b981] text-white text-center py-2.5 px-2 text-xs font-medium relative">
              Proposal Sent
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[8px] border-l-[#10b981]"></div>
            </div>
            <div className="flex-1 bg-[#e5e7eb] text-[#9ca3af] text-center py-2.5 px-2 text-xs font-medium relative">
              Approved
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[8px] border-l-[#e5e7eb]"></div>
            </div>
            <div className="flex-1 bg-[#e5e7eb] text-[#9ca3af] text-center py-2.5 px-2 rounded-r-md text-xs font-medium">
              Rejected
            </div>
          </div>
        </div>

        {/* Sequence Section */}
        <div className="px-6 py-5 border-b border-gray-200 bg-white grid grid-cols-2 gap-8">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Active sequence</div>
              <div className="font-semibold text-gray-900 mb-1 text-sm">
                Proposals Sequence
              </div>
              <button className="text-sm text-[#84cc16] hover:text-[#65a30d] font-medium">
                Change
              </button>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Next drip</div>
              <div className="font-semibold text-gray-900 mb-1 text-sm">
                Follow up proposal
              </div>
              <div className="text-xs text-gray-500">
                Scheduled for Tomorrow 12:39 PM
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 flex flex-col">
          <div className="border-b border-gray-200 bg-white">
            <div className="flex space-x-8 px-6">
              <button className="py-3 border-b-2 border-[#84cc16] text-gray-900 font-medium text-sm transition-colors">
                Activity
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 flex items-center space-x-1 text-sm transition-colors">
                <span>Appointments</span>
                <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-xs ml-1">
                  1
                </span>
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 flex items-center space-x-1 text-sm transition-colors">
                <span>Proposals</span>
                <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-xs ml-1">
                  1
                </span>
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm transition-colors">
                Invoices
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm transition-colors">
                Notifications
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm transition-colors">
                Notes
              </button>
              <button className="py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300 text-sm transition-colors">
                Tasks
              </button>
            </div>
          </div>

          {/* Activity Content */}
          <div className="flex-1 p-6 overflow-auto bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              Latest Activity
            </h3>

            <div className="space-y-6">
              {/* Email Delivered */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#d1fae5] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[#059669]"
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
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">
                        Email Delivered: Proposal Sent
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Proposal has been sent the message to the customer's
                        email.
                      </p>
                    </div>
                    <div className="text-sm text-gray-500 whitespace-nowrap ml-4">
                      Today 9:49 AM
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage Change */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#dbeafe] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 5l7 7-7 7M5 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">
                        Stage: Request Received → Proposal Sent
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Deal #192748 has been moved to the Proposal Sent stage.
                      </p>
                    </div>
                    <div className="text-sm text-gray-500 whitespace-nowrap ml-4">
                      Today 9:48 AM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="text-sm text-gray-500 hover:text-gray-900 mt-6 transition-colors">
              Show more
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 border-l border-gray-200 bg-white flex flex-col">
        {/* Proposal Card */}
        <div className="p-4 bg-gray-100 border-b border-gray-200">
          <div className="flex justify-between items-start mb-2">
            <div className="text-sm text-gray-500">Proposal Sent</div>
            <button className="text-[#84cc16] hover:text-[#65a30d] text-sm font-medium transition-colors">
              View
            </button>
          </div>
          <div className="text-3xl font-bold text-gray-900">$2,480.00</div>
        </div>

        {/* Contact Details */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4 text-sm">
            Contact Details
          </h3>

          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-[#c084fc] rounded-full flex items-center justify-center text-white font-bold text-sm">
              BR
            </div>
            <div className="font-semibold text-gray-900 text-sm">
              Brian Robbin
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <svg
                className="w-4 h-4 text-gray-400 mt-0.5"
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
              <div>
                <div className="text-xs text-gray-500">Email Address</div>
                <div className="text-sm text-gray-900">
                  brianrobbin@gmail.com
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <svg
                className="w-4 h-4 text-gray-400 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <div>
                <div className="text-xs text-gray-500">Phone</div>
                <div className="text-sm text-gray-900">(831) 522-5847</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <svg
                className="w-4 h-4 text-gray-400 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              <div>
                <div className="text-xs text-gray-500">Source</div>
                <div className="text-sm text-gray-900">LinkedIn</div>
              </div>
            </div>
          </div>
        </div>

        {/* Salesperson */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4 text-sm">Salesperson</h3>
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                alt="Ahmad Fawaid"
              />
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
            <div className="font-semibold text-gray-900 text-sm">
              Ahmad Fawaid
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="text-xs text-gray-500">
            Deal created Jan 16, 2024 9:34 AM
          </div>
        </div>

        {/* Appointments */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm">Appointments</h3>
            <button className="text-[#84cc16] hover:text-[#65a30d] text-xs font-medium flex items-center space-x-1 transition-colors">
              <Calendar className="w-3 h-3" />
              <span>Create appointment</span>
            </button>
          </div>

          <div className="text-sm text-gray-500 mb-1">Monday</div>
          <div className="font-bold text-gray-900 mb-1 text-base">
            January 19, 2024
          </div>
          <div className="text-sm text-gray-500 mb-3">10 AM - 10:30 AM</div>

          <div className="flex items-center space-x-2 mb-3">
            <div className="w-2 h-2 bg-[#84cc16] rounded-full"></div>
            <span className="font-semibold text-gray-900 text-sm">
              On-Site Estimate
            </span>
            <span className="text-gray-500 text-sm">with</span>
            <span className="font-semibold text-gray-900 text-sm">
              Brian Robbin
            </span>
            <button className="ml-auto text-gray-400 hover:text-gray-600">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-start space-x-2 text-sm text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>4517 Washington Avenue, Manchester, KY 39495</span>
          </div>

          <div className="flex items-center space-x-2">
            <Avatar className="h-6 w-6">
              <AvatarImage
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                alt="Ahmad Fawaid"
              />
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-700">Ahmad Fawaid</span>
          </div>
        </div>

        {/* Proposals */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm">Proposals</h3>
            <button className="text-[#84cc16] hover:text-[#65a30d] text-xs font-medium flex items-center space-x-1 transition-colors">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Create proposal</span>
            </button>
          </div>

          <div className="flex items-center space-x-3 mb-4">
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <div className="flex-1">
              <div className="font-semibold text-gray-900 text-sm">#192783</div>
              <div className="text-sm text-gray-600">
                Paint & Drywall Repairs
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-xs text-gray-500 mb-1">Sent date</div>
              <div className="text-sm text-gray-900">Jan 18, 2024</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Accepted Date</div>
              <div className="text-sm text-gray-900">-</div>
            </div>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs text-gray-500 mb-1">Amount</div>
              <div className="text-2xl font-bold text-gray-900">$2,480.00</div>
            </div>
            <Badge className="bg-[#fed7aa] text-[#c2410c] hover:bg-[#fed7aa] font-semibold text-xs uppercase">
              PENDING
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealDetail;
