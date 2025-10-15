const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');

// Caminhos atualizados
const paths = {
  scss: 'source/scss/**/*.scss',
  js: 'source/js/**/*.js',
  images: 'source/images/**/*'
};

// Compilar SASS
function compilaSass() {
  return gulp.src(paths.scss)
    .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/css'));
}

// Comprimir imagens
function comprimeImagens() {
  return gulp.src(paths.images)
    .pipe(imagemin())
    .pipe(gulp.dest('dist/images'));
}

// Comprimir JavaScript
function comprimeJS() {
  return gulp.src(paths.js)
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/js'));
}

// Exportar tarefas
exports.sass = compilaSass;
exports.images = comprimeImagens;
exports.js = comprimeJS;

// Tarefa padrão
exports.default = gulp.parallel(compilaSass, comprimeImagens, comprimeJS);
