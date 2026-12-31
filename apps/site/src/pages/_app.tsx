import { PaintCollectionProvider } from "hooks/usePaintCollection";
import { type AppType } from "next/app";

import { trpc } from "../utils/trpc";

import "../styles/globals.css";

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <PaintCollectionProvider>
      <Component {...pageProps} />
    </PaintCollectionProvider>
  );
};

export default trpc.withTRPC(MyApp);
