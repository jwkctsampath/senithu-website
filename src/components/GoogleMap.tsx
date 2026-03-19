import { COMPANY } from "@/lib/site-config";

const MAP_QUERY = encodeURIComponent(
  `${COMPANY.address} Nedagamuwa Kotugoda Sri Lanka`
);

export function GoogleMap() {
  const src = `https://maps.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`;

  return (
    <iframe
      title={`Map: ${COMPANY.name} office location`}
      src={src}
      className="aspect-video w-full min-h-[240px] border-0 grayscale-[0.3] contrast-[1.1]"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
