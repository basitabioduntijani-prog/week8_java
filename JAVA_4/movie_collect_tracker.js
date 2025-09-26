class Movie {
  constructor(title, director, releaseYear, rating, isWatched = false) {
    this.title = title;
    this.director = director;
    this.releaseYear = releaseYear;
    this.rating = rating;
    this.isWatched = isWatched;
  }
  
  getSummary() {
    return `${this.title} (${this.releaseYear}), directed by ${this.director}, rated ${this.rating}/10`;
  }
}

// Create an array of movie instances
const movies = [
  new Movie("Inception", "Christopher Nolan", 2010, 9, true),
  new Movie("The Dark Knight", "Christopher Nolan", 2008, 9, false),
  new Movie("Interstellar", "Christopher Nolan", 2014, 8, false),
  new Movie("Some Mediocre Movie", "Someone", 2020, 6, false)
];

// Function to display only movies with rating ≥ 8
function showTopRated(moviesArray) {
  moviesArray
    .filter(movie => movie.rating >= 8)
    .forEach(movie => {
      const watchedMark = movie.isWatched ? " ✅" : "";
      console.log(movie.getSummary() + watchedMark);
    });
}

// Example usage:
showTopRated(movies);
