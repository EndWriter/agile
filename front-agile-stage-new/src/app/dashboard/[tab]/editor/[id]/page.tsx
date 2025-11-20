"use client";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import HeaderDashboard from "@/components/(dashboardEditor)/HeaderDashboard";
import HistorySidebar from "@/components/(dashboard)/History/HistorySidebar";
import FormationEditorBody from "@/components/(formationEditor)/FormationEditorBody/FormationEditorBody";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationFormData,
  FormationFormData,
  KitFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import AddElementModal from "@/components/(dashboard)/Modal/AddElementModal";
import handleAddChildrenEditorPage from "@/utils/editor/page/handleAddChildrenEditorPage";
import handleChangeEditorPage from "@/utils/editor/page/handleChangeEditorPage";
import awaitFetchItemEditorPage from "@/utils/editor/page/awaitFetchItemEditorPage";

import {
  editorProgrammeFormData,
  EditorProgrammeFormData,
  FrontCover,
} from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import findUserRights from "@/utils/user/findUserRights";
// import { setPdfData } from "@/redux/editorSlice";
import { toast } from "react-toastify";
// import { useDispatch } from "react-redux";
import { findDurationByType } from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import { useRouter } from "next/navigation";
import { handleChangeProgramEditor } from "@/utils/editor/page/handleChangeProgramEditor";
import CreateNewPage from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/CreateNewPage";

