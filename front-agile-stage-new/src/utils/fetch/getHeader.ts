import { User } from "next-auth";

export const getHeader = (user: User, isFormData?: boolean) => {
  const baseHeaders = {
    Authorization: `Bearer ${user ? user.token : ""}`,
    "X-Pole": user ? user.pole : "",
    "Access-Control-Allow-Origin": "*",
  };

  if (isFormData) {
    return baseHeaders;
  } else {
    return {
      ...baseHeaders,
      Accept: "application/json",
      "Content-Type": "application/json",
    };
  }
};
