import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getConfig } from "../lib/cms";

export function AgencyPage() {
  const [affiliateUrl, setAffiliateUrl] = useState(
    "https://www.evotravelagent.com/maxscott",
  );

  useEffect(() => {
    getConfig().then((cfg) => {
      if (cfg.affiliate_url?.trim()) setAffiliateUrl(cfg.affiliate_url.trim());
    });
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      <iframe
        key={affiliateUrl}
        title="Agencia afiliada"
        src={affiliateUrl}
        className="h-[calc(100vh-4rem)] w-screen border-0"
        allow="fullscreen"
      />
    </motion.section>
  );
}
