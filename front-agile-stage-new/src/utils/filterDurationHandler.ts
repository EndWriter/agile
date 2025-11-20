interface FilterRange {
  [key: string]: [number, number];
}

const filterRanges: FilterRange = {
  id1: [0, 24],
  id2: [24, 72],
  id3: [72, 40000],
};

export default function filterDurationHandler(
  filteredValues: number[]
): number[] {
  // Obtenez les plages de valeurs à partir des indices
  const selectedRanges = filteredValues.map((index) => {
    const key = `id${index + 1}`;
    return filterRanges[key];
  });

  // Si aucune plage sélectionnée, renvoyer un tableau vide
  if (selectedRanges.length === 0) {
    return [];
  }

  // Si toutes les plages sont sélectionnées
  if (filteredValues.length === 3) {
    return [selectedRanges[0][0], selectedRanges[selectedRanges.length - 1][1]];
  }

  // Si certaines plages sont désélectionnées
  const minValue = selectedRanges[0][0];
  const maxValue = selectedRanges[selectedRanges.length - 1][1];
  return [minValue, maxValue];
}