export default function Page({
  params,
}: {
  params: { tab: string; id: number };
}) {
  const [formData, setFormData] = useState<
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ProduitFormData
    | FormationFormData
    | EditorProgrammeFormData
    | KitFormData
  >(params.tab == "programme" ? editorProgrammeFormData : ({} as any));
  const [isHistorySidebarOpen, setIsHistorySidebarOpen] =
    useState<boolean>(false);
  const [childrensLoading, setChildrensLoading] = useState<boolean>(false);
  const [historySidebarId, setHistorySidebarId] = useState<number>(1);
  const [durationFormData, setDurationFormData] = useState<DurationFormData>(
    [] as any
  );
  const [imageSrc, setImageSrc] = useState<{ index: string; file: File }[]>([]); // Specific state needed for commercial

  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [fetchTime, setFetchTime] = useState<number>(0);
  const [blockRequest, setBlockRequest] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAddElementModal, setShowAddElementModal] =
    useState<boolean>(false);
  const [selectedElement, setSelectedElement] = useState<number[]>([]);
  const [handleChangeModalSave, setHandleChangeModalSave] =
    useState<boolean>(false);

  let { id, tab } = params;
  const session = useSession();
  const user: User = session?.data?.user as User;

  useEffect(() => {
    if (tab == "produit" && (formData as ProduitFormData).status === "publie") {
      setIsEditable(false);
    } else {
      setIsEditable(
        findUserRights(
          user,
          tab,
          tab == "programme" ? ((formData as any).owner as any).id : undefined
        )
      );
    }
  }, [formData]);

  const handleOpenPdf = () => {
    awaitOpenPdf();
  };

  const router = useRouter();

  const awaitOpenPdf = async () => {
    let dataToSend = formData;
    if (dataToSend === undefined) {
      toast.error("Une erreur est survenue");
      return null;
    }

    let url = "/dashboard/pdf/viewer?type=";
    if (tab === "produit") {
      url =
        url +
        tab +
        "&formation_id=" +
        id +
        "&element_type=" +
        findTypeOf(tab, true, true);
    } else if (tab === "programme") {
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
      url =
        url +
        tab +
        "&formation_id=" +
        id +
        "&element_type=" +
        findTypeOf(tab, true, true);
    } else if (tab == "fiche-commerciale") {
      url =
        url +
        tab +
        "&formation_id=" +
        id +
        "&element_type=" +
        findTypeOf(tab, true, true);
    } else if (tab == "fiche-contratuelle") {
      url =
        url +
        tab +
        "&formation_id=" +
        id +
        "&element_type=" +
        findTypeOf(tab, true, true);
    } else if (tab == "formation") {
      url = url + tab + "&formation_id=" + id + "&element_type=" + "formations";
    }
    // dispatch(setPdfData(JSON.stringify(dataToSend as any)));
    router.push(url);
  };
  useEffect(() => {
    if (fetchTime == 0) {
      awaitFetchItem(id, tab);
      setFetchTime((prev) => prev + 1);
    }
  }, []);

  const awaitFetchItem = async (id: number, tab: string) => {
    await awaitFetchItemEditorPage(
      id,
      tab,
      setFormData,
      setSelectedElement,
      setLoading,
      setDurationFormData,
      user
    );
  };

  const handleAddChildren = async (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => {
    handleAddChildrenEditorPage(
      selectedElement,
      type,
      mode,
      tab,
      formData,
      setSelectedElement,
      setChildrensLoading,
      setFormData,
      user,
      idToDelete as any
    );
  };

  const setIsOpenHistory = async (id: number) => {
    setIsHistorySidebarOpen(true);
    setHistorySidebarId(id);
  };
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => {
    setHandleChangeModalSave(true);
    if (tab !== "programme") {
      if (event.target.name == "title" && tab !== "produit") {
        id = undefined;
      }

      if (tab == "fiche-commerciale") {
        if (id !== undefined) {
          const pagesCopy = (formData as KitFormData).pages;
          const selectedPage = pagesCopy[id];
          const updatedPage = {
            ...selectedPage,
            [event.target.name]: event.target.value,
          };
          pagesCopy[id] = updatedPage;
          setFormData((prev: any) => {
            return {
              ...prev,
              pages: pagesCopy,
            };
          });
        } else {
          setFormData({
            ...formData,
            [event.target.name]: event.target.value,
          });
        }
      } else if (tab == "fiche-contractuelle") {
        if (id !== undefined) {
          const pagesCopy = (formData as KitFormData).pages;
          const selectedPage = pagesCopy[id];
          const updatedPage = {
            ...selectedPage,
            [event.target.name]: event.target.value,
          };
          pagesCopy[id] = updatedPage;
          setFormData((prev: any) => {
            return {
              ...prev,
              pages: pagesCopy,
            };
          });
        } else {
          setFormData({
            ...formData,
            [event.target.name]: event.target.value,
          });
        }
      } else {
        handleChangeEditorPage(event, tab, formData, setFormData, id);
      }
    } else {
      if (id !== undefined) {
        if (typeof id === "string") {
          handleChangeProgramEditor(
            id as any,
            formData as EditorProgrammeFormData,
            setFormData as Dispatch<SetStateAction<EditorProgrammeFormData>>,
            event.target.name,
            event.target.value
          );
        } else if (typeof id === "number") {
          let prevFormData: EditorProgrammeFormData =
            formData as EditorProgrammeFormData;
          prevFormData.sections.forEach((section) => {
            section.chapters.map((chapter) => {
              if (chapter.type == "Product description") {
                if (chapter.product_id == id) {
                  (chapter.json as any)[event.target.name] = event.target.value;
                }
              }
            });
          });
        }
      }
      let prevFormData: EditorProgrammeFormData =
        formData as EditorProgrammeFormData;
      let index = prevFormData.sections[0].chapters.findIndex(
        (chapter: any) => chapter.title == "Couverture"
      );
      if (index !== -1) {
        let frontCoverChapter: FrontCover["json"] = (
          prevFormData.sections[0].chapters[index] as any
        ).json;
        (frontCoverChapter as any)[event.target.name] = event.target.value;
        (prevFormData.sections[0].chapters[index] as FrontCover).json =
          frontCoverChapter;
      }
      setFormData({ ...prevFormData });
    }
  };

  const handleOrderChange = (
    id: number,
    up: boolean,
    isCommercialChapter?: boolean
  ) => {
    const numberToAdd = up ? 1 : -1;
    if (tab !== "programme") {
      let prevFormData: any = formData;
      if (tab == "produit") {
        tab =
          findTypeOf(
            (formData as ProduitFormData).type as string,
            false,
            false
          ) || "";
        prevFormData = (prevFormData as ProduitFormData).link_object;
      }
      let knowChildren =
        tab === "competence"
          ? "modules"
          : tab === "bloc"
          ? "competences"
          : tab === "certification"
          ? "blocs"
          : tab == "fiche-commerciale"
          ? "pages"
          : tab == "fiche-contractuelle"
          ? "pages"
          : "modules";
      // On sait que l'action s'applique forcément à l'enfant direct
      const childrens = (prevFormData as any)[knowChildren];
      let index = childrens.findIndex((child: any) => child.id == id);
      if (knowChildren == "pages") {
        index = id;
      }
      const newPosition = index + numberToAdd;

      const [children] = childrens.splice(index, 1);
      childrens.splice(newPosition, 0, children);
      childrens.forEach((children: any, index: number) => {
        children.order = index;
      });
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        [knowChildren]: childrens,
      }));
    } else {
      const splitId = (id as any).split("_");
      const sectionIndex = parseInt(splitId[1]);
      const index = parseInt(splitId[3]);
      let newFormData: EditorProgrammeFormData = {
        ...formData,
      } as EditorProgrammeFormData;
      const updatedSections = [...newFormData.sections];
      const chapters = [...updatedSections[sectionIndex].chapters];

      let newDurationFormData: DurationFormData = { ...durationFormData };
      let durationChapters: DurationFormData["sections"][0]["chapters"] = [];
      if (sectionIndex !== 0 && !isCommercialChapter) {
        durationChapters = [
          ...durationFormData.sections[sectionIndex - 1].chapters,
        ];
      }
      // Count previous commercial chapter
      let countCommercialChapters = 0;

      // Check if an element move over a Product Description element
      let productElementBefore = false;

      // Setup new index position
      const newPosition = index + numberToAdd;

      // Calcul specific things for product description
      if (chapters[index].type == "Product description") {
        // Count comemrcial chapters before
        countCommercialChapters = chapters.filter(
          (chapter, elementIndex) =>
            chapter.type !== "Product description" && elementIndex < index
        ).length;
        // Check if we change on an other product description
        productElementBefore =
          chapters[newPosition].type == "Product description";
      }

      if (newPosition >= 0 && newPosition < chapters.length) {
        const [chapter] = chapters.splice(index, 1); // Remove chapter from current
        chapter.section_order = newPosition; // get his new pos
        chapters.splice(newPosition, 0, chapter); // Insert it at new

        if (
          sectionIndex !== 0 &&
          !isCommercialChapter &&
          productElementBefore
        ) {
          const [durationChapter] = durationChapters.splice(
            index - countCommercialChapters,
            1
          ); // Same for duration chapters

          durationChapters.splice(
            newPosition - countCommercialChapters,
            0,
            durationChapter
          );
        }
        // Reaffect section_order
        chapters.forEach((chap, idx) => (chap.section_order = idx));
      }
      // Replace the modified section with a new reference
      updatedSections[sectionIndex] = {
        ...updatedSections[sectionIndex],
        chapters: [...chapters], // New reference
      };
      if (sectionIndex !== 0 && !isCommercialChapter) {
        newDurationFormData.sections[sectionIndex - 1].chapters =
          durationChapters;
        newFormData.sections[sectionIndex].chapters = chapters;

        setDurationFormData({ ...newDurationFormData });
      }
      setFormData({ ...newFormData, sections: updatedSections });
    }
  };
  return (
    <>
      <HeaderDashboard
        item={
          formData as
            | ModuleFormData
            | CompetenceFormData
            | BlocFormData
            | CertificationFormData
            | ProduitFormData
        }
        durationFormData={durationFormData}
        params={params}
        setIsOpenHistory={setIsOpenHistory}
        loading={loading}
        type={tab}
        isEditable={isEditable}
        handleOpenPdf={handleOpenPdf}
        blockRequest={blockRequest}
        setBlockRequest={setBlockRequest}
        handleChangeModalSave={handleChangeModalSave}
        handleChange={handleChange}
        imageSrc={imageSrc}
      />
      <HistorySidebar
        setIsOpenHistory={setIsHistorySidebarOpen}
        isOpenHistory={isHistorySidebarOpen}
        id={historySidebarId}
        tab={tab}
        //
      />
      <FormationEditorBody
        type={tab}
        tab={params.tab}
        formData={
          formData as
            | ModuleFormData
            | CompetenceFormData
            | BlocFormData
            | CertificationFormData
            | ProduitFormData
        }
        handleChange={handleChange}
        loading={loading}
        setIsOpenAddElementModal={setShowAddElementModal}
        childrensLoading={childrensLoading}
        handleAddChildren={handleAddChildren}
        setShowAddElementModal={setShowAddElementModal}
        handleOrderChange={handleOrderChange}
        durationFormData={durationFormData}
        setDurationFormData={setDurationFormData}
        isEditable={isEditable}
        setBlockRequest={setBlockRequest}
        imageSrc={imageSrc}
        setImageSrc={setImageSrc}
      />
      {showAddElementModal && isEditable ? (
        tab !== "fiche-commerciale" || "fiche-contractuelle" ? (
          <AddElementModal
            type={
              tab === "competence"
                ? "module"
                : tab === "bloc"
                ? "competence"
                : tab === "certification"
                ? "bloc"
                : tab == "fiche-commerciale"
                ? "fiche-commerciale"
                : tab == "fiche-contractuelle"
                ? "fiche-contractuelle"
                : "module"
            }
            isOpen={showAddElementModal}
            setIsOpen={setShowAddElementModal}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
            handleAddChildren={handleAddChildren}
          />
        ) : (
          <CreateNewPage
            isOpen={showAddElementModal}
            setIsOpen={setShowAddElementModal}
            handleChange={handleChange}
            formData={formData as KitFormData}
          />
        )
      ) : null}
    </>
  );
}
