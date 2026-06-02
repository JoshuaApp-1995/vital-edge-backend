import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts';
import config from '@/payload.config';
import React from 'react';
import { importMap } from './importMap';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const serverFunction = async (args: any) => {
    'use server';
    return handleServerFunctions({
      ...args,
      config,
      importMap,
    });
  };

  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
};

export default Layout;
