const gulp = require('gulp') ;
const sass = require('gulp-sass') (require('sass'));
const imagemin = require('gulp-imagemin');

function ComprimiImages(){
    return gulp.src('./src/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/images'))
}

function CompilaSass() {
    return gulp.src('./src/main.scss')
    .pipe(sass({
        outputStyle : 'compressed'
    }))
    .pipe(gulp.dest('./build/styles/'))
}


 exports.sass = CompilaSass;
 exports.imagemin = ComprimiImages;