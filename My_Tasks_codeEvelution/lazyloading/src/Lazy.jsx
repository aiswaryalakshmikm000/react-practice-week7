import { lazy, Suspense, useState } from "react";

const LazyAbout = lazy(() => import("./About"));

const Lazy = () => {
  // const [showAbout, setShowAbout] = useState(false);

  return (
    <>
      {/* <button onClick={() => setShowAbout(true)}> About </button> */}

      {/* {showAbout && ( */}
        <Suspense fallback={<p> LOADING...</p>}>
          <LazyAbout />
        </Suspense>
      {/* )} */}
    </>
  );
};

export default Lazy;
