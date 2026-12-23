'use client';

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function Portal({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false);
    const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

    useEffect(() => {
        setMounted(true);
        
        let element = document.getElementById('modal-root');
        if (!element) {
            element = document.createElement('div');
            element.id = 'modal-root';
            document.body.appendChild(element);
        }
        
        element.style.position = 'relative';
        element.style.zIndex = '11000';
        setPortalElement(element);

        return () => {
            
        };
    }, []);

    if (!mounted || !portalElement) return null;

    return createPortal(children, portalElement);
}
