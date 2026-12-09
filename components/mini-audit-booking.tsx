import { GhlEmbedScript } from "@/components/ghl-embed-script";

const CALENDAR_ID = "noXWktVgamWnlYVkTVbd";
// GHL's snippet appends a generated suffix. A fixed one keeps the static export stable.
const IFRAME_ID = `${CALENDAR_ID}_1733760000000`;

export function MiniAuditBooking() {
  return (
    <div className="ghl-booking">
      <div className="ghl-booking-slot">
        <iframe
          src={`https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`}
          id={IFRAME_ID}
          title="Book your free mini-audit review"
          scrolling="no"
          style={{ width: "100%", border: "none", overflow: "hidden" }}
        />
      </div>
      <GhlEmbedScript />
    </div>
  );
}
