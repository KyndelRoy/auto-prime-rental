export function getMissingFields(
  body: Record<string, unknown>,
  requiredFields: string[]
) {
  return requiredFields.filter((field) => {
    const value = body[field];
    return typeof value !== "string" || value.trim().length === 0;
  });
}
