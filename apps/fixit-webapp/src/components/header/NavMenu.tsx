"use client"

import Link from "next/link"
import { IterationCcw, Menu, Plus, SquareChevronLeft } from "lucide-react";
import { cn } from "cn";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

const navItems = [
  {
    name: "Home", href: "/"
  },
  {
    name: "About", href: "/about"
  },
  {
    name: "News", href: "/news"
  },
  {
    name: "Contact", href: "/contact"
  }
]

//for larger screen
export default function NavMenu({ className }: { className?: string }) {
  const pathName = usePathname();
  return (
    <nav className={className}>
      <ul className="flex gap-1">
        {
          navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={cn("h-10 px-3 rounded-lg text-sm font-medium text-subtle hover:bg-gray-100", (pathName === item.href) ? "bg-primary-wash text-primary-hover font-semibold" : "")}>
                {item.name}
              </Link>
            </li>
          ))
        }
      </ul>
    </nav>
  )
}

export function MobileNavSidebarButton({ className }: { className?: string }) {

  return (
    <SidebarTrigger render={<Button variant="outline" size="icon" className={className}>
      <Menu />
    </Button>} />

  )
}

export function MobileNavSidebarMenu() {
  const pathName = usePathname();
  return (
    <Sidebar className="p-2.5">
      <SidebarHeader className="font-bold text-2xl select-none w-full flex flex-row">
        <SidebarTrigger render={<Button variant="outline" size="icon">
          <SquareChevronLeft  />
        </Button>} />
        <div className="flex-1 shrink-0"><p className="text-center">Menu</p></div>  
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}><SidebarMenuButton render={<Link href={item.href} className={cn("h-10 px-3 rounded-lg text-sm font-medium text-subtle hover:bg-gray-100", (pathName === item.href) ? "bg-primary-wash text-primary-hover font-semibold" : "")}>{item.name}</Link>}></SidebarMenuButton></SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}