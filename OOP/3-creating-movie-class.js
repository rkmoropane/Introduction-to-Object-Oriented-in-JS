// we have a netflix movies library
// create a Movie class that has the following 
// attributes: id, title, starring, genres 
// functions: addGenre(genre), addStars(...stars)
// create a movie object harryPotter 

class Movie {
    constructor(id, title, starring = [], genres = []) {
        this.id = id,
        this.title = title,
        this.starring = starring,
        this.genres = genres
    }

    addGenre(...genre) {
        this.genres = [...this.genres, ...genre];
        console.log(this.genres);
    }
    addStars(...stars) {
        this.starring = [...this.starring, ...stars];
        console.log(this.starring);
    }
}

const harryPotter = new Movie(1, "Harry Potter", ["Harry Potter"], ["Adventure"]);
harryPotter.addGenre("Drama", "Action", "Mystery");
harryPotter.addStars("Daniel Radcliffe", "Emma Watson");
console.log(harryPotter);