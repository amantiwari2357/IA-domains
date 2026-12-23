import Link from "next/link"
import arrowLeftIcon from "@assets/icon/arrow-left.png"
import Image from "next/image"
import menuIcon from "@assets/icon/menubar.png"
import { BackButtonClient } from "./back-button.client";
import SideMenuBarRouter from "../layout/SideMenuBarRouter.client";

export default function MobileNavigation({
  title,
  backFallbackHref = "/",
}: {
  title: string;
  
  backFallbackHref?: string;
}) {
    return (
        <div className="fixed top-0 left-0 right-0 z-100 h-16 w-full bg-white shadow-[0_2px_12px_0_rgba(0,0,0,0.05)]">
            <div className="flex h-full items-center gap-3 px-4">
                <BackButtonClient className="flex items-center gap-2" ariaLabel="Go back" fallbackHref={backFallbackHref}>
                    <Image src={arrowLeftIcon} alt="Back Button" width={20} height={20} className="inline-block h-4 w-auto" />
                </BackButtonClient>
                <input
                    type="checkbox"
                    id="menu"
                    className="peer hidden"
                />

                <div className="flex items-center gap-2">
                    <label htmlFor="menu" className="cursor-pointer">
                        <Image
                            src={menuIcon}
                            alt="Menu"
                            width={32}
                            height={32}
                        />
                    </label>
                </div>
                <SideMenuBarRouter />
                <label
                    htmlFor="menu"
                    className=" fixed inset-0 z-40 bg-black/40 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity"/>
                <div>
                    <h2 className="text-[18px] font-[500] font-poppins">{title}</h2>
                </div>
                <div aria-hidden="true" className="w-12" />
            </div>
        </div>
    )
}

export function MobileBackButton({ onBack }: { onBack?: () => void }) {
    return (
        <header className="relative z-10 flex w-full shrink-0 items-center border-b border-gray-200 bg-white px-4 py-3.5">
            <BackButtonClient
                onNavigate={onBack}
                className="flex items-center gap-2 text-[15px] font-medium text-[#1A1F36] [-webkit-tap-highlight-color:transparent]"
                ariaLabel={onBack ? "Close" : "Go back"}
            >
                <Image
                    src={arrowLeftIcon}
                    alt=""
                    width={20}
                    height={20}
                    className="inline-block h-4 w-auto shrink-0"
                />
                Back
            </BackButtonClient>
        </header>
    );
}