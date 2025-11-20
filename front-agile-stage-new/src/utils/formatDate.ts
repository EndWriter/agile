export const formatDate = (
  date: string,
  withoutHours?: boolean,
  monthInLetters?: boolean
) => {
  // Check if date is not null and if null define the date as the current date
  if (!date) return "Date inconnue";

  // Remplacer l'espace par un 'T' pour avoir un format ISO
  const formattedDateString = date.replace(" ", "T");

  const dateObject = new Date(formattedDateString);

  // Créer un objet Date
  // Format date and time separately
  const datePart = dateObject.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: monthInLetters ? "long" : "numeric",
    year: "numeric",
  });

  const timePart = dateObject.toLocaleTimeString("fr-FR", {
    hour: "numeric",
    minute: "numeric",
  });
  if (withoutHours !== undefined && withoutHours) {
    return datePart;
  } else {
    return `${datePart} - ${timePart}`;
  }
};
