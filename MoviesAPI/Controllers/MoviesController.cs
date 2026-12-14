using Dapper;
using Microsoft.AspNetCore.Mvc;
using MoviesAPI.DTOs;
using System.Data;

namespace MoviesAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MoviesController : ControllerBase
    {
        private readonly IDbConnection _db;

        // Constructor
        public MoviesController(IDbConnection db)
        {
            _db = db;
        }

        // GET api/movies
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Movie>>> GetAllMovies()
        {
            // Get all movies from the database and return them as a list
            var sql = @"
                SELECT 
                    m.*,
                    COALESCE(
                        (
                            SELECT AVG(CAST(cr.Rating AS FLOAT))
                            FROM CriticReview cr
                            WHERE cr.MovieId = m.MovieId
                              AND cr.IsPublished = 1
                        ), 0
                    ) AS AverageCriticRating,
                    a.*,
                    g.*

                FROM Movie m
                INNER JOIN AudienceRating a
                    ON m.AudienceRatingId = a.AudienceRatingId
                INNER JOIN Genre g
                    ON m.GenreId = g.GenreId";

            var movies = await _db.QueryAsync<Movie, AudienceRating, Genre, Movie>(
                sql,
                (movie, rating, genre) =>
                {
                    movie.AudienceRating = rating;
                    movie.Genre = genre;

                    return movie;
                },
                splitOn: "AudienceRatingId,GenreId"
            );

            return Ok(movies);
        }


        // GET api/movies/{id}
        [HttpGet("{id:int}")]
        public async Task<ActionResult<IEnumerable<Movie>>> GetMovieById(int id)
        {
            var sql = @"
                SELECT
                    m.*,
                    COALESCE(
                        (
                            SELECT AVG(CAST(cr.Rating AS FLOAT))
                            FROM CriticReview cr
                            WHERE cr.MovieId = m.MovieId
                              AND cr.IsPublished = 1
                        ), 0
                    ) AS AverageCriticRating,
                    a.*,
                    g.*,
                    r.*,
                    u.*

                FROM Movie m
                INNER JOIN AudienceRating a
                    ON m.AudienceRatingId = a.AudienceRatingId
                INNER JOIN Genre g
                    ON m.GenreId = g.GenreId
                LEFT OUTER JOIN CriticReview r
                    ON m.MovieId = r.MovieId
                    AND r.IsPublished = 1
                LEFT OUTER JOIN UserSnapshot u
                    ON u.UserId = r.CreatedById

                WHERE m.MovieId = @Id";

            Movie? movie = null;

            // Run the query
            await _db.QueryAsync<Movie, AudienceRating, Genre, CriticReview, User, Movie>(
                sql,
                (m, a, g, r, u) =>
                {
                    if (movie == null)
                    {
                        // Map AudienceRating, Genre, and CriticReviews to Movie
                        movie = m;
                        movie.AudienceRating = a;
                        movie.Genre = g;
                        movie.CriticReviews = new List<CriticReview>();
                    }

                    if (r != null)
                    {
                        // Map User to CriticReview
                        r.User = u;
                        movie.CriticReviews.Add(r);
                    }

                    return movie;
                },
                new { Id = id },
                splitOn: "AudienceRatingId,GenreId,CriticReviewId,UserId"
            );

            // Return Not Found error if movie is null
            if (movie == null)
            {
                return NotFound();
            }

            // Return the movie JSON
            return Ok(movie);
        }

        // GET api/movies/summaries
        [HttpGet("summaries")]
        public async Task<ActionResult<IEnumerable<MovieSummary>>> GetAllMovieSummaries()
        {
            var sql = @"
                SELECT
                    m.MovieId,
                    m.Title,
                    m.Synopsis,
                    m.PosterUrl,
                    g.Title AS Genre,
                    a.Title AS AudienceRating,
                    COALESCE(
                        (
                            SELECT AVG(CAST(cr.Rating AS FLOAT))
                            FROM CriticReview cr
                            WHERE cr.MovieId = m.MovieId
                              AND cr.IsPublished = 1
                        ), 0
                    ) AS AverageCriticRating
                FROM Movie m
                INNER JOIN Genre g
                    ON m.GenreId = g.GenreId
                INNER JOIN AudienceRating a
                    ON m.AudienceRatingId = a.AudienceRatingId";

            var movies = await _db.QueryAsync<MovieSummary>(sql);

            return Ok(movies);
        }
    }
}
