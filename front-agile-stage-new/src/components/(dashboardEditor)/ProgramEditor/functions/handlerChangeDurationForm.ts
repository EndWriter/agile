import {
  DurationChapter,
  DurationFormData,
} from "@/components/(dashboard)/Modal/formsModal";

export const handlerChangeDurationForm = (
  event: React.ChangeEvent<HTMLInputElement>,
  durationForm: DurationFormData,
  mode?: string
) => {
  let { name, value } = event.target;

  if (value == "") {
    value = "0";
  }
  let removeOne = 1;
  if (mode == undefined) {
    removeOne = 0;
  }
  if (name.includes("certification")) {
    let splitName = name.split("_");
    let sectionId = Number.parseFloat(splitName[1]) - removeOne;
    let chapterId = Number.parseFloat(splitName[3]);
    let certificationId = Number.parseFloat(splitName[5]);
    let blockId = Number.parseFloat(splitName[7]);
    let skillId = Number.parseFloat(splitName[9]);
    let moduleId = Number.parseFloat(splitName[11]);
    let moduleName = splitName[12];
    const elementToChange = (
      durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"certification">
    ).blocks[blockId].skills[skillId].modules[moduleId];

    if (elementToChange.name.toLowerCase() === moduleName.toLowerCase()) {
      const actualChapter = durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"certification">;

      actualChapter.hasChange = true;
      const diffWithPrevious =
        Number.parseFloat(value) -
        actualChapter.blocks[blockId].skills[skillId].modules[moduleId].value;
      // apply the diff with previous on all the parent Elements
      actualChapter.blocks[blockId].skills[skillId].value += diffWithPrevious;
      actualChapter.blocks[blockId].value += diffWithPrevious;
      actualChapter.value += diffWithPrevious;
      durationForm.sections[sectionId].value += diffWithPrevious;
      durationForm.value += diffWithPrevious;
      actualChapter.blocks[blockId].skills[skillId].modules[moduleId].value =
        Number.parseFloat(value);
    }

    return durationForm;
  } else if (name.includes("block")) {
    let splitName = name.split("_");
    let sectionId = Number.parseFloat(splitName[1]) - removeOne;
    let chapterId = Number.parseFloat(splitName[3]);
    let blockId = Number.parseFloat(splitName[5]);
    let skillId = Number.parseFloat(splitName[7]);
    let moduleId = Number.parseFloat(splitName[9]);
    let moduleName = splitName[10];
    const elementToChange = (
      durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"block">
    ).skills[skillId].modules[moduleId];

    if (elementToChange.name.toLowerCase() === moduleName.toLowerCase()) {
      const actualChapter = durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"block">;
      actualChapter.hasChange = true;

      const diffWithPrevious =
        Number.parseFloat(value) -
        actualChapter.skills[skillId].modules[moduleId].value;

      // apply the diff with previous on all the parent Elements
      actualChapter.skills[skillId].value += diffWithPrevious;
      actualChapter.value += diffWithPrevious;
      durationForm.sections[sectionId].value += diffWithPrevious;
      durationForm.value += diffWithPrevious;
      actualChapter.skills[skillId].modules[moduleId].value =
        Number.parseFloat(value);
    }

    return durationForm;
  } else if (name.includes("skill")) {
    let splitName = name.split("_");
    let sectionId = Number.parseFloat(splitName[1]) - removeOne;
    let chapterId = Number.parseFloat(splitName[3]);
    let skillId = Number.parseFloat(splitName[5]);
    let moduleId = Number.parseFloat(splitName[7]);
    let moduleName = splitName[8];
    const elementToChange = (
      durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"skill">
    ).modules[moduleId];

    if (elementToChange.name.toLowerCase() === moduleName.toLowerCase()) {
      const actualChapter = durationForm.sections[sectionId].chapters[
        chapterId
      ] as DurationChapter<"skill">;
      actualChapter.hasChange = true;

      const diffWithPrevious =
        Number.parseFloat(value) - actualChapter.modules[moduleId].value;
      // apply the diff with previous on all the parent Elements
      actualChapter.value += diffWithPrevious;
      durationForm.sections[sectionId].value += diffWithPrevious;
      durationForm.value += diffWithPrevious;
      actualChapter.modules[moduleId].value = Number.parseFloat(value);
      actualChapter.hasChange = true;
    }

    return durationForm;
  } else if (name.includes("module")) {
    let splitName = name.split("_");
    let sectionId = Number.parseFloat(splitName[1]) - removeOne;
    let chapterId = Number.parseFloat(splitName[3]);
    let moduleName = splitName[6];
    const elementToChange =
      durationForm.sections[sectionId].chapters[chapterId];

    if (elementToChange.name.toLowerCase() === moduleName.toLowerCase()) {
      (
        durationForm.sections[sectionId].chapters[
          chapterId
        ] as DurationChapter<"module">
      ).hasChange = true;

      const diffWithPrevious =
        Number.parseFloat(value) -
        (
          durationForm.sections[sectionId].chapters[
            chapterId
          ] as DurationChapter<"module">
        ).value;
      // apply the diff with previous on all the parent Elements
      durationForm.sections[sectionId].value += diffWithPrevious;
      durationForm.value += diffWithPrevious;
      durationForm.sections[sectionId].chapters[chapterId].value +=
        diffWithPrevious;
      durationForm.sections[sectionId].chapters[chapterId].hasChange = true;
    }

    return durationForm;
  } else if (name.includes("stage")) {
    let splitName = name.split("_");
    let chapterId = Number.parseFloat(splitName[3]);
    (
      durationForm.sections[4].chapters[chapterId] as DurationChapter<"module">
    ).hasChange = true;
    value = (Number.parseFloat(value) * 3.5) as any;
    (
      durationForm.sections[4].chapters[chapterId] as DurationChapter<"module">
    ).hasChange = true;
    const diffWithPrevious =
      Number.parseFloat(value) -
      (
        durationForm.sections[4].chapters[
          chapterId
        ] as DurationChapter<"module">
      ).value;
    const actualChapter = durationForm.sections[4].chapters[
      chapterId
    ] as DurationChapter<"stage">;
    actualChapter.hasChange = true;

    // apply the diff with previous on all the parent Elements
    durationForm.sections[4].value += diffWithPrevious;
    durationForm.value += diffWithPrevious;
    durationForm.sections[4].chapters[chapterId].value =
      Number.parseFloat(value);
    durationForm.sections[4].chapters[chapterId].default_value =
      Number.parseFloat(value);
    durationForm.sections[4].chapters[chapterId].hasChange = true;
  }
  return durationForm;
};
