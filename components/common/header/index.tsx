import React from "react";
import Profile from "@/public/assets/images/profile.png";
import Image from "next/image";

export default function Header() {
  return <header className="border-b border-colour h-[80px] flex items-center shrink-0">
    <div className="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <div>
          <h3 className="text-[28px] font-semibold">Statistics</h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center justify-center">
            <i className="icon icon-notification text-secondary"></i>
          </span>
          <div className="rounded-full w-[40px] h-[40px]">
            <Image src={Profile} width={200} height={200} alt="Profile" className="object-cover rounded-full" priority />
          </div>
        </div>
    </div>
  </header>;
}
