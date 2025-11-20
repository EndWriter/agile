export default function MultiCheck({
  label,
  required,
  name,
  optionsArray,
  handleChange,
  isEditable,
  multiple,
  data,
  color,
  showRequired,
  durationHandler,
}: {
  label: string;
  required: boolean;
  name: string;
  optionsArray: { value: string; name: string }[];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditable: boolean;
  data: string;
  multiple?: boolean;
  color?: string;
  showRequired?: boolean;
  durationHandler?: boolean;
}) {
  let shownData = data;
  if (!isEditable) {
    if (shownData == "true" || shownData == "false") {
      shownData = shownData == "true" ? "Oui" : "Non";
    }
  }

  return (
    <div className="mb-2 relative w-full z-0">
      <div className="flex flex-row justify-between">
        {!durationHandler ? (
          <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
            {label}{" "}
            {(required || showRequired) && isEditable && (
              <span className="text-uimm-red ml-2">*</span>
            )}
          </label>
        ) : null}
      </div>
      <div
        className={` h-1/2  mt-1 items-center ${
          durationHandler
            ? "grid grid-cols-2 space-x-2"
            : "flex flex-row space-x-4"
        }  ${color ? "!text-uimm-${color}" : "text-uimm-gray-1"}`}
      >
        {isEditable ? (
          optionsArray.map((option: any, index) => (
            <div className="flex flex-row space-x-2 items-center" key={index}>
              {multiple ? (
                <input
                  onChange={(e) => handleChange(e)}
                  type="checkbox"
                  name={name}
                  className=""
                  value={option.value}
                  checked={option.value === data}
                />
              ) : (
                <input
                  onChange={(e) => {
                    handleChange({
                      target: {
                        name: e.target.name,
                        value: e.target.value == data ? null : e.target.value,
                      },
                    } as any);
                  }}
                  type="checkbox"
                  name={name}
                  className="rounded-checkbox text-uimm-blue-1"
                  value={option.value}
                  checked={
                    data !== undefined &&
                    data !== null &&
                    typeof data == "string" &&
                    option.value !== undefined &&
                    option.value !== null &&
                    typeof option.value == "string"
                      ? option.value.toLowerCase() === data.toLowerCase()
                      : typeof option.value == "number"
                      ? Number.parseInt(option.value) === Number.parseInt(data)
                      : false
                  }
                />
              )}
              <p className="text-md xl:text-lg">{option.name}</p>
            </div>
          ))
        ) : (
          <p>{shownData}</p>
        )}
      </div>
    </div>
  );
}
