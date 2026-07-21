"use client";

import React, { useState } from "react";
import { BranchModalWizard } from "./BranchModals";

interface BranchModalTriggerProps {
  children: React.ReactElement;
}

export function BranchModalTrigger({ children }: BranchModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    // Preserve any existing onClick handler on the child element
    const childProps = children.props as { onClick?: (e: React.MouseEvent) => void };
    if (childProps.onClick) {
      childProps.onClick(e);
    }
    setIsOpen(true);
  };

  return (
    <>
      {React.cloneElement(
        children as React.ReactElement<React.HTMLAttributes<HTMLElement>>,
        { onClick: handleClick }
      )}
      <BranchModalWizard isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
