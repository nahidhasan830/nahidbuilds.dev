"use client";

import { Mail } from "lucide-react";
import { useContactDialog } from "@/components/contact-dialog-context";
import { Button, type ButtonProps } from "@/components/ui/button";

type ContactButtonProps = Pick<ButtonProps, "variant" | "className"> & {
  label?: string;
};

export function ContactButton({
  variant,
  className,
  label = "Send a message",
}: ContactButtonProps) {
  const { openContactDialog } = useContactDialog();

  return (
    <Button
      size="lg"
      variant={variant}
      className={className}
      onClick={openContactDialog}
    >
      <Mail data-icon="inline-start" />
      {label}
    </Button>
  );
}
