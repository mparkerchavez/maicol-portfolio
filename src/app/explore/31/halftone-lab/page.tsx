import { HalftoneLab } from "@/components/explore/halftone-lab";
import { exMetadata } from "@/components/explore/shared";

export const metadata = exMetadata("Halftone lab");

/** A tuning page for the newspaper halftone on /explore/31. Not linked from the site. */
export default function Page() {
    return <HalftoneLab />;
}
