import { Personalize } from "../cards";
import { designs } from "@/lib/collection";
export default function VideoPage() {
  return <Personalize design={designs[0]} english={false} video />;
}
