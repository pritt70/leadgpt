"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "@/public/assets/logo/logo.svg";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Sidebar() {
  const pathname = usePathname();
  const [menuList, setMenuList] = useState<any>({
    camping_menu: [
      { _id: "dashboard", name: "Dashboard", icon: "icon-dashboard", path: "" },
      { _id: "campaigns", name: "Campaigns", icon: "icon-campaigns", path: "" },
      { _id: "inbox", name: "Inbox", icon: "icon-inbox", path: "" },
      { _id: "senders", name: "Senders", icon: "icon-senders", path: "" },
      { _id: "playbook_resources", name: "Playbook / Resources", icon: "icon-playbook", path: "" },
    ],
    insights_menu: [
      { _id: "statistics", name: "Statistics", icon: "icon-statistics", path: "/" },
      { _id: "analytics", name: "Analytics", icon: "icon-analytics", path: "" },
      { _id: "integrations", name: "Integrations", icon: "icon-integration", path: "" },
      { _id: "knowledge_base", name: "Knowledge Base", icon: "icon-knowledge", path: "" },
    ]
  });

  function activeMenu(currentPath: string, path: string) {
    if (currentPath === path) return "bg-[linear-gradient(276.78deg,#A08BFF_12.73%,#6F5DED_66.26%)] text-white";
    return 
  }

  function meetForExport() {
    return (
      <div className="mx-auto mb-6 rounded-lg border border-colour bg-[linear-gradient(143.83deg,#F4F2FF_-4.14%,#FFFFFF_78.88%)] w-[266px] h-[137px] absolute bottom-0 left-0 right-0 flex justify-center gap-6 flex-col px-4">
        <div className="flex items-center gap-4">
          <div className="rounded-lg w-[48px] h-[48px] rounded-lg overflow-hidden">
            <Image src="/assets/images/profile-2.png" width={266} height={137} alt="Export meet" className="object-cover" priority />
          </div>
          <div>
            <p className="mb-[6px] text-black-500 !text-xs">Your LeadGPT expert is</p>
            <p className="text-secondary !text-sm font-bold">Aman Kaya</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-6 max-h-[36px]">
            <i className="icon icon-mail text-black-500 !w-[20px] !h-[20px]"></i>
            <span className="text-sm text-black-500">Email</span>
          </button>
          <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-6 max-h-[36px] bg-primary">
            <i className="icon icon-meet text-white !w-[20px] !h-[20px]"></i>
            <span className="text-sm text-white">Meet</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <aside className="w-[300px] min-w-[300px] h-screen bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#F8F8FE_100%)] border-r border-colour flex flex-col shrink-0">
      <div className="p-6 flex items-center space-x-2 border-b border-colour h-[80px] shrink-0">
        <Image src={Logo} width={732} height={32} alt="Logo" className="object-cover" priority />
        <button>
          <i className="icon icon-colleps text-primary"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto relative">
        <div className="p-6">
          <p className="m-4 !text-[10px] uppercase">Campaign & Outreach</p>
          {menuList.camping_menu.map((item: any, index: number) => (
            <div key={index} className={`${pathname === item.path ? "bg-[linear-gradient(276.78deg,#A08BFF_12.73%,#6F5DED_66.26%)] text-white rounded-lg" : ""}`}>
              <Link href={item.path} className={`flex items-center gap-4 mx-4 my-auto min-h-[48px]`}>
                <i className={`icon  ${pathname === item.path ? "text-white" : "text-secondary"} ${item.icon}`}></i>
                <p>{item.name}</p>
              </Link>
            </div>
          ))}

          <p className="m-4 !text-[10px] uppercase">Insights & Management</p>
          {menuList.insights_menu.map((item: any, index: number) => (
            <div key={index} className={`${pathname === item.path ? "bg-[linear-gradient(276.78deg,#A08BFF_12.73%,#6F5DED_66.26%)] text-white rounded-lg" : ""}`}>
              <Link href={item.path} className={`flex items-center gap-4 mx-4 my-auto min-h-[48px]`}>
                <i className={`icon  ${pathname === item.path ? "text-white" : "text-secondary"} ${item.icon}`}></i>
                <p>{item.name}</p>
              </Link>
            </div>
          ))}
        </div>
        {meetForExport()}
      </div>

      <div className="p-4 border-t border-colour flex items-center gap-2 shrink-0">
        <i className="icon icon-help-support"></i>
        <p>Help and Support</p>
      </div>
    </aside>
  );
}
