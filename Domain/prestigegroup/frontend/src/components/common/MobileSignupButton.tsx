'use client';

import Image from "next/image";
import userIcon from "@assets/icon/profile.png";
import Link from "next/link";

export default function MobileSignupButton() {
    return (
        <Link href="/login?role=agent" className="font-poppins text-[14px] flex items-center justify-between gap-2 font-[400] px-5 py-2 rounded-lg text-charcoalBlack border-2 border-charcoalBlack">
                <span>Login</span>
                <Image src={userIcon} alt="Profile" width={20} height={20} className="inline-block w-5 h-5" />
        </Link>
    )
}