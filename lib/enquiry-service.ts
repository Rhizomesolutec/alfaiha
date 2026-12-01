import type {
  EnquiryCartItem,
  QuotationCustomerDetails,
  QuotationRequestPayload,
  QuotationSubmissionResult,
} from "@/types/catalogue";

/**
 * Configure your live WhatsApp Business number (international format without '+' or spaces)
 * via NEXT_PUBLIC_ALFAIHA_WHATSAPP_NUMBER in `.env.local`.
 */
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_ALFAIHA_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") ?? "";

/**
 * Optional backend endpoint for persisting quotation enquiries to a database
 * (e.g. `/api/quotations`). Leave empty until backend integration is ready.
 */
const QUOTATION_API_ENDPOINT =
  process.env.NEXT_PUBLIC_QUOTATION_API_ENDPOINT ?? "";

export function generateReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AFQ-${y}${m}${d}-${rand}`;
}

export function formatQuotationMessage(
  payload: QuotationRequestPayload
): string {
  const lines: string[] = [
    `ALFAIHA — Quotation Request (${payload.referenceId})`,
    `----------------------------------------`,
    `Name: ${payload.customer.customerName}`,
    `Phone: ${payload.customer.phone}`,
  ];

  if (payload.customer.email?.trim()) {
    lines.push(`Email: ${payload.customer.email.trim()}`);
  }
  if (payload.customer.companyName?.trim()) {
    lines.push(`Company: ${payload.customer.companyName.trim()}`);
  }
  lines.push(`Location: ${payload.customer.location}`);

  if (payload.items.length > 0) {
    lines.push("", "Requested Products:");
    payload.items.forEach((item, index) => {
      const variantPart = item.variantLabel ? ` [${item.variantLabel}]` : "";
      const unitPart = item.unit ? ` ${item.unit}` : "";
      lines.push(
        `${index + 1}. ${item.name}${variantPart} (SKU: ${item.sku}) — Qty: ${item.quantity}${unitPart}`
      );
    });
  } else {
    lines.push("", "Requested Products: General project / catalogue enquiry");
  }

  if (payload.customer.requirements?.trim()) {
    lines.push("", "Additional Requirements:", payload.customer.requirements.trim());
  }

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (WHATSAPP_NUMBER) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

/**
 * Clean frontend submission flow with a documented API integration point.
 *
 * - When `NEXT_PUBLIC_QUOTATION_API_ENDPOINT` is configured, it POSTs the structured
 *   `QuotationRequestPayload` JSON to that endpoint.
 * - When no backend is connected yet, it does NOT pretend the request was emailed
 *   or saved on a server; it prepares a verified quotation reference and ready-to-send
 *   WhatsApp / clipboard payload so the customer can dispatch it immediately.
 */
export async function submitQuotationRequest(
  customer: QuotationCustomerDetails,
  items: EnquiryCartItem[]
): Promise<QuotationSubmissionResult> {
  const payload: QuotationRequestPayload = {
    referenceId: generateReferenceId(),
    submittedAt: new Date().toISOString(),
    customer,
    items,
    source: "alfaiha-web-catalogue",
  };

  const summaryText = formatQuotationMessage(payload);
  const whatsappUrl = buildWhatsAppUrl(summaryText);

  if (QUOTATION_API_ENDPOINT) {
    const response = await fetch(QUOTATION_API_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        `Quotation service responded with status ${response.status}. You can still send your enquiry directly via WhatsApp.`
      );
    }

    return {
      status: "submitted_to_api",
      referenceId: payload.referenceId,
      submittedAt: payload.submittedAt,
      whatsappUrl,
      summaryText,
      message:
        "Your quotation request has been received by the ALFAIHA trade desk. You may also share this reference directly on WhatsApp for faster coordination.",
    };
  }

  return {
    status: "prepared_locally",
    referenceId: payload.referenceId,
    submittedAt: payload.submittedAt,
    whatsappUrl,
    summaryText,
    message:
      "Your quotation summary has been prepared with reference ID below. Because no backend server is connected yet, please send it directly via WhatsApp or copy the summary to share with our trade desk.",
  };
}
