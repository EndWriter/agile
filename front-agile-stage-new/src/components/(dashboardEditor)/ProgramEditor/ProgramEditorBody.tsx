import {
  ChangeEventHandler,
  Dispatch,
  MouseEventHandler,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import {
  DurationSummary,
  editorProgrammeFormData,
  EditorProgrammeFormData,
  FrontCover,
  ProductDescription,
  Summary,
} from "./ProgramTypes";
import ProgramEditorSidebar from "./ProgramEditorSidebar";
import ProgramEditorDisplayer from "./ProgramEditorDisplayer";
import {
  DurationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import AddElementModal from "@/components/(dashboard)/Modal/AddElementModal";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { handlerChangeDurationForm } from "./functions/handlerChangeDurationForm";
import { toast } from "react-toastify";
import { handlerChangeVisibility } from "./functions/handlerChangeVisibility";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import ProgrammeAddModal from "./modals/ProgramAddModal";
import { PageChapterType } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import {
  deleteChildrenProgram,
  handleAddChildrenProgram,
} from "./functions/HandlerAddChildrenProgram";
import { User } from "next-auth";

export default function ProgramEditorBody({
  formData,
  durationFormData,
  setDurationFormData,
  startResizing,
  toggleAccordion,
  accordionState,
  handleChange,
  handleOrderChange,
  isEditable,
  imageSrc,
  setImageSrc,
  goToIndex,
}: {
  formData: EditorProgrammeFormData;
  durationFormData: DurationFormData;
  setDurationFormData: Dispatch<SetStateAction<DurationFormData>>;
  startResizing: MouseEventHandler<HTMLDivElement>;
  toggleAccordion: (path: string) => void;
  accordionState: string[];
  handleChange: ChangeEventHandler<HTMLInputElement>;
  handleOrderChange: (id: number, positif: boolean) => void;
  isEditable: boolean;
  imageSrc: { index: string; file: File }[];
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
  goToIndex: (path: string) => void;
}) {
  const [displayLoading, setDisplayLoading] = useState<boolean>(true);
  const [sidebarLoading, setSidebarLoading] = useState<boolean>(true);
  const [addItemLoading, setAddItemLoading] = useState<number>();
  const [isAddElementModalOpen, setIsAddElementModalOpen] =
    useState<boolean>(false);
  const [addElementTypeAndSection, setAddElementTypeAndSection] = useState<{
    type: string;
    sectionId: number;
  }>({ type: "", sectionId: 1 });
  const [selectedElement, setSelectedElement] = useState<number[]>([]);
  // const dispatch = useDispatch();
  const session = useSession();
  const user = session.data?.user;
  const router = useRouter();

  useEffect(() => {
    if (formData.id !== 0) {
      setDisplayLoading(false);
      setSidebarLoading(false);
    }
  }, [formData]);

  const handleAddChildren = async (
    type: string,
    mode: string,
    idsToDelete?: number[]
  ) => {
    let newSections = formData.sections;
    let prevDurationForm = durationFormData;

    const findIndex = formData.sections.findIndex(
      (section) => section.section.id == addElementTypeAndSection.sectionId
    ); // Find target section

    /* ADDING MODE */
    if (mode !== "delete") {
      // Activate loading in target section
      setAddItemLoading(findIndex);

      // Helper function to handle the add
      // Location: dadhboard editor / program editor / functions
      ({ newSections, prevDurationForm } = await handleAddChildrenProgram(
        type,
        selectedElement,
        user as User,
        formData,
        findIndex,
        newSections,
        prevDurationForm
      ));

      // Update the duration form
      setDurationFormData({ ...prevDurationForm });
    } else {
      // If there is no ids to delete, return
      if (idsToDelete == undefined || (idsToDelete as any).length == 0) {
        return;
      }
      // Split the id by "_"
      let splitId = (idsToDelete as any)[0].split("_");
      // Helper function to handle the delete
      // Location: dadhboard editor / program editor / functions / handlerAddChildrenProgram
      newSections = deleteChildrenProgram(
        splitId,
        newSections,
        type,
        prevDurationForm,
        setDurationFormData
      );
    }
    // Apply the changes
    handleChange({ target: { name: "sections", value: newSections } } as any);
    // Reset the selected elements
    setSelectedElement([]);
    // Stop the loading
    setAddItemLoading(undefined);
    return;
  };

  const handleChangeVisibility = (type: string, id: string) => {
    const { newDurationFormData, newFormData } = handlerChangeVisibility(
      type,
      id,
      formData,
      durationFormData
    );
    setDurationFormData(newDurationFormData);
    handleChange({
      target: { name: "sections", value: newFormData.sections },
    } as any);
  };
  const handleOpenAddModal = (type: string, sectionId: number) => {
    setAddElementTypeAndSection({ type: type, sectionId: sectionId });
    // Create new stage in form data and in duration form data
    if (type == "stage") {
      let newSections = formData.sections;
      let newDurationFormData = durationFormData;
      newSections[sectionId - 1].chapters.push({
        id: 0,
        is_visible: true,
        title: "Nouveau stage",
        hours_duration: 0,
        json: {
          title: "Nouveau stage",
          rythme: "",
          description: "",
        },
        section_order: newSections[sectionId - 1].chapters.length + 1,
        type: "Stage",
        program_id: editorProgrammeFormData.id,
        section_id: sectionId,
        page_counter: 1,
      });

      newDurationFormData.sections[4].chapters.push({
        type: "stage",
        name: "Nouveau stage",
        value: 0,
        is_visible: true,
        default_value: 0,
        hasChange: false,
      });
      handleChange({ target: { name: "sections", value: newSections } } as any);
      setDurationFormData({ ...newDurationFormData });
    } else {
      setIsAddElementModalOpen(true);
    }
  };

  const handleChangeDurationForm = (
    event: React.ChangeEvent<HTMLInputElement>,
    mode?: string
  ) => {
    const newFormData = handlerChangeDurationForm(
      event,
      durationFormData,
      mode
    );
    setDurationFormData({ ...newFormData });
  };

  const handleOpenPdf = (index: string, id?: string) => {
    awaitOpenPdf(index, id);
  };

  const awaitOpenPdf = async (index: string, id?: string) => {
    let splitIndex = index.split("_");
    const sectionIndex = parseInt(splitIndex[1]);
    const chapterIndex = parseInt(splitIndex[3]);
    let intId = null;
    if (id != undefined) {
      let splitId = id.split("_");
      intId = parseInt(splitId[1]);
    }

    let dataToSend:
      | FrontCover
      | Summary
      | DurationSummary
      | ProductDescription
      | PageChapterType<"Free page 1">
      | PageChapterType<"Free page 2">
      | PageChapterType<"Free page 3">
      | PageChapterType<"Free page 4">
      | undefined = undefined;

    const findIndex: number = (
      formData as EditorProgrammeFormData
    ).sections[0].chapters.findIndex(
      (chapter: any) => chapter.type == "Front cover"
    );
    if (
      (
        (formData as EditorProgrammeFormData).sections[0].chapters[
          findIndex
        ] as FrontCover
      ).json !== undefined
    ) {
      (
        (
          (formData as EditorProgrammeFormData).sections[0].chapters[
            findIndex
          ] as FrontCover
        ).json as any
      ).sections = null;
    }
    if (sectionIndex !== undefined && chapterIndex !== undefined) {
      dataToSend = formData.sections[sectionIndex].chapters[
        chapterIndex
      ] as any;
    }

    if (dataToSend === undefined) {
      toast.error("Une erreur est survenue");
      return null;
    }

    const type = dataToSend.type;
    let url = "/dashboard/pdf/viewer?type=";

    if (type == "Product description") {
      router.push(
        url +
          type +
          "&formation_id=" +
          intId +
          "&element_type=" +
          findTypeOf(type, true, true)
      );
    } else if ((type as any) == "Commercial") {
      router.push(
        url +
          type +
          "&formation_id=" +
          intId +
          "&element_type=" +
          findTypeOf(type, true, true)
      );
    } else {
      router.push(
        url +
          type +
          "&formation_id=" +
          formData.id +
          "&element_type=" +
          findTypeOf(type, true, true)
      );
    }
  };
  return (
    <>
      <ProgramEditorSidebar
        formData={formData}
        startResizing={startResizing}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        handleOpenAddModal={handleOpenAddModal}
        handleAddChildren={handleAddChildren}
        sidebarLoading={sidebarLoading}
        isEditable={isEditable}
        handleOpenPdf={handleOpenPdf}
        addItemLoading={addItemLoading}
        goToIndex={goToIndex}
      />
      <ProgramEditorDisplayer
        formData={formData}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleOrderChange={handleOrderChange}
        handleChange={handleChange}
        handleChangeDurationForm={handleChangeDurationForm}
        handleChangeVisibility={handleChangeVisibility}
        durationFormData={durationFormData}
        displayLoading={displayLoading}
        handleOpenPdf={handleOpenPdf}
        isEditable={isEditable}
        handleAddChildren={handleAddChildren}
        addItemLoading={addItemLoading}
        imageSrc={imageSrc}
        setImageSrc={setImageSrc}
        handleOpenAddModal={handleOpenAddModal}
      />
      {isAddElementModalOpen &&
      addElementTypeAndSection.sectionId !== 1 &&
      addElementTypeAndSection.sectionId !== 6 ? (
        <ProgrammeAddModal
          isOpen={isAddElementModalOpen}
          setIsOpen={setIsAddElementModalOpen}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
          handleAddChildren={handleAddChildren}
        />
      ) : addElementTypeAndSection.sectionId == 1 ? (
        <AddElementModal
          type={"fiche-commerciale"}
          isOpen={isAddElementModalOpen}
          setIsOpen={setIsAddElementModalOpen}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
          handleAddChildren={handleAddChildren}
        />
      ) : null}
    </>
  );
}
