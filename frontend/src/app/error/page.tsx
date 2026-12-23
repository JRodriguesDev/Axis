'use client';

import { Suspense } from 'react';
import { ErrorContent } from './_components/error-content';

const Page = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-zinc-950 px-4">
      <Suspense fallback={null}>
        <ErrorContent />
      </Suspense>
    </div>
  );
};

export default Page;
