// 1. Create two arrays: `movies` and `ratings`
let movies = ["Inception", "The Matrix", "Parasite", "Avengers"];
let ratings = [9.0, 8.7, 9.5, 8.4];

// 2. Function to add a new movie + rating
function addMovie(movie, rating) {
  movies.push(movie);
  ratings.push(rating);
}

// 3. Function to compute average rating
function getAverageRating() {
  if (ratings.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 0; i < ratings.length; i++) {
    sum += ratings[i];
  }
  return sum / ratings.length;
}

// 4. Function to find the top movie (highest rating)
function getTopMovie() {
  if (movies.length === 0) {
    return null;
  }
  let bestIndex = 0;
  for (let i = 1; i < ratings.length; i++) {
    if (ratings[i] > ratings[bestIndex]) {
      bestIndex = i;
    }
  }
  return {
    movie: movies[bestIndex],
    rating: ratings[bestIndex]
  };
}

// 5. Print a summary of all movies with their ratings
function printSummary() {
  console.log("Movie Ratings Summary:");
  for (let i = 0; i < movies.length; i++) {
    console.log((i + 1) + ". " + movies[i] + " — " + ratings[i]);
  }
}

// === Challenge: Sort the movies by rating (highest → lowest) and display the sorted list ===
function printSortedByRating() {
  // Pair movies with ratings in objects
  let paired = [];
  for (let i = 0; i < movies.length; i++) {
    paired.push({
      movie: movies[i],
      rating: ratings[i]
    });
  }
  
  // Sort descending by rating
  paired.sort(function(a, b) {
    return b.rating - a.rating;
  });
  
  // Print sorted list
  console.log("Movies sorted by rating (highest → lowest):");
  for (let i = 0; i < paired.length; i++) {
    console.log((i + 1) + ". " + paired[i].movie + " — " + paired[i].rating);
  }
}

// --- Example usage ---
addMovie("Interstellar", 9.2);

printSummary();

let avg = getAverageRating();
console.log("Average rating:", avg.toFixed(2));

let topMovieInfo = getTopMovie();
if (topMovieInfo !== null) {
  console.log("Top movie:", topMovieInfo.movie, "with rating", topMovieInfo.rating);
}

printSortedByRating();
