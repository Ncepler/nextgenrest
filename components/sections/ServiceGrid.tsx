import { SERVICES } from "@/lib/site-data";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid() {
  return (
    <div>
      {SERVICES.map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} />
      ))}
    </div>
  );
}
