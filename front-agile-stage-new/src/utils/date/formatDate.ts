/**
 * Fonction pour formater une date en chaîne de caractères
 * @param dateString
 * @returns
 */
export const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };
  if (dateString == undefined) {
    return "erreur";
  }
  const date = new Date(dateString);
  const formattedDate = new Intl.DateTimeFormat("fr-FR", options).formatToParts(
    date
  );
  const day = formattedDate.find((part) => part.type === "day")?.value;
  const month = formattedDate
    .find((part) => part.type === "month")
    ?.value?.slice(0, 3);
  const year = formattedDate.find((part) => part.type === "year")?.value;

  return `${day} ${month} ${year}`;
};
