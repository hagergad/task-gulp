import gulp from "gulp";
import htmlmin from "gulp-html-minifier-terser";
import concat from "gulp-concat";
import cleanCSS from "gulp-clean-css";
import terser from "gulp-terser";
import optimizeImages from "gulp-optimize-images";

const { src, dest, series, parallel } = gulp;

// HTML 
export function htmlTask() {
  return src("project/*.html")
    .pipe(htmlmin({ collapseWhitespace: true, removeComments: true }))
    .pipe(dest("dist"));
}

// CSS 
export function cssTask() {
  return src("project/css/**/*.css")
    .pipe(concat("style.min.css"))
    .pipe(cleanCSS())
    .pipe(dest("dist/assets/css"));
}

// JS 
export function jsTask() {
  return src("project/js/**/*.js")
    .pipe(concat("script.min.js"))
    .pipe(terser())
    .pipe(dest("dist/assets/js"));
}

// Images 
export function imagesTask() {
  return src("project/pics/*", { encoding: false })
    .pipe(
      optimizeImages({
        compressOptions: {
          jpeg: { quality: 30 },
        },
      })
    )
    .pipe(dest("dist/assets/images"));
}

export default series(
  parallel(htmlTask, cssTask, jsTask, imagesTask)
);