"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { TeamSwitcher } from "./team-switcher";
import { NavMain } from "./nav-main";
import { NavProjects } from "./nav-projects";
import { NavUser } from "./nav-users";
import Image from "next/image";
import { permissions } from "@/utills/permissions";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      id: 0,
      cardColor: "#A8D164",
      cardImgUrl: "/assets/menu-icons/cash_in.png",
      cardTitle: "home",
      cardRouterLink: "/home",
      isActive: false,
      requiredPermissions: [],
      subItems: [],
    },
    {
      id: 1,
      cardColor: "#A8D164",
      cardImgUrl: "/assets/menu-icons/cash_in.png",
      cardTitle: "mCash Topup",
      cardRouterLink: "/home/mcash-topup",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_ACC_DEPOSIT],
      subItems: [
        {
          id: 1,
          name: "customerTopup",
          label: "Customer Top Up",
          value: "",
          path: "/home/mcash-topup/customer-topup",
        },
        {
          id: 2,
          name: "retailerTopup",
          label: "Retailer Top Up",
          value: "",
          path: "/home/mcash-topup/retailer-topup",
        },
      ],
    },
    {
      id: 2,
      cardColor: "#27AE60",
      cardImgUrl: "/assets/menu-icons/cash_out.png",
      cardTitle: "mCash Withdrawal",
      cardRouterLink: "/home/mcash-withdrawal",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_ACC_WITHDRAW],
      subItems: [],
    },
    {
      id: 3,
      cardColor: "#0EAD9A",
      cardImgUrl: "/assets/menu-icons/bank_deposit.png",
      cardTitle: "Bank Deposit",
      cardRouterLink: "/home/select-bank",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_BANK_DEPOSIT],
      // bank APIs
      subItems: [
        {
          id: 1,
          name: "customerTopup",
          label: "Customer Top Up",
          value: "",
          path: "/home/bank-deposit/customer-topup",
        },
        {
          id: 2,
          name: "retailerTopup",
          label: "Retailer Top Up",
          value: "",
          path: "/home/bank-deposit/retailer-topup",
        },
      ],
    },
    {
      id: 4,
      cardColor: "#14B9E7",
      cardImgUrl: "/assets/menu-icons/bill_payment.png",
      cardTitle: "Bill Payments",
      cardRouterLink: "/home/bill-payments",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_PAY_UTILITIES],
      subItems: [
        {
          id: "1",
          name: "Pay Utilities",
          label: "pay-utilities",
          value: "Pay Utilities",
          path: "/home/bill-payments/pay-utilities",
        },
        {
          id: "2",
          name: "Insurance Payments",
          label: "insurance-payments",
          value: "Insurance Payments",
          path: "/home/bill-payments/insurance-payments",
        },
        {
          id: "3",
          name: "Leasing",
          label: "leasing",
          value: "Leasing",
          path: "/home/bill-payments/leasing",
        },
        {
          id: "4",
          name: "Donation",
          label: "donation",
          value: "Donation",
          path: "/home/bill-payments/donation",
        },
        {
          id: "5",
          name: "Other Institute",
          label: "other-institute",
          value: "Other Institute",
          path: "/home/bill-payments/other-institute",
        },
        {
          id: "6",
          name: "Health Care",
          label: "health-care",
          value: "Health Care",
          path: "/home/bill-payments/health-care",
        },
        {
          id: "7",
          name: "Education Institutes",
          label: "education-institutes",
          value: "Education Institutes",
          path: "/home/bill-payments/education-institutes",
        },
        {
          id: "8",
          name: "Mobile Operators",
          label: "mobile-operators",
          value: "Mobile Operators",
          path: "/home/bill-payments/mobile-operators",
        },
        {
          id: "9",
          name: "Gov. Services",
          label: "gov-services",
          value: "Gov. Services",
          path: "/home/bill-payments/gov-services",
        },
        {
          id: "10",
          name: "GovPay",
          label: "gov-pay",
          value: "GovPay",
          path: "/home/bill-payments/gov-pay",
        },
      ],
    },
    {
      id: 5,
      cardColor: "#CC386F",
      cardImgUrl: "/assets/menu-icons/bulk_transfer.png",
      cardTitle: "Bulk Transaction",
      cardRouterLink: "/home/bulk-transaction",
      isActive: false,
      requiredPermissions: [
        permissions.menu.PAGE_BULK_DISBURSEMENT_NEW,
        permissions.menu.PAGE_BULK_PAY_UTILITIES,
        permissions.menu.PAGE_BULK_TRANSFER,
      ],
      subItems: [
        {
          id: 1,
          name: "bulkAmountTransfer",
          label: "Bulk Amount Transfer",
          value: "",
          path: "/home/bulk-transaction/bulk-amount-transfer",
        },
        {
          id: 2,
          name: "bulkDisbursement",
          label: "Bulk Disbursement",
          value: "",
          path: "/home/bulk-transaction/bulk-disbursement",
        },
        {
          id: 2,
          name: "bulkUtilityPayments",
          label: "Bulk Utility Payments",
          value: "",
          path: "/home/bulk-transaction/bulk-utility-payments",
        },
      ],
    },
    {
      id: 7,
      cardColor: "#34495E",
      cardImgUrl: "/assets/menu-icons/report.png",
      cardTitle: "Reports",
      cardRouterLink: "/home/report",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_REPORT_MENU],
      subItems: [
        {
          id: 1,
          name: "userTxnReport",
          label: "User Txn Report",
          value: "",
          path: "/home/report/user-txn-report",
        },
      ],
    },
    {
      id: 8,
      cardColor: "#56CC77",
      cardImgUrl: "/assets/menu-icons/good_purchase.png",
      cardTitle: "Goods Purchase",
      cardRouterLink: "/home/goods-purchase",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_GOODS_PURCHASE],
      subItems: [],
    },
    {
      id: 9,
      cardColor: "#dccd38",
      cardImgUrl: "/assets/menu-icons/recycle_food.png",
      cardTitle: "Recyc/Termin Fund Claim",
      cardRouterLink: "/home/recycled-fund-claim",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_RECYCLED_FUND_CLAIMED],
      subItems: [],
    },
    {
      id: 10,
      cardColor: "#aa45d4",
      cardImgUrl: "/assets/menu-icons/r2r_txn.png",
      cardTitle: "Retailer To Retailer",
      cardRouterLink: "/home/r2r-transaction",
      isActive: false,
      requiredPermissions: [
        permissions.menu.PAGE_AC_TRNSFR_RET_TO_RET,
        permissions.menu.PAGE_AC_TRNSFR_RET_TO_RET_APPROVE,
      ],
      subItems: [
        {
          id: 1,
          name: "add",
          label: "Add",
          value: "",
          path: "/home/r2r-transaction/add",
        },
        {
          id: 2,
          name: "approve",
          label: "Approve",
          value: "",
          path: "/home/r2r-transaction/approve",
        },
      ],
    },
    {
      id: 11,
      cardColor: "#0359a2",
      cardImgUrl: "/assets/menu-icons/Mobitel_payments.png",
      cardTitle: "Mobitel Payments",
      cardRouterLink: "/home/mobitel-payments",
      isActive: false,
      requiredPermissions: [permissions.menu.PAGE_RES_MOB_PAY],
      subItems: [
        {
          id: 1,
          name: "reload",
          label: "Reload",
          value: "",
          path: "/home/mobitel-payments/reload",
        },
        {
          id: 2,
          name: "billPayments",
          label: "billPayments",
          value: "",
          path: "/home/mobitel-payments/bill-payments",
        },
        {
          id: 3,
          name: "dataPlan",
          label: "Data Plan",
          value: "",
          path: "/home/mobitel-payments/data-plan",
        },
        {
          id: 4,
          name: "eVouchers",
          label: "e-Vouchers",
          value: "",
          path: "/home/mobitel-payments/e-vouchers",
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
