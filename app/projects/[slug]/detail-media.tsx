"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ProjectPreview, publicAsset } from "../../portfolio";
import type { Project } from "../../projects";

export function DetailMedia({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastOpenedRef = useRef<number | null>(null);
  const screenshots = project.screenshots;

  useEffect(() => {
    if (activeIndex === null) {
      if (lastOpenedRef.current !== null) {
        triggerRefs.current[lastOpenedRef.current]?.focus();
        lastOpenedRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (screenshots.length > 1 && event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? null : (current - 1 + screenshots.length) % screenshots.length,
        );
      } else if (screenshots.length > 1 && event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % screenshots.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  const openScreenshot = (index: number) => {
    lastOpenedRef.current = index;
    setActiveIndex(index);
  };

  const activeScreenshot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="detail-media">
        {[0, 1].map((index) => {
          const screenshot = screenshots[index];
          const isSecondary = index === 1;

          if (!screenshot) {
            return <ProjectPreview key={index} project={project} secondary={isSecondary} />;
          }

          return (
            <button
              key={screenshot.src}
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              type="button"
              className={`project-preview preview-trigger${isSecondary ? " is-natural" : ""}`}
              data-project={project.slug}
              onClick={() => openScreenshot(index)}
              aria-label={`Open ${screenshot.alt} in full screen`}
            >
              {isSecondary ? (
                <img
                  className="natural-preview-img"
                  src={publicAsset(screenshot.src)}
                  alt={screenshot.alt}
                />
              ) : (
                <Image src={publicAsset(screenshot.src)} alt={screenshot.alt} fill />
              )}
            </button>
          );
        })}
      </div>

      {activeScreenshot && activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeScreenshot.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveIndex(null);
            }
          }}
        >
          <div className="lightbox-bar">
            <span className="lightbox-caption">
              {screenshots.length > 1 ? `[${activeIndex + 1}/${screenshots.length}] ` : ""}
              {activeScreenshot.alt}
            </span>
            <button
              type="button"
              className="lightbox-btn"
              onClick={() => setActiveIndex(null)}
              autoFocus
            >
              Close [esc]
            </button>
          </div>
          <div
            className="lightbox-stage"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setActiveIndex(null);
              }
            }}
          >
            <img
              className="lightbox-img"
              src={publicAsset(activeScreenshot.src)}
              alt={activeScreenshot.alt}
            />
          </div>
          {screenshots.length > 1 && (
            <div className="lightbox-nav">
              <button
                type="button"
                className="lightbox-btn"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
              >
                ← Prev
              </button>
              <button
                type="button"
                className="lightbox-btn"
                onClick={() => setActiveIndex((activeIndex + 1) % screenshots.length)}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
