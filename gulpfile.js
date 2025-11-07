const gulp = require('gulp');
const browserSync = require('browser-sync').create();
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const uglify = require('gulp-uglify');

// Static Server + watching scss/html files
function serve() {
    browserSync.init({
        server: "./src",
        port: 3000,
        ui: {
            port: 3001
        },
        open: false // Don't open browser automatically
    });

    gulp.watch("src/scss/*.scss", sassCompile);
    gulp.watch("src/js/*.js", jsCompile);
    gulp.watch("src/*.html").on('change', browserSync.reload);
}

// Compile Sass
function sassCompile() {
    return gulp.src("src/scss/*.scss")
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer({
            cascade: false
        }))
        .pipe(cleanCSS())
        .pipe(gulp.dest("src/css"))
        .pipe(browserSync.stream());
}

// Compile JavaScript
function jsCompile() {
    return gulp.src("src/js/*.js")
        .pipe(uglify())
        .pipe(gulp.dest("src/js/min"))
        .pipe(browserSync.stream());
}

// Default task
exports.default = gulp.series(
    gulp.parallel(sassCompile, jsCompile),
    serve
);

// Development task
exports.dev = serve;

// Build task without serving
exports.build = gulp.parallel(sassCompile, jsCompile);