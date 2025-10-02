"use client";
import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function TeamSwitcher({
  teams,
}: {
  teams: {
    name: string;
    logo: React.ElementType;
    plan: string;
  }[];
}) {
  const { open} = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="null"
              className="px-6 py-4 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {open ? (
                <div className="flex gap-2.5 flex-col">
                  <div className="text-center flex justify-center items-center bg-[#ACD8FF66] rounded-full text-[#252525] w-[40px] h-[40px]">
                    AS
                  </div>
                  <div>
                    <div className="font-bold text-md">Akila Sugathadasa</div>
                    <div className="font-medium text-xs">Admin User</div>
                  </div>
                </div>
              ) : (
                <div></div>
                // <div className="text-center flex justify-center items-center bg-[#ACD8FF66] rounded-full text-[#252525] w-[25px] h-[25px]">
                //   AS
                // </div>
              )}
            </SidebarMenuButton>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
