"use client";

import { Button } from "@/components/ui/button";
import { type ComponentProps } from "react";
import { useFormStatus } from "react-dom";

type Props = ComponentProps<typeof Button> & {
  pendingText?: string;
};

export function SubmitButton({
  children,
  pendingText = "Submitting...",
  ...props
}: Props) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="btn w-full mt-4 rounded-md py-4 hover:cursor-pointer" aria-disabled={pending} {...props}>
      {pending ? pendingText : children}
    </Button>
  );
}
