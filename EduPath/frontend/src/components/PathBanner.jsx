import React from "react";
import { Link } from "react-router-dom";
import { api } from "../services/store";
import { I } from "./ui";
import { media } from "../utils/runtime";

export function PathBanner({ course, progress, featured = false }) {
  if (!course) return null;
  const index = Math.min(
    api.read("last-lesson-" + course.id, progress || 0),
    course.lessons.length - 1,
  );
  return (
    <section
      className="path-banner"
      style={{ "--summit": 'url("' + media("learning-path.jpg") + '")' }}
    >
      <div className="path-terrain" aria-hidden="true">
        <div className="trail">
          <i />
          <i />
          <i />
          <span>✦</span>
        </div>
      </div>
      <div className="path-content">
        <div className="path-caption">
          <I n={featured ? "Compass" : "Route"} size={14} />
          {featured ? "FEATURED COURSE" : "YOUR LEARNING PATH"}
        </div>
        <h2>{course.title}</h2>
        <p>
          {featured
            ? course.description || "A hands-on course with " + course.author
            : "Up next · " + course.lessons[index]}
        </p>
        <div className="path-actions">
          <Link
            className="path-cta"
            to={(featured ? "/courses/" : "/classroom/") + course.id}
          >
            {featured ? "View course" : "Resume learning"}{" "}
            <I n="ArrowRight" size={15} />
          </Link>
          <span>
            {featured
              ? course.hours + " hours · " + course.level
              : progress + " of " + course.lessons.length + " lessons complete"}
          </span>
        </div>
      </div>
    </section>
  );
}
