import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Chat } from "./_components/chat";
import { conversations } from "./_components/data";

export const metadata = createScreenMetadata({
  title: "Care Team Chat",
  description: "Coordinate patient care across doctors, nurses, and front desk staff.",
  canonical: "/chat",
});

export default function Page() {
  return <Chat conversations={conversations} />;
}
