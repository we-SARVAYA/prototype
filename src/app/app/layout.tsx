import type { ReactNode } from "react";
import { ViewSwitcher } from "@/components/view-switcher";
import { DeviceStage } from "@/components/customer/device-stage";

export default function CustomerAppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#2a1810] bg-[radial-gradient(ellipse_at_top_left,_#4a2410,_#1a0f08_60%)]">
      <DeviceStage>{children}</DeviceStage>
      <ViewSwitcher />
    </div>
  );
}
