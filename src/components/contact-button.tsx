"use client";

import { Mail } from "lucide-react";
import { useContactDialog } from "@/components/contact-dialog-context";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ContactButtonProps = Pick<ButtonProps, "variant" | "className">;

export function ContactButton({ variant, className }: ContactButtonProps) {
  const { openContactDialog } = useContactDialog();

  return (
    <Button
      size="lg"
      variant={variant}
      className={cn("h-11 px-5 text-base", className)}
      onClick={openContactDialog}
    >
      <Mail data-icon="inline-start" />
      Send a message
    </Button>
  );
}
