"use client"

import Link from "next/link"
import { Menu } from "lucide-react";
import { cn } from "cn";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";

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
    name: "Contact", href:"/contact"
  }
]

//for larger screen
export default function NavMenu({className}: {className?: string}) {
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

export function MobileNav({className}: {className?: string}) {
  return (
    <Button variant="outline" size="icon" className={className}>
      <Menu />
    </Button>
  )
}