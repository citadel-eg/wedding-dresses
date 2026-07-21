"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-background-alt">
      <div className="bg-red-50 p-6 rounded-full shadow-md mb-6 text-red-500">
        <AlertCircle className="size-16" />
      </div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
        حدث خطأ غير متوقع
      </h2>
      <p className="font-sans text-foreground-muted mb-8 max-w-md text-lg">
        نعتذر عن هذا الخطأ. يرجى المحاولة مرة أخرى أو العودة لاحقاً.
      </p>
      <Button
        onClick={() => reset()}
        className="font-sans h-14 px-8 rounded-full text-base font-medium bg-primary hover:bg-primary-active transition-colors"
      >
        حاولي مرة أخرى
      </Button>
    </div>
  );
}
