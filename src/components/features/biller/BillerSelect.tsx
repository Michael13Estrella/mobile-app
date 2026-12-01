/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-01
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { Control, FieldValues, Path } from "react-hook-form";
import { EnrolledBiller } from "../../../types";
import { useState } from "react";
import { useFormField } from "../../../hooks/useFormField";
import { Keyboard } from "react-native";
import { FieldShell } from "../../form/FieldShell";
import { SelectTrigger } from "../../form/select/SelectTrigger";
import { getEnrolledBillerNumber } from "../../../utils/biller/enrolledBillers";
import { BillerPickerSheet } from "./BillerPickerSheet";

type BillerSelectProps<T extends FieldValues> = Readonly<{
  control: Control<T>;
  // The field holding the picked biller's guid (a biller is a beneficiary)
  name: Path<T>;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  // every enrolled biller, most recently paid first
  billers: readonly EnrolledBiller[];
  // "Manage" in the drawer: the enrolled billers list
  onManage: () => void;
}>;

/**
 * A dropdown field for picking an enrolled biller: shows the picked one's
 * name and number, and opens the "Select biller" drawer.
 *
 * @example <BillerSelect control={control} name="beneficiaryGuid" label={t("billerFields.biller.label")} billers={billers} onManage={openEnrolledBillers} />
 */
export function BillerSelect<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  required = false,
  disabled = false,
  billers,
  onManage,
}: BillerSelectProps<T>) {
  const [visible, setVisible] = useState(false);

  const { value, onChange, onFocus, onBlur, errorMessage, fieldColors } =
    useFormField({ control, name, disabled });

  const selected = billers.find((biller) => biller.beneficiaryGuid === value);

  // For a dropdown, the drawer being open is its "focused" state
  const openPicker = () => {
    Keyboard.dismiss();
    setVisible(true);
    onFocus();
  };

  // Closing the drawer is this field's "blur": it marks the field as touched
  // and validates it, so a dismissed required dropdown shows its error
  const closePicker = () => {
    setVisible(false);
    onBlur();
  };

  const handleSelect = (biller: EnrolledBiller) => {
    onChange(biller.beneficiaryGuid);
    closePicker();
  };

  const handleManage = () => {
    closePicker();
    onManage();
  };

  return (
    <FieldShell label={label} required={required} errorMessage={errorMessage}>
      <SelectTrigger
        value={selected?.bpSubscriberName ?? ""}
        description={selected && getEnrolledBillerNumber(selected)}
        placeholder={placeholder}
        disabled={disabled}
        fieldColors={fieldColors}
        onPress={openPicker}
      />

      <BillerPickerSheet
        visible={visible}
        billers={billers}
        onSelect={handleSelect}
        onManage={handleManage}
        onClose={closePicker}
      />
    </FieldShell>
  );
}
