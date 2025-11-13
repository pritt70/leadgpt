"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "@/public/assets/logo/logo.svg";

export default function Sidebar() {
  const [menuList, setMenuList] = useState<any[]>([
    { _id: "dashboard", name: "Dashboard", icon: "icon-dashboard" },
    { _id: "campaigns", name: "Campaigns", icon: "icon-campaigns" },
    { _id: "inbox", name: "Inbox", icon: "icon-inbox" },
    { _id: "senders", name: "Senders", icon: "icon-senders" },
    { _id: "playbook_resources", name: "Playbook / Resources", icon: "icon-playbook", },
    { _id: "statistics", name: "Statistics", icon: "icon-statistics" },
    { _id: "analytics", name: "Analytics", icon: "icon-analytics" },
    { _id: "integrations", name: "Integrations", icon: "icon-integration" },
    { _id: "knowledge_base", name: "Knowledge Base", icon: "icon-knowledge" },
  ]);

  return (
    <div className="w-[300px] h-screen bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#F8F8FE_100%)] border-r border-colour flex flex-col justify-between">
      <div className="p-6 flex items-center space-x-2 border-b border-colour">
        <Image
          src={Logo}
          width={732}
          height={32}
          alt="Logo"
          className="object-cover"
          priority
        />
        <button>
          <i className="icon icon-colleps text-primary"></i>
        </button>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        {menuList.some((item) =>
          ["dashboard", "campaigns", "inbox", "senders", "playbook_resources"].includes(item._id)
        ) && (
          <>
            <p className="m-4 !text-[10px] uppercase">Campaign & Outreach</p>

            {menuList
              .filter((item) =>
                ["dashboard", "campaigns", "inbox", "senders", "playbook_resources"].includes(item._id)
              )
              .map((item, index) => (
                <div key={index} className="flex items-center gap-4 mx-4 my-auto min-h-[48px]">
                  <i className={`icon text-secondary ${item.icon}`}></i>
                  <p>{item.name}</p>
                </div>
              ))}
          </>
        )}

        {menuList.some((item) =>
          ["statistics", "analytics", "integrations", "knowledge_base"].includes(item._id)
        ) && (
          <>
            <p className="m-4 !text-[10px] uppercase">Insights & Management</p>

            {menuList
              .filter((item) =>
                ["statistics", "analytics", "integrations", "knowledge_base"].includes(item._id)
              )
              .map((item, index) => (
                <div key={index} className="flex items-center gap-4 mx-4 my-auto min-h-[48px]">
                  <i className={`icon text-secondary ${item.icon}`}></i>
                  <p>{item.name}</p>
                </div>
              ))}
          </>
        )}
      </div>

      <div className="p-4 border-t border-colour flex items-center gap-2">
        <i className="icon icon-help-support text-secondary"></i>
        <p>Help and Support</p>
      </div>
    </div>

  );
}
