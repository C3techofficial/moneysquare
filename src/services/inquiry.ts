export async function sendInquiry(inquiry) {
  const response = await fetch(import.meta.env.VITE_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(inquiry),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to send enquiry");
  }

  return result;
}