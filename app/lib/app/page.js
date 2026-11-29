import { redirect } from "next/navigation";

// The old home page lived at /lib/app. It moved to / — this route just
// forwards there so old links keep working.
export default function LegacyHome() {
  redirect("/");
}
