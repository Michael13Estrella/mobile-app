/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-30
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import {
  Control,
  FieldValues,
  Path,
  PathValue,
  UseFormClearErrors,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";
import { AppSelect, SelectOption } from "./AppSelect";
import { useEffect } from "react";
import { FieldGroup } from "./FieldGroup";
import { AppInput } from "./AppInput";

// What the "Others" text box holds when it's hidden
const EMPTY_OTHERS_TEXT = "";

type AppSelectWithOthersProps<T extends FieldValues> = Readonly<{
  control: Control<T>;
  // Used to clear the "Others" text when another option is picked
  setValue: UseFormSetValue<T>;
  clearErrors: UseFormClearErrors<T>;
  // The field holding the picked code
  name: Path<T>;
  // The field holding the "Others" text
  othersName: Path<T>;
  // The code of the "Others" option (e.g. SOURCE_FUND_OTHERS_CODE)
  othersCode: string;
  label: string;
  placeholder?: string;
  othersPlaceholder?: string;
  othersMaxLength?: number;
  options: SelectOption[];
}>;

/**
 * A dropdown with an "Others" option: picking it shows a text box under
 * the dropdown for what it is. Picking another option hides the box and
 * clears its text and error, so a hidden text is never sent.
 *
 * @example <AppSelectWithOthers control={control} setValue={setValue} clearErrors={clearErrors} name="sourceFundCode" othersName="sourceFundOthers" othersCode={SOURCE_FUND_OTHERS_CODE} label={…} options={…} />
 */
export function AppSelectWithOthers<T extends FieldValues>({
  control,
  setValue,
  clearErrors,
  name,
  othersName,
  othersCode,
  label,
  placeholder,
  othersPlaceholder,
  othersMaxLength,
  options,
}: AppSelectWithOthersProps<T>) {
  const code = useWatch({ control, name });
  const isOthers = code === othersCode;

  useEffect(() => {
    if (isOthers) return;
    // The "Others" field is a text field in every form that uses this
    setValue(othersName, EMPTY_OTHERS_TEXT as PathValue<T, Path<T>>);
    clearErrors(othersName);
  }, [isOthers, othersName, setValue, clearErrors]);

  return (
    <FieldGroup>
      <AppSelect
        control={control}
        name={name}
        label={label}
        placeholder={placeholder}
        options={options}
        fitContent
      />

      {isOthers && (
        <AppInput
          control={control}
          name={othersName}
          placeholder={othersPlaceholder}
          maxLength={othersMaxLength}
        />
      )}
    </FieldGroup>
  );
}
