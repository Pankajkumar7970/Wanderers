import React, { Suspense, lazy } from "react";
import Header from "./Components/Header";

// Lazy loaded components for performance
const Explore = lazy(() => import("./Components/Explore"));
const Packages = lazy(() => import("./Components/Packages"));
const About = lazy(() => import("./Components/About"));
const Contact = lazy(() => import("./Components/Contact"));
const Footer = lazy(() => import("./Components/Footer"));

const LoadingFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-primary)', color: 'var(--accent-color)', fontSize: '2rem' }}>
    Loading...
  </div>
);

const App = () => {
  return (
    <>
      <Header />
      <Suspense fallback={<LoadingFallback />}>
        <Explore />
        <Packages />
        <About />
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
};

export default App;
