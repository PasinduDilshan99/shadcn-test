"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function NavMain({
  items,
}: {
  items: {
    id: number;
    cardColor: string;
    cardImgUrl: string;
    cardTitle: string;
    cardRouterLink: string;
    isActive: boolean;
    requiredPermissions: string[];
    subItems?: {
      id: string;
      name: string;
      label: string;
      value: string;
      path: string;
    }[];
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const validSubItems =
            item.subItems?.filter(
              (sub) => sub.path && sub.path.trim() !== ""
            ) || [];

          return (
            <Collapsible
              key={item.id}
              asChild
              defaultOpen={item.isActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.cardTitle}
                    className={`
                      ${
                      item.isActive
                        ? "bg-blue-600 text-white"
                        : "hover:bg-blue-100 hover:text-blue-600"
                    }`}
                  >
                    {item.cardImgUrl && (
                      <Image
                        src={item.cardImgUrl}
                        alt={item.cardTitle}
                        width={20}
                        height={20}
                      />
                    )}
                    <span>{item.cardTitle}</span>
                    {validSubItems.length > 0 && (
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    )}
                  </SidebarMenuButton>
                </CollapsibleTrigger>

                {validSubItems.length > 0 && (
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {validSubItems.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.id}>
                          <SidebarMenuSubButton
                            asChild
                            className={`${
                              subItem.path === item.cardRouterLink
                                ? "bg-blue-600 text-white"
                                : "hover:bg-blue-100 hover:text-blue-600"
                            }`}
                          >
                            <a href={subItem.path}>
                              <span>{subItem.name}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                )}
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
