'use client';

import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

const navItems = [
    {label: "Library", href: "/"},
    {label: "Add New", href: "/books/new"},
]

const Navbar = () => {
    const pathName = usePathname();
    const { user } = useUser();
    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[var(--bg-primary)]">
            <div className="wrapper navbar-height py-4 flex justify-between items-center">
                <Link href="/" className="flex gap-0.5 items-center">
                    <Image src="/assets/logo.png"
                    alt="Bookly" width={42} height={26}/>
                    <span className="logo-text">Bookly</span>
                </Link>

                <nav className="w-fit flex gap-7.5
                items-center">
                    {navItems.map(({label, href}) => {
                        const isActive = pathName === href ||
                            (href !== '/' && pathName.startsWith(href));

                        return (
                            <Link href={href} key={label}
                                  className={cn('nav-link-base', isActive ? 'nav-link-active' : 'text-black hover:opacity-70')}>
                                {label}
                            </Link>
                        )
                    })}

                    <div className="flex gap-7.5 items-center">
                        <SignedOut>
                            <SignInButton mode="modal" />
                        </SignedOut>
                        <SignedIn>
                            <div className="nav-user-link">
                                <UserButton />
                                {user?.firstName && (
                                    <Link href="/subscriptions"
                                    className="nav-user-name" >
                                        {user.firstName}
                                    </Link>
                                )}
                            </div>
                        </SignedIn>
                    </div>
                </nav>
            </div>
        </header>
    )
}
export default Navbar