import NavMenu, { MobileNavSidebarButton } from "@/components/header/NavMenu";
import ProfileButton from "@/components/header/ProfileButton";
import Image from "next/image";
import Link from "next/link";

export default function AppBase({children}: {children?: React.ReactNode}) {
    return (
        <div className="min-h-full flex flex-col w-full">
            <header className="h-14 md:h-16 px-0 md:px-4 border-b border-border sticky top-0 z-40 opacity-100 bg-surface">
                <div className="max-w-content mx-auto px-4 md:px-6 flex items-center justify-between gap-4 h-full">
                    <MobileNavSidebarButton className="md:hidden" />
                    <Link href="/" className="flex items-center gap-1 shrink-0">
                        <Image
                            src={"/logo.svg"}
                            alt="logo"
                            width={32}
                            height={32}
                            className="size-8 rounded-lg grid place-items-center"
                        />
                        <p className="text-lg font-bold gap-2.5">FixIt</p>
                    </Link>

                    <NavMenu className="hidden md:block" />
                    <div className="flex items-center">
                        <ProfileButton />
                    </div>
                </div>
            </header>

            <div className="w-full max-w-content mx-auto ">
                {children}
            </div>
            <footer>

            </footer>
        </div>
    )
}