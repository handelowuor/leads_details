"use client";

import React, { useState, FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Calendar,
  MapPin,
  MoreVertical,
  Info,
  Mail,
  Phone,
  Globe,
  FilePlus2,
  ListChecks,
  BellRing,
  MailCheck,
  ArrowRight,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";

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
  const { toast } = useToast();

  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [sequenceOpen, setSequenceOpen] = useState(false);

  const defaultDealId = deal?.id ?? "192748";
  const defaultTitle = deal?.title ?? "Paint & Drywall Repairs";
  const defaultAddress = deal?.address ?? "2972 Washington Ave";

  function handleAppointmentSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    toast({
      title: "Appointment created",
      description: `${form.get("title")} on ${form.get("date")} at ${form.get("time")}`,
    });
    setAppointmentOpen(false);
  }

  function handleProposalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    toast({
      title: "Proposal created",
      description: `${form.get("proposalTitle")} for $${form.get("amount")}`,
    });
    setProposalOpen(false);
  }

  function handleSequenceSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast({ title: "Sequence updated", description: "Active sequence set." });
    setSequenceOpen(false);
  }

  return (
    <div className="bg-[#f9fafb] h-full flex relative">
      {/* Left Sidebar */}
      <div className="w-[340px] border-r border-gray-200 bg-white flex flex-col">
        {/* Deal Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Badge className="bg-[#fce7f3] text-[#be185d] hover:bg-[#fce7f3] text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wide border-0">
              HOT LEADS
            </Badge>
            <Badge className="bg-[#e5e7eb] text-[#4b5563] hover:bg-[#e5e7eb] text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wide border-0">
              REPEAT
            </Badge>
          </div>

          <div className="text-sm text-gray-500 mb-1">
            Deal #{defaultDealId}
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-1 leading-tight">
            {defaultTitle}
          </h1>
          <div className="text-sm text-gray-600 mb-4">{defaultAddress}</div>

          <div className="flex items-center gap-2">
            <Button
              className="bg-[#84cc16] hover:bg-[#65a30d] text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all shadow-sm hover:shadow flex-1"
              aria-label="Create new proposal"
              onClick={() => setProposalOpen(true)}
            >
              <FilePlus2 className="w-4 h-4" aria-hidden="true" />
              <span>New Proposal</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all rounded-lg"
              aria-label="Open calendar"
            >
              <Calendar className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all rounded-lg"
              aria-label="More actions"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Proposal Card */}
        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <div className="flex justify-between items-start mb-2">
            <div className="text-sm text-gray-600 font-medium">
              Proposal Sent
            </div>
            <Button
              variant="link"
              className="text-[#84cc16] hover:text-[#65a30d] text-sm font-semibold p-0 h-auto"
              aria-label="View proposal"
              onClick={() => setProposalOpen(true)}
            >
              View
            </Button>
          </div>
          <div className="text-3xl font-bold text-gray-900">$2,480.00</div>
        </div>

        {/* Contact Details */}
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4 text-sm">
            Contact Details
          </h3>

          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-pink-200 text-gray-900 font-semibold text-sm">
              BR
            </div>
            <div className="font-semibold text-gray-900 text-sm">
              Brian Robbin
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500 mb-0.5">
                  Email Address
                </div>
                <div className="text-sm text-gray-900 truncate">
                  brianrobbin@gmail.com
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500 mb-0.5">Phone</div>
                <div className="text-sm text-gray-900">(831) 522-5847</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Globe className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500 mb-0.5">Source</div>
                <div className="text-sm text-gray-900">LinkedIn</div>
              </div>
            </div>
          </div>
        </div>

        {/* Salesperson */}
        <div className="p-6 border-b border-gray-200">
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

        <div className="p-6 mt-auto">
          <div className="text-xs text-gray-500">
            Deal created Jan 16, 2024 9:34 AM
          </div>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-white">
          <div className="text-sm text-gray-600">
            2 of 7 in{" "}
            <span className="font-semibold text-gray-900">Proposal Sent</span>{" "}
            Stage
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
            aria-label="Close deal details"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Pipeline Section */}
        <div className="px-6 py-5 border-b border-gray-200 bg-white">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Pipeline:</span>
              <span className="font-semibold text-gray-900">
                Deals Pipeline
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-600">Stage:</span>
              <span className="font-semibold text-gray-900">Proposal Sent</span>
              <button
                className="text-gray-400 hover:text-gray-600"
                aria-label="Stage info"
              >
                <Info className="h-4 w-4" />
              </button>
            </div>
            <div className="text-sm text-gray-500">
              Been this stage for 48 minutes
            </div>
          </div>

          {/* Arrow pipeline */}
          <div className="flex items-center overflow-hidden rounded-lg">
            {/* Completed stages */}
            <div className="flex-1 bg-[#99f6e4] text-[#134e4a] text-center py-3 px-2 text-xs font-semibold relative transition-colors hover:bg-[#5eead4] cursor-pointer">
              New Leads
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[10px] border-l-[#99f6e4] z-10"></div>
            </div>
            <div className="flex-1 bg-[#99f6e4] text-[#134e4a] text-center py-3 px-2 text-xs font-semibold relative transition-colors hover:bg-[#5eead4] cursor-pointer">
              Request Rec...
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[10px] border-l-[#99f6e4] z-10"></div>
            </div>
            <div className="flex-1 bg-[#99f6e4] text-[#134e4a] text-center py-3 px-2 text-xs font-semibold relative transition-colors hover:bg-[#5eead4] cursor-pointer">
              In Draft
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[10px] border-l-[#99f6e4] z-10"></div>
            </div>
            {/* Active stage */}
            <div className="flex-1 bg-[#5eead4] text-[#115e59] text-center py-3 px-2 text-xs font-bold relative shadow-sm">
              Proposal Sent
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[10px] border-l-[#5eead4] z-10"></div>
            </div>
            {/* Upcoming stages */}
            <div className="flex-1 bg-[#e5e7eb] text-[#6b7280] text-center py-3 px-2 text-xs font-semibold relative transition-colors hover:bg-[#d1d5db] cursor-pointer">
              Approved
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[10px] border-l-[#e5e7eb] z-10"></div>
            </div>
            <div className="flex-1 bg-[#e5e7eb] text-[#6b7280] text-center py-3 px-2 text-xs font-semibold transition-colors hover:bg-[#d1d5db] cursor-pointer">
              Rejected
            </div>
          </div>
        </div>

        {/* Sequence Section */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white grid grid-cols-2 gap-8">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 flex items-center justify-center text-gray-400">
              <ListChecks className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Active sequence</div>
              <div className="font-semibold text-gray-900 mb-1 text-sm">
                Proposals Sequence
              </div>
              <Button
                variant="link"
                className="text-sm text-[#84cc16] hover:text-[#65a30d] font-medium p-0 h-auto"
                onClick={() => setSequenceOpen(true)}
              >
                Change
              </Button>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 flex items-center justify-center text-gray-400">
              <BellRing className="w-5 h-5" aria-hidden="true" />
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

        {/* Tabs Section */}
        <Tabs defaultValue="activity" className="flex-1 flex flex-col">
          <div className="border-b border-gray-200 bg-white">
            <TabsList className="flex h-auto items-center justify-start bg-transparent p-0 text-muted-foreground gap-6 border-b-0 px-6">
              <TabsTrigger
                value="activity"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16]"
              >
                Activity
              </TabsTrigger>
              <TabsTrigger
                value="appointments"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16] flex items-center gap-1.5"
              >
                <span>Appointments</span>
                <span className="bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded text-xs font-semibold">
                  1
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="proposals"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16] flex items-center gap-1.5"
              >
                <span>Proposals</span>
                <span className="bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded text-xs font-semibold">
                  1
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="invoices"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16]"
              >
                Invoices
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16]"
              >
                Notifications
              </TabsTrigger>
              <TabsTrigger
                value="notes"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16]"
              >
                Notes
              </TabsTrigger>
              <TabsTrigger
                value="tasks"
                className="relative bg-transparent rounded-none px-0 py-3 text-sm font-medium text-gray-600 data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:bg-transparent border-b-2 border-transparent data-[state=active]:border-[#84cc16]"
              >
                Tasks
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Activity Content */}
          <TabsContent value="activity" className="p-0 flex-1">
            <div className="p-6 bg-white">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Latest Activity
              </h3>

              <div className="space-y-6">
                {/* Email Delivered */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#d1fae5] rounded-full flex items-center justify-center flex-shrink-0">
                    <MailCheck
                      className="w-5 h-5 text-[#059669]"
                      aria-hidden="true"
                    />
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
                    <ArrowRight
                      className="w-5 h-5 text-[#2563eb]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">
                          Stage: Request Received → Proposal Sent
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Deal #{defaultDealId} has been moved to the Proposal
                          Sent stage.
                        </p>
                      </div>
                      <div className="text-sm text-gray-500 whitespace-nowrap ml-4">
                        Today 9:48 AM
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 mt-6 font-medium"
                aria-label="Show more activity"
              >
                Show more
              </Button>
            </div>
          </TabsContent>

          {/* Appointments */}
          <TabsContent value="appointments" className="p-0 flex-1">
            <div className="px-6 py-6 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Appointments
                </h3>
                <Button
                  variant="link"
                  className="text-[#84cc16] hover:text-[#65a30d] text-sm font-semibold p-0 h-auto flex items-center gap-1.5"
                  aria-label="Create appointment"
                  onClick={() => setAppointmentOpen(true)}
                >
                  <FilePlus2 className="w-4 h-4" />
                  Create appointment
                </Button>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex">
                  {/* Date */}
                  <div className="w-56 bg-white px-5 py-5 border-r border-gray-200">
                    <div className="text-[#84cc16] font-semibold text-sm mb-1">
                      Monday
                    </div>
                    <div className="text-2xl font-bold text-gray-900 leading-tight mb-3">
                      January 19, 2024
                    </div>
                    <div className="text-sm text-gray-600 font-medium">
                      10 AM - 10:30 AM
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 px-5 py-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-900 mb-3">
                          <span className="inline-flex items-center">
                            <span className="w-2 h-2 rounded-full bg-[#84cc16] mr-2"></span>
                            <span className="font-semibold">
                              On-Site Estimate
                            </span>
                          </span>
                          <span className="text-gray-600">
                            with{" "}
                            <span className="text-[#84cc16] font-semibold">
                              Brian Robbin
                            </span>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>
                            4517 Washington Avenue, Manchester, KY 39495
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Avatar className="h-5 w-5">
                            <AvatarImage
                              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                              alt="Ahmad Fawaid"
                            />
                            <AvatarFallback>AF</AvatarFallback>
                          </Avatar>
                          <span>Ahmad Fawaid</span>
                        </div>
                      </div>
                      <button
                        className="text-gray-400 hover:text-gray-600"
                        aria-label="More appointment actions"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Proposals */}
          <TabsContent value="proposals" className="p-0 flex-1">
            <div className="px-6 py-6 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Proposals
                </h3>
                <Button
                  variant="link"
                  className="text-[#84cc16] hover:text-[#65a30d] text-sm font-semibold p-0 h-auto flex items-center gap-1.5"
                  aria-label="Create proposal"
                  onClick={() => setProposalOpen(true)}
                >
                  <FilePlus2 className="w-4 h-4" />
                  Create proposal
                </Button>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex">
                  {/* Left indicator */}
                  <div className="w-1 bg-[#84cc16]" />

                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-sm mb-4">
                          <span className="text-[#84cc16] font-bold">
                            #192783
                          </span>
                          <span className="text-gray-900 font-semibold">
                            Paint & Drywall Repairs
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-6 text-sm">
                          <div>
                            <div className="text-xs text-gray-500 mb-1">
                              Sent date
                            </div>
                            <div className="text-gray-900">Jan 18, 2024</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-1">
                              Accepted Date
                            </div>
                            <div className="text-gray-900">-</div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xs text-gray-500 mb-1">
                                Amount
                              </div>
                              <div className="text-xl font-semibold text-gray-900">
                                $2,480.00
                              </div>
                            </div>
                            <span className="text-[11px] px-2.5 py-1 rounded-md bg-[#fef3c7] text-[#92400e] font-semibold uppercase tracking-wide">
                              PENDING
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        className="text-gray-400 hover:text-gray-600 ml-4"
                        aria-label="More proposal actions"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Simple placeholders for other tabs */}
          <TabsContent value="invoices" className="p-6 flex-1">
            <div className="text-sm text-gray-600">No invoices yet.</div>
          </TabsContent>
          <TabsContent value="notifications" className="p-6 flex-1">
            <div className="text-sm text-gray-600">No notifications yet.</div>
          </TabsContent>
          <TabsContent value="notes" className="p-6 flex-1">
            <div className="text-sm text-gray-600">No notes yet.</div>
          </TabsContent>
          <TabsContent value="tasks" className="p-6 flex-1">
            <div className="text-sm text-gray-600">No tasks yet.</div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <Dialog open={appointmentOpen} onOpenChange={setAppointmentOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create appointment</DialogTitle>
            <DialogDescription>
              Schedule a time with the client and add optional notes.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAppointmentSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  required
                  defaultValue="2024-01-19"
                />
              </div>
              <div>
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  required
                  defaultValue="10:00"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="On-Site Estimate"
                defaultValue="On-Site Estimate"
              />
            </div>
            <div>
              <Label>Contact</Label>
              <Select name="contact" defaultValue="brian-robbin">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select contact" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brian-robbin">Brian Robbin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Assigned to</Label>
              <Select name="assignee" defaultValue="ahmad-fawaid">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ahmad-fawaid">Ahmad Fawaid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Address"
                defaultValue="4517 Washington Avenue, Manchester, KY 39495"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Additional details..."
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAppointmentOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-[#84cc16] hover:bg-[#65a30d]">
                Save appointment
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={proposalOpen} onOpenChange={setProposalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create proposal</DialogTitle>
            <DialogDescription>
              Draft a proposal for this deal.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleProposalSubmit} className="space-y-4">
            <div>
              <Label htmlFor="proposalTitle">Title</Label>
              <Input
                id="proposalTitle"
                name="proposalTitle"
                required
                defaultValue={defaultTitle}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="amount">Amount (USD)</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  defaultValue={deal?.amount ?? 2480}
                />
              </div>
              <div>
                <Label htmlFor="due">Due date</Label>
                <Input id="due" name="due" type="date" />
              </div>
            </div>
            <div>
              <Label>Client</Label>
              <Select name="client" defaultValue="brian-robbin">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select client" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brian-robbin">Brian Robbin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="proposalNotes">Notes</Label>
              <Textarea
                id="proposalNotes"
                name="proposalNotes"
                placeholder="Scope, terms, etc."
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setProposalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-[#84cc16] hover:bg-[#65a30d]">
                Create proposal
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={sequenceOpen} onOpenChange={setSequenceOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change sequence</DialogTitle>
            <DialogDescription>
              Select a sequence to run for this deal.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSequenceSave} className="space-y-4">
            <div>
              <Label>Sequence</Label>
              <Select name="sequence" defaultValue="proposals-sequence">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select sequence" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="proposals-sequence">
                    Proposals Sequence
                  </SelectItem>
                  <SelectItem value="standard-followup">
                    Standard Follow-up
                  </SelectItem>
                  <SelectItem value="aggressive">
                    Aggressive Outreach
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSequenceOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-[#84cc16] hover:bg-[#65a30d]">
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DealDetail;
