import { useState } from "react";

export const usePageBreaks = (dataContent: any, setDataContent: React.Dispatch<React.SetStateAction<any>>) => {
  const [activePageBreaks, setActivePageBreaks] = useState<boolean>(false);

  const handleTogglePageBreak = () => {
    const newActivePageBreaks = !activePageBreaks;
    setActivePageBreaks(newActivePageBreaks);

    setDataContent((prevData: any) => ({
      ...prevData,
      page_breaks: newActivePageBreaks,
    }));
  };
  return activePageBreaks;
};
