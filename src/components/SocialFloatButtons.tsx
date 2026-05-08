import { useEffect, useMemo, useState } from "react";
import {
  IoLogoWhatsapp,
  IoLogoFacebook,
  IoLogoInstagram,
} from "react-icons/io5";
import { getConfig } from "../lib/cms";
import type { SiteConfig } from "../types";

export function SocialFloatButtons() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    getConfig().then(setConfig);
  }, []);

  const socials = useMemo(
    () => [
      {
        label: "WhatsApp",
        href: "https://wa.me/50499226071",
        className: "bg-[#25D366] hover:bg-[#128C7E]",
        icon: <IoLogoWhatsapp size={24} />,
      },
      {
        label: "Facebook",
        href: config?.facebook_url?.trim() || "https://facebook.com",
        className: "bg-[#1877F2] hover:bg-[#0d65d9]",
        icon: <IoLogoFacebook size={24} />,
      },
      {
        label: "Instagram",
        href: config?.instagram_url?.trim() || "https://instagram.com",
        className:
          "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90",
        icon: <IoLogoInstagram size={24} />,
      },
    ],
    [config?.facebook_url, config?.instagram_url],
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${social.className}`}
          aria-label={social.label}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}
