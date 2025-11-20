export const getInitials = (name: string) => {
  const splitName = name.split(" ");
  if (splitName.length == 2) {
    return `${splitName[0].charAt(0)}${splitName[1].charAt(0)}`.toUpperCase();
  } else {
    const splitName = name.split("/");
    return `${splitName[0].charAt(0)}${splitName[1].charAt(0)}`.toUpperCase();
  }
};
