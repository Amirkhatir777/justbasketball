import ComingSoon from "@/components/ComingSoon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بسکتبال فانتزی",
};

export default function Page() {
  return (
    <ComingSoon
      eyebrow="بسکتبال فانتزی"
      title="بسکتبال فانتزی"
      description="این صفحه به‌زودی امکان ساخت تیم فانتزی و رقابت با دیگر کاربران را فراهم می‌کند."
    />
  );
}
