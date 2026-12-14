import Image from "next/image";
import conectadosImg from "@/public/images/Logo_ConectadosTMK.webp";
import dentalImg from "@/public/images/Logo_DentalAssist.webp";
import type { ReactNode } from "react";
import { OriontMark } from "@/components/ui/OriontLogo";
import type { BrandId } from "@/data/services";

/* ---------- logos de las empresas ----------
 * Para las filas de ServicesSection: alto ~36 px, sobre fondo claro. */

export const BRAND_LOGOS: Record<BrandId, ReactNode> = {
  conectados: <Image src={conectadosImg} alt="Conectados TMK" width={255} height={80} className="h-12 w-auto xl:h-14" />,
  oriont: (
    <span className="flex items-center gap-2" role="img" aria-label="Oriont">
      <OriontMark className="h-11 w-11 xl:h-12 xl:w-12" />
      <span aria-hidden className="font-display text-[22px] font-bold xl:text-[24px] tracking-[0.14em] text-navy">
        ORIONT
      </span>
    </span>
  ),
  dental: <Image src={dentalImg} alt="Dental Assist" width={142} height={123} className="h-14 w-auto xl:h-16" />,
};
