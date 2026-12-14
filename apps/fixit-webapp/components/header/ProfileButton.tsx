"use client"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar"
import { ArrowDown } from "lucide-react"
import { useState } from "react"
import { Skeleton } from "../ui/skeleton"
import {cn} from "cn"

export default function ProfileButton() {
    const [isLoaded, setIsLoaded] = useState(false); //avatar is loaded
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={
                <Button
                    variant="outline"
                    className="h-10 pl-1 pr-1 md:pr-2 gap-2.5"
                    
                >
                    <Avatar className={cn(isLoaded ? "" : "hidden")}>
                        <AvatarImage
                            src="/avatar_example.svg"
                            className="size-8 rounded-full text-[13px] font-semibold"
                            onLoadingStatusChange={(status) => {
                                if (status === "loaded") setIsLoaded(true);
                            }}
                        />
                        <AvatarFallback>?</AvatarFallback>
                    </Avatar>
                    {!isLoaded ? (
                        <Skeleton
                            className={"size-8 rounded-full text-[13px] font-semibold"}
                        />
                    ) : null}
                    <div className="hidden md:flex flex-col gap-0.5 text-left">
                        <p className="text-sm font-semibold leading-4">Name</p>
                        <p className="text-xs text-muted leading-4">Role</p>
                    </div>
                    <ArrowDown className="hidden md:block" />
                </Button>
            }
            />
            <DropdownMenuContent className="w-40" align="start">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuItem>
                        Profile
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        Billing
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        Settings
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>Team</DropdownMenuItem>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem>Email</DropdownMenuItem>
                                <DropdownMenuItem>Message</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>More...</DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                    <DropdownMenuItem>
                        New Team
                        <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>GitHub</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                    <DropdownMenuItem disabled>API</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        Log out
                        <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
