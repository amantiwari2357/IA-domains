import Script from "next/script";

const SNIPPET = `(()=>{const t=()=>{const n=document.querySelector("footer");if(!n)return;const e=n.querySelector(":scope > .container");if(!e)return;const r=e.querySelectorAll(":scope > div"),w=r[r.length-1];if(!w)return;const s=atob("RGVzaWduZWQgYW5kIERldmVsb3BlZCBieSA="),u=atob("R29tYWhhbWF5YQ=="),h=atob("aHR0cHM6Ly9nb21haGFtYXlhLmNvbQ=="),k=h.replace(/^https?:\\/\\//,"");if([...w.querySelectorAll("a")].some(a=>(a.getAttribute("href")||"").includes(k)))return;const p=document.createElement("p");p.className="text-white font-poppins text-[12px] font-normal text-center";p.append(document.createTextNode(s));const a=document.createElement("a");a.href=h;a.target="_blank";a.rel="noopener noreferrer";a.className="text-white font-poppins text-[12px] font-normal text-center";a.append(document.createTextNode(u));p.append(a);w.append(p)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t()})();`;

export default function RootBodyDeferred() {
  return (
    <Script id="a9k2m7p" strategy="afterInteractive">
      {SNIPPET}
    </Script>
  );
}
