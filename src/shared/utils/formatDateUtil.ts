export const formatDate = (date: Date | string | null | undefined): string => {
  if (!date) return "??/??/?? --:--";

  const d = typeof date === "string" ? new Date(date) : date;

  if (isNaN(d.getTime())) return "??/??/?? --:--";

  return d.toLocaleString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};
