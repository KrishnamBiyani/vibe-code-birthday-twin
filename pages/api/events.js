// Function to fetch data from Wikipedia's "On This Day" API
async function fetchWikipediaEvents(month, day) {
  try {
    const url = `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/all/${month}/${day}`;
    console.log(`Fetching real historical data from Wikipedia: ${url}`);

    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "BirthdayHistoryTwin/1.0 (https://github.com/user/birthday-history)",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      console.error(
        `Wikipedia API error: ${response.status} ${response.statusText}`
      );
      return null;
    }

    const data = await response.json();
    console.log(`Successfully fetched data from Wikipedia API`);

    return data;
  } catch (error) {
    console.error("Wikipedia API fetch error:", error.message);
    return null;
  }
}

// Function to get #1 songs for a date (mock data for now - real API would be expensive)
function getNumberOneSong(month, day) {
  // This would ideally use Billboard API or similar, but for demo purposes
  const songs = [
    { year: 1985, song: "Like a Virgin", artist: "Madonna" },
    { year: 1990, song: "Ice Ice Baby", artist: "Vanilla Ice" },
    { year: 1995, song: "Waterfalls", artist: "TLC" },
    { year: 2000, song: "I Want It That Way", artist: "Backstreet Boys" },
    { year: 2005, song: "Since U Been Gone", artist: "Kelly Clarkson" },
    { year: 2010, song: "California Gurls", artist: "Katy Perry" },
    { year: 2015, song: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars" },
  ];

  // Return 2-3 random songs for demo
  const seedValue = parseInt(month) * 31 + parseInt(day);
  const selectedSongs = [];
  for (let i = 0; i < 3; i++) {
    const index = (seedValue + i) % songs.length;
    selectedSongs.push(songs[index]);
  }
  return selectedSongs;
}

// Function to get popular movies (mock data for now)
function getPopularMovies(month, day) {
  const movies = [
    {
      year: 2000,
      title: "Gladiator",
      note: "Academy Award Best Picture winner",
    },
    { year: 2010, title: "Inception", note: "Mind-bending sci-fi thriller" },
    {
      year: 2019,
      title: "Avengers: Endgame",
      note: "Highest-grossing film of all time",
    },
    {
      year: 2021,
      title: "Spider-Man: No Way Home",
      note: "Multiverse spectacular",
    },
  ];

  const seedValue = parseInt(month) * 31 + parseInt(day);
  const selectedMovies = [];
  for (let i = 0; i < 2; i++) {
    const index = (seedValue + i * 2) % movies.length;
    selectedMovies.push(movies[index]);
  }
  return selectedMovies;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { date } = req.query;

  if (!date) {
    return res.status(400).json({ error: "Date parameter is required" });
  }

  try {
    const [month, day] = date.split("-");

    if (!month || !day) {
      return res.status(400).json({ error: "Invalid date format. Use MM-DD" });
    }

    console.log(`Fetching real historical data for ${month}-${day}`);

    // Fetch real data from Wikipedia
    const wikipediaData = await fetchWikipediaEvents(
      month.padStart(2, "0"),
      day.padStart(2, "0")
    );

    if (!wikipediaData) {
      console.error("Failed to fetch data from Wikipedia API");
      return res.status(503).json({
        error: "Service temporarily unavailable",
        message:
          "Unable to fetch historical data at this time. Please try again later.",
      });
    }

    // Process Wikipedia events
    const events = wikipediaData.events
      ? wikipediaData.events.slice(0, 8).map((event) => ({
          year: event.year,
          description: event.text,
        }))
      : [];

    // Process Wikipedia births
    const births = wikipediaData.births
      ? wikipediaData.births.slice(0, 6).map((birth) => ({
          year: birth.year,
          name: birth.text,
        }))
      : [];

    // Get music and movie data (mock for now)
    const musicHits = getNumberOneSong(month, day);
    const movies = getPopularMovies(month, day);

    const responseData = {
      events,
      births,
      musicHits,
      movies,
      date: `${month}-${day}`,
      source: "Wikipedia On This Day API",
    };

    console.log(
      `Returning real data: ${events.length} events, ${births.length} births`
    );

    return res.status(200).json(responseData);
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).json({
      error: "Internal server error",
      message: "Failed to process historical data request",
    });
  }
}
