import React, { useEffect, useRef, useState } from "react";
import { allTabs } from "./data/tabList";

export const SlidingTabBar = () => {
  const tabsRef = useRef([]);
  const [activeTabIndex, setActiveTabIndex] = useState(0); // default active tab
  const [tabUnderlineWidth, setTabUnderlineWidth] = useState(0);
  const [tabUnderlineLeft, setTabUnderlineLeft] = useState(0);

  useEffect(() => {
    const setTabPosition = () => {
      const currentTab = tabsRef.current[activeTabIndex];
      if (currentTab) {
        setTabUnderlineLeft(currentTab.offsetLeft);
        setTabUnderlineWidth(currentTab.clientWidth);
      }  
    };

    setTabPosition();

    // Update on window resize
    window.addEventListener("resize", setTabPosition);
    return () => window.removeEventListener("resize", setTabPosition);
  }, [activeTabIndex]);

  return (
    <div className="relative mx-auto flex flex-row h-12 rounded-3xl border border-black/40 bg-neutral-800 px-2 backdrop-blur-sm">
      {/* Sliding underline */}
      <span
        className="absolute bottom-0 top-0 -z-10 bg-gray-200/30 flex overflow-hidden rounded-3xl transition-all duration-300"
        style={{
          left: `${tabUnderlineLeft}px`,
          width: `${tabUnderlineWidth}px`,
        }}
      >
        {/* <span className="h-full w-full rounded-3xl bg-gray-200/30" /> */}
      </span>

      {/* Tabs */}
      {allTabs.map((tab, index) => {
        const isActive = activeTabIndex === index;
        return (
          <button
            key={tab.id}
            ref={(el) => (tabsRef.current[index] = el)}
            className={`${
              isActive ? "" : "hover:text-neutral-300"
            } my-auto cursor-pointer select-none rounded-full px-4 text-center font-light text-white`}
            onClick={() => setActiveTabIndex(index)}
          >
            {tab.name}
          </button>
        );
      })}
    </div>
  );
};
