'use client';

import Portal from "@comp/forms/Portal";
import { useLockBodyScroll } from "@/utils/useBodyLockScroll";
import { useRouter } from "next/navigation";
import clsx from "clsx";

type ModalProps = {
    children: React.ReactNode;
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    size: 'sm' | 'md' | 'lg' | 'full';
    footer?: boolean;
    panelClassName?: string;
}

const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
};

export const Modal = ({
    children,
    isOpen = false,
    onClose,
    title = '',
    size,
    footer = false,
    panelClassName,
}: ModalProps) => {
    const router = useRouter();
    useLockBodyScroll(isOpen);
    if (!isOpen) return null;

    const isFull = size === 'full';
    const roomyPadding = !isFull && (size === 'md' || size === 'lg');

    return (
        <Portal>
            
            <div className="fixed inset-0 z-[11000] flex justify-center items-center overscroll-contain overflow-y-auto">
                <div className={clsx('fixed inset-0', !isFull && 'flex items-center justify-center p-4 sm:p-6')} onClick={onClose}>
                    <div
                        className="absolute inset-0 flex items-center justify-center bg-black/50 transition-opacity duration-300 ease-out"
                        onClick={onClose}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            onClick={(e) => e.stopPropagation()}
                            className={clsx(
                                'relative isolate bg-white shadow-lg transition-all duration-300 ease-out',
                                isFull
                                    ? 'flex h-[100dvh] max-h-[100dvh] min-h-0 w-full flex-col overflow-hidden rounded-none animate-in fade-in duration-200'
                                    : clsx(
                                          'flex max-h-[90vh] flex-col overflow-hidden rounded-xl animate-in fade-in zoom-in-95',
                                          sizes[size as keyof typeof sizes],
                                          panelClassName,
                                          !panelClassName && 'w-full',
                                      ),
                            )}
                        >
                            {title && (
                                <div className="flex shrink-0 items-center justify-center border-b border-gray-200 px-4 py-3">
                                    <h2 className="text-lg font-semibold">{title}</h2>
                                </div>
                            )}
                            {isFull ? (
                                <div className="scrollbar-thin flex min-h-0 flex-1 flex-col overflow-hidden p-0">
                                    {children}
                                </div>
                            ) : (
                                <div
                                    className={clsx(
                                        'scrollbar-thin min-h-0 flex-1 overflow-y-auto',
                                        roomyPadding ? 'px-10 py-5' : 'p-4',
                                    )}
                                >
                                    {children}
                                </div>
                            )}
                            {footer && (
                                <div
                                    className={clsx(
                                        'flex shrink-0 items-center justify-between border-t border-gray-200 py-3',
                                        roomyPadding ? 'px-10' : 'px-6',
                                    )}
                                >
                                    <button className="bg-[#1A1F36] my-1 text-[#7B7B7B] bg-gray-100 text-[12px] font-poppins rounded-[8px] px-4 py-1.5 whitespace-nowrap" onClick={() => {
                                        router.back()
                                    }}>
                                        Clear all
                                    </button>
                                    <button className="bg-[#1A1F36] my-1 text-white text-[14px] font-[600] font-poppins rounded-[8px] px-4 py-2 whitespace-nowrap" onClick={onClose}>
                                        Find Properties
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Portal>
    )
}

export default Modal;