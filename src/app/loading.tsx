import React from "react";

export default function Loading() {
  return (
    <div className="h-dvh flex flex-col items-center justify-center px-4 bg-background-alt fixed inset-0 z-50">
      <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <p className="mt-6 font-serif text-xl font-medium text-primary-active">
        جاري التحميل...
      </p>
    </div>
  );
}
