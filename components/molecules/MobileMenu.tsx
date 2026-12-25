'use client';

import { Navigation } from '@/components/molecules/Navigation';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

export const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger className="flex items-center gap-3 py-3 pl-3 [@media(max-width:15em)]:gap-1 [@media(max-width:15em)]:pl-1 [@media(min-width:48em)]:hidden">
        Menu
        <span className="h-2 w-6 border-y border-current [@media(max-width:15em)]:w-4" />
      </SheetTrigger>
      <SheetContent
        side="top"
        aria-describedby={undefined}
        className="max-h-screen overflow-auto border-line pt-12"
      >
        <SheetTitle className="sr-only">メニュー</SheetTitle>
        <Navigation onNavigate={() => setIsOpen(false)} />
      </SheetContent>
    </Sheet>
  );
};
