import styles from "@/components/themeawarelogo.module.css";
import darkIcon from "@public/branding/jq-icon-dark.svg";
import lightIcon from "@public/branding/jq-icon-light.svg";
import Image from "next/image";
import React from "react";

export default function ThemeAwareLogo({height, width, className}: {height?: number; width?: number; className?: string}) {
  return (<>
    <Image src={lightIcon} alt={"Justin Quinn logo"} height={height} width={width} className={`${className} ${styles.dark}`}/>
    <Image src={darkIcon} alt={"Justin Quinn logo"} height={height} width={width} className={`${className} ${styles.light}`}/>
  </>)
}