import Script from "next/script";

const FORM_ID = "1d7EBcShbiooz2JTXXl0";
const IFRAME_ID = `inline-${FORM_ID}`;
// Initial height the embed reports before it measures the form and resizes.
const FORM_HEIGHT = "1000";

export function MiniAuditForm() {
  return (
    <div className="min-h-[1000px] w-full">
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${FORM_ID}`}
        id={IFRAME_ID}
        title="Free Mini-Audit Request"
        className="min-h-[1000px] w-full"
        style={{ width: "100%", height: "100%", border: "none", borderRadius: "3px" }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Free Mini-Audit Request"
        data-height={FORM_HEIGHT}
        data-layout-iframe-id={IFRAME_ID}
        data-form-id={FORM_ID}
      />
      <Script
        id="ghl-form-embed"
        src="https://link.msgsndr.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
