"use client";

import { useId, useState } from "react";
import { Button, ButtonVariant } from "./Button";
import { Dialog } from "./Dialog";
import { Input } from "./Input";

type CreateDialogProps = {
  IsOpen: boolean;
  OnClose: () => void;
  /** "New character" */
  Title: string;
  /** The one field: "Name" or "Title". */
  Label: string;
  /** The primary button: "Create character". */
  ActionLabel: string;
  /** Gets the trimmed, non-empty value; a rejection's message shows under the field. */
  OnCreate: (Value: string) => Promise<void>;
};

/**
 * Names a new book, chapter, character, place or note. Mounted only while open,
 * so each opening starts with an empty field.
 */
export function CreateDialog(Props: CreateDialogProps) {
  return Props.IsOpen ? <CreateForm {...Props} /> : null;
}

function CreateForm({ OnClose, Title, Label, ActionLabel, OnCreate }: CreateDialogProps) {
  const FormId = useId();
  const [Value, SetValue] = useState("");
  const [Problem, SetProblem] = useState<string>();
  const [IsBusy, SetIsBusy] = useState(false);

  const Submit = () => {
    const Trimmed = Value.trim();
    if (!Trimmed) {
      SetProblem(`${Label} can't be empty`);
      return;
    }
    SetIsBusy(true);
    OnCreate(Trimmed).catch((Failure: unknown) => {
      SetProblem(Failure instanceof Error ? Failure.message : String(Failure));
      SetIsBusy(false);
    });
  };

  return (
    <Dialog
      IsOpen
      OnClose={() => !IsBusy && OnClose()}
      Title={Title}
      Actions={
        <>
          <Button onClick={OnClose} disabled={IsBusy}>
            Cancel
          </Button>
          <Button Variant={ButtonVariant.Primary} type="submit" form={FormId} disabled={IsBusy}>
            {ActionLabel}
          </Button>
        </>
      }
    >
      <form
        id={FormId}
        onSubmit={(Event) => {
          Event.preventDefault();
          Submit();
        }}
      >
        <Input
          Label={Label}
          Error={Problem}
          value={Value}
          autoFocus
          disabled={IsBusy}
          onChange={(Event) => {
            SetValue(Event.target.value);
            SetProblem(undefined);
          }}
        />
      </form>
    </Dialog>
  );
}
