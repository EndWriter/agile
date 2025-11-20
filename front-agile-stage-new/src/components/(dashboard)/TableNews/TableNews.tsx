"use client";
import { User } from "next-auth";
import { useEffect, useState } from "react";
import { fetchList } from "@/utils/fetch/fetchList";

export default function TableNews({
  user,
}: {
  user: User;
}) {
  const [copied, setCopied] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getEmails = async () => {
      try {
        const emailsData = await fetchList("emails", "", user);
        const emailStrings = emailsData.map((item: any) => item.email || item);
        setEmails(emailStrings);
      } catch (error) {
        console.error("Erreur lors de la récupération des emails :", error);
      } finally {
        setLoading(false);
      }
    };

    getEmails();
  }, [user]);

  const handleCopy = async () => {
    try {
      const emailsString = emails.join("\n");
      await navigator.clipboard.writeText(emailsString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Erreur lors de la copie dans le presse-papier :", error);
    }
  };

  if (loading) {
    return (
      <div className="text-gray-500 text-sm animate-pulse">
        Chargement des emails...
      </div>
    );
  }

  return (
    <div className="p-4 bg-white shadow rounded-lg max-w-[200vh] mx-10 my-10 justify-center">
      <button
        onClick={handleCopy}
        disabled={emails.length === 0}
        className={`px-4 py-2 rounded-md text-white transition 
          ${emails.length === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-uimm-blue-3 hover:bg-uimm-blue-2"}`}
      >
        {copied ? "Copié !" : "Copier dans le presse-papier"}
      </button>

      {emails.length > 0 && (
        <>
          <div className="mt-4 text-sm text-gray-500">
            {emails.length} email(s) trouvé(s)
          </div>
          <div className="mt-2 p-3 bg-gray-100 text-sm text-gray-700 whitespace-pre-wrap rounded-md max-h-[70vh] overflow-auto">
            {emails.join("\n")}
          </div>
        </>
      )}
    </div>
  );
}
