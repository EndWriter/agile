import { Dispatch, SetStateAction } from "react";

// Function to handle the opening of all elements linked and redirect to the element selected
export const openAndGoToTarget = (
  setAccordionState: Dispatch<SetStateAction<string[]>>,
  accordionState: string[],
  index: string
) => {
  const splidIndex = index.split("_");
  const newIndexArray: string[] = [];
  for (let i = 4; i <= splidIndex.length; i += 2) {
    // Find all the index that we need to open
    // First find the index with the slice, we know each 2 times we need to do it
    // Then transform the array toString() and replace the ',' into '_'
    const newIndex = splidIndex.slice(0, i).toString().replaceAll(",", "_");
    newIndexArray.push(newIndex);
  }
  // Add all paths that aren't already open
  const newPaths = newIndexArray.filter(
    (path) => !accordionState.includes(path)
  );

  console.log(newPaths, newIndexArray, accordionState);
  if (newPaths.length > 0) {
    setAccordionState((prev) => [...prev, ...newPaths]);

    // Allow time for React to update the DOM
    setTimeout(() => {
      scroll2El(index);
    }, 100);
  } else {
    // If all paths are already open, just scroll
    scroll2El(index);
  }
};

// A scroller function that takes element id and smooth scrolls to it.
const scroll2El = (id: string) => {
  // Give a bit more time for rendering
  setTimeout(() => {
    const element = document.getElementById(id);

    if (!element) return;

    // Use scrollIntoView for better cross-browser support
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Alternative approach using window.scrollTo
    // const yOffset = -60; // Adjust this value for your header height
    // const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
    // window.scrollTo({top: y, behavior: 'smooth'});
  }, 100); // Increased timeout
};
