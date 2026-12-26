"use client"
import dynamic from "next/dynamic";

// Next 15: `ssr: false` n'est autorisé que dans un Client Component
const DynamicBgBody = dynamic(() => import("@/Components/atoms/BgBody"), { ssr: false });

export default DynamicBgBody;
