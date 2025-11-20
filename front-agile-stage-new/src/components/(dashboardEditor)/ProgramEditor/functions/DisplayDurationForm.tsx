import { DurationChapter } from "@/components/(dashboard)/Modal/formsModal";
import { getTypeIcon } from "@/utils/iconsFunctions";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { ChangeEventHandler } from "react";

const DisplayField = ({
  module,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  module: DurationChapter<"module">;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  if (!module.is_visible) {
    return null;
  }
  return (
    <div className="flex flex-row gap-4  flex-nowrap max-w-auto">
      <div className="flex gap-2 items-center">
        {getTypeIcon(findTypeOf(module.type, false, false))}
        <p
          className="text-nowrap truncate max-w-[200px] lg:max-w-[475px] xl:max-w-[675px] 2xl:max-w-[875px] 3xl:max-w-[1075px]"
          key={index}
        >
          {module.name}
        </p>
      </div>
      <p className="overflow-hidden text-gray-300">
        ................................................................................................................................................................................................................................................................................................................................................
      </p>
      <div className="flex">
        {module.custom_offer ? (
          <input
            className="text-nowrap text-right font-semibold w-16  bg-uimm-grey-3 border rounded-md focus:outline-none px-2 mr-2"
            onChange={(e) =>
              handleChangeDurationForm({
                target: {
                  name: index + "_" + module.name,
                  value: e.target.value,
                },
              } as any)
            }
            value={module.value}
            type="text"
          ></input>
        ) : (
          <p className="text-nowrap text-right">{module.value + " "} heures</p>
        )}
      </div>
    </div>
  );
};

const DisplayStageField = ({
  stage,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  stage: DurationChapter<"stage">;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  if (!stage.is_visible) {
    return null;
  }
  return (
    <div className="flex flex-row gap-4  flex-nowrap max-w-auto">
      <div className="flex gap-2 items-center">
        {getTypeIcon(findTypeOf(stage.type, false, false))}
        <p
          className="text-nowrap truncate max-w-[200px] lg:max-w-[475px] xl:max-w-[675px] 2xl:max-w-[875px] 3xl:max-w-[1075px]"
          key={index}
        >
          {stage.name}
        </p>
      </div>
      <p className="overflow-hidden text-gray-300">
        ................................................................................................................................................................................................................................................................................................................................................
      </p>
      <div className="flex gap-0.5">
        {/* Custom duration adjustement for stage, cancelled, need a rework based on how the duration is handle now */}
        {false ? (
          <input
            className="text-nowrap text-right font-semibold w-16  bg-uimm-grey-3 border rounded-md focus:outline-none px-2 mr-2"
            onChange={(e) =>
              handleChangeDurationForm({
                target: {
                  name: index + "_" + stage.name,
                  value: e.target.value,
                },
              } as any)
            }
            value={stage.value}
            type="text"
          ></input>
        ) : (
          <p>{stage.value}</p>
        )}
        <p>heures</p>
      </div>
    </div>
  );
};

const DisplaySkillField = ({
  skill,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  skill: DurationChapter<"skill">;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  if (!skill.is_visible) {
    return null;
  }
  return (
    <div
      className={`flex flex-col !text-uimm-blue-3 p-2 border rounded-[4px] border-uimm-blue-3 `}
    >
      <div className="flex flex-row gap-4">
        <div className="flex gap-2 items-center">
          {getTypeIcon(findTypeOf(skill.type, false, false))}
          <p
            className="text-nowrap truncate max-w-[200px] lg:max-w-[475px] xl:max-w-[675px] 2xl:max-w-[875px] 3xl:max-w-[1075px]"
            key={index}
          >
            {skill.name}
          </p>
        </div>
        <p className="overflow-hidden text-gray-300">
          ................................................................................................................................................................................................................................................................................................................................................
        </p>
        <p className="text-nowrap font-semibold">{skill.value} heures</p>
      </div>
      <div className="flex flex-col mt-1 ml-2 gap-2">
        {(skill.modules as any).map(
          (module: DurationChapter<"module">, moduleIndex: number) => (
            <DisplayField
              module={module}
              index={index + "_module_" + moduleIndex}
              key={index + "_skill_" + moduleIndex}
              handleChangeDurationForm={handleChangeDurationForm}
              isEditable={isEditable}
            />
          )
        )}
      </div>
    </div>
  );
};

const DisplayBlockField = ({
  block,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  block: DurationChapter<"block">;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  if (!block.is_visible) {
    return null;
  }
  return (
    <div
      className={`flex flex-col !text-uimm-blue-3 p-2 border rounded-[4px] border-uimm-blue-3 ${
        block.is_visible ? "" : "opacity-80"
      }`}
    >
      <div className="flex flex-row gap-4 ">
        <div className="flex gap-2 items-center">
          {getTypeIcon(findTypeOf(block.type, false, false))}
          <p
            className="text-nowrap truncate max-w-[200px] lg:max-w-[475px] xl:max-w-[675px] 2xl:max-w-[875px] 3xl:max-w-[1075px]"
            key={index}
          >
            {block.name}
          </p>
        </div>
        <p className="overflow-hidden text-gray-300">
          ................................................................................................................................................................................................................................................................................................................................................
        </p>
        <p className="text-nowrap font-semibold">{block.value} heures</p>
      </div>
      <div className="flex flex-col mt-2 ml-2 gap-2">
        {(block.skills as any).map(
          (skill: DurationChapter<"skill">, skillIndex: number) => (
            <DisplaySkillField
              skill={skill}
              index={index + "_skill_" + skillIndex}
              key={index + "_block_" + skillIndex}
              handleChangeDurationForm={handleChangeDurationForm}
              isEditable={isEditable}
            />
          )
        )}
      </div>
    </div>
  );
};

const DisplayCertificationField = ({
  certification,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  certification: DurationChapter<"certification">;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  if (!certification.is_visible) {
    return null;
  }
  return (
    <div
      className={`flex flex-col !text-uimm-blue-3 p-2 border rounded-[4px] border-uimm-blue-3 `}
    >
      <div className="flex flex-row gap-4 ">
        <div className="flex gap-2 items-center">
          {getTypeIcon(findTypeOf(certification.type, false, false))}
          <p
            className="text-nowrap truncate max-w-[200px] lg:max-w-[500px] xl:max-w-[700px] 2xl:max-w-[900px] 3xl:max-w-[1100px]"
            key={index}
          >
            {certification.name}
          </p>
        </div>
        <p className="overflow-hidden text-gray-300">
          ................................................................................................................................................................................................................................................................................................................................................
        </p>
        <p className="text-nowrap font-semibold">
          {certification.value} heures
        </p>
      </div>
      <p className="mt-2 mb-2">Blocs et compétences du référentiel</p>
      <div className="flex flex-col mt-1 ml-2 gap-2">
        {(certification.blocks as any).map(
          (block: DurationChapter<"block">, blockIndex: number) => (
            <DisplayBlockField
              block={block}
              index={index + "_certification_" + 0 + "_block_" + blockIndex}
              key={index + "_certification_" + 0 + "_block_" + blockIndex}
              handleChangeDurationForm={handleChangeDurationForm}
              isEditable={isEditable}
            />
          )
        )}
      </div>
    </div>
  );
};

const DisplayDurationForm = ({
  type,
  chapter,
  index,
  handleChangeDurationForm,
  isEditable,
}: {
  type: string;
  chapter: DurationChapter<any>;
  index: string;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  isEditable: boolean;
}) => {
  switch (type) {
    case "module":
      return (
        <DisplayField
          module={chapter as DurationChapter<"module">}
          index={index + "_module_0"}
          key={index}
          handleChangeDurationForm={handleChangeDurationForm}
          isEditable={isEditable}
        />
      );
    case "skill":
      return (
        <DisplaySkillField
          skill={chapter as DurationChapter<"skill">}
          index={index + "_skill_0"}
          key={index}
          handleChangeDurationForm={handleChangeDurationForm}
          isEditable={isEditable}
        />
      );
    case "block":
      return (
        <DisplayBlockField
          block={chapter as DurationChapter<"block">}
          index={index + "_block_0"}
          key={index}
          handleChangeDurationForm={handleChangeDurationForm}
          isEditable={isEditable}
        />
      );
    case "certification":
      return (
        <DisplayCertificationField
          certification={chapter as DurationChapter<"certification">}
          index={index}
          key={index}
          handleChangeDurationForm={handleChangeDurationForm}
          isEditable={isEditable}
        />
      );
    case "stage":
      return (
        <DisplayStageField
          stage={chapter as DurationChapter<"stage">}
          index={index + "_stage"}
          key={index}
          handleChangeDurationForm={handleChangeDurationForm}
          isEditable={isEditable}
        />
      );
  }
};

export default DisplayDurationForm;
