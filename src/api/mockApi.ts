import type { Movie, MovieCategory } from '../types/Movie';

const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Avatar: The Way of Water',
    description: 'Jake Sully lives with his newfound family formed on the planet of Pandora.',
    backdropPath: 'https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    releaseDate: '2022-12-14',
    voteAverage: 7.6,
    genreIds: [878, 12, 28],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Avatar: The Way of Water',
    popularity: 2000.5,
    video: false,
    voteCount: 8500,
    runtime: 192,
    trailer: 'https://www.youtube.com/embed/d9MyW72ELq0'
  },
  {
    id: 2,
    title: 'Top Gun: Maverick',
    description: 'After thirty years, Maverick is still pushing the envelope as a test pilot.',
    backdropPath: 'https://image.tmdb.org/t/p/original/2RSirqZG949GuRwN38MYCIGG4Od.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
    releaseDate: '2022-05-24',
    voteAverage: 8.3,
    genreIds: [28, 18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Top Gun: Maverick',
    popularity: 1800.2,
    video: false,
    voteCount: 7200,
    runtime: 131,
    trailer: 'https://www.youtube.com/embed/qSqVVswa420'
  },
  {
    id: 3,
    title: 'Black Panther: Wakanda Forever',
    description: 'The people of Wakanda fight to protect their home from intervening world powers.',
    backdropPath: 'https://image.tmdb.org/t/p/original/yYrvN5WFeGYjJnRzhY0QXuo4Isw.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg',
    releaseDate: '2022-11-09',
    voteAverage: 7.3,
    genreIds: [28, 12, 18, 878],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Black Panther: Wakanda Forever',
    popularity: 1500.8,
    video: false,
    voteCount: 6800,
    runtime: 161,
    trailer: 'https://www.youtube.com/embed/_Z3QKkl1WyM'
  },
  {
    id: 4,
    title: 'Spider-Man: No Way Home',
    description: 'Peter Parker seeks help from Doctor Strange when his secret identity is revealed.',
    backdropPath: 'https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    releaseDate: '2021-12-15',
    voteAverage: 8.4,
    genreIds: [28, 12, 878],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Spider-Man: No Way Home',
    popularity: 2200.1,
    video: false,
    voteCount: 18500,
    runtime: 148,
    trailer: 'https://www.youtube.com/embed/JfVOs4VSpmA'
  },
  {
    id: 5,
    title: 'The Batman',
    description: 'Batman ventures into Gotham City\'s underworld when a sadistic killer leaves behind a trail.',
    backdropPath: 'https://image.tmdb.org/t/p/original/b0PlHKr9qbBQbQ4QyaqOaG0fZAm.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    releaseDate: '2022-03-01',
    voteAverage: 7.8,
    genreIds: [80, 18, 53],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'The Batman',
    popularity: 1650.7,
    video: false,
    voteCount: 12300,
    runtime: 176,
    trailer: 'https://www.youtube.com/embed/mqqft2x_Aa4'
  },
  {
    id: 6,
    title: 'Everything Everywhere All at Once',
    description: 'A Chinese-American woman gets swept up in an insane adventure.',
    backdropPath: 'https://image.tmdb.org/t/p/original/AaV1YIdWjnjqzFXij1v7ZXwwtXd.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/w3LxiVYEA4kpf2owMdaAzLrp2rC.jpg',
    releaseDate: '2022-03-24',
    voteAverage: 7.8,
    genreIds: [35, 18, 878],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Everything Everywhere All at Once',
    popularity: 1200.3,
    video: false,
    voteCount: 9800,
    runtime: 139,
    trailer: 'https://www.youtube.com/embed/WLPxJrKqTRE'
  },
  {
    id: 7,
    title: 'Thor: Love and Thunder',
    description: 'Thor embarks on a journey unlike anything he\'s ever faced.',
    backdropPath: 'https://image.tmdb.org/t/p/original/jsoz1HlxczSuTx0mDl2h0lxy36l.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg',
    releaseDate: '2022-07-06',
    voteAverage: 6.8,
    genreIds: [28, 12, 14, 35],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Thor: Love and Thunder',
    popularity: 1400.9,
    video: false,
    voteCount: 7500,
    runtime: 119,
    trailer: 'https://www.youtube.com/embed/Go8nTmfrQd8'
  },
  {
    id: 8,
    title: 'Minions: The Rise of Gru',
    description: 'Young Gru plans to become the world\'s greatest supervillain.',
    backdropPath: 'https://image.tmdb.org/t/p/original/w2nFc2Rsm93PDkvjY4LTn17ePO0.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/wKiOkZTN9lUUUNZLmtnwubZYONg.jpg',
    releaseDate: '2022-06-29',
    voteAverage: 7.4,
    genreIds: [16, 10751, 35, 12],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Minions: The Rise of Gru',
    popularity: 1300.5,
    video: false,
    voteCount: 5200,
    runtime: 87,
    trailer: 'https://www.youtube.com/embed/BqUsXP9Z73s'
  },
  {
    id: 9,
    title: 'Stranger Things',
    description: 'A group of young friends witness supernatural forces and secret government exploits.',
    backdropPath: 'https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    releaseDate: '2016-07-15',
    voteAverage: 8.7,
    genreIds: [18, 14, 27],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Stranger Things',
    popularity: 2500.3,
    video: false,
    voteCount: 15600,
    runtime: 51,
    trailer: 'https://www.youtube.com/embed/b9EkMc79ZSU'
  },
  {
    id: 10,
    title: 'Wednesday',
    description: 'Wednesday Addams attempts to master her emerging psychic ability.',
    backdropPath: 'https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg',
    releaseDate: '2022-11-23',
    voteAverage: 8.5,
    genreIds: [35, 80, 9648],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Wednesday',
    popularity: 3000.8,
    video: false,
    voteCount: 8900,
    runtime: 45,
    trailer: 'https://www.youtube.com/embed/Q73aPqQzP8s'
  },
  {
    id: 11,
    title: 'The Witcher',
    description: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny.',
    backdropPath: 'https://image.tmdb.org/t/p/original/7vjaCdMw15FEbXyLQTVa04URsPm.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg',
    releaseDate: '2019-12-20',
    voteAverage: 8.2,
    genreIds: [18, 14, 28],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'The Witcher',
    popularity: 2100.5,
    video: false,
    voteCount: 12400,
    runtime: 60,
    trailer: 'https://www.youtube.com/embed/ndl1W4ltcmg'
  },
  {
    id: 12,
    title: 'Squid Game',
    description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games.',
    backdropPath: 'https://image.tmdb.org/t/p/original/1R6cvRtZgsYCkh8UFuWFN33xBP4.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg',
    releaseDate: '2021-09-17',
    voteAverage: 7.8,
    genreIds: [18, 53, 28],
    adult: false,
    originalLanguage: 'ko',
    originalTitle: '오징어 게임',
    popularity: 3500.2,
    video: false,
    voteCount: 16800,
    runtime: 56,
    trailer: 'https://www.youtube.com/embed/oqxAJKy0ii4'
  },
  {
    id: 13,
    title: 'Ozark',
    description: 'Financial advisor Martin Byrde relocates his family to the Ozarks after a money laundering scheme goes wrong.',
    backdropPath: 'https://image.tmdb.org/t/p/original/mYylcfkUrKaKhIl1zV0RmGd3aWd.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/m73QcI3lnPWrJPGUt3J5VoNClPg.jpg',
    releaseDate: '2017-07-21',
    voteAverage: 8.4,
    genreIds: [80, 18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Ozark',
    popularity: 1900.3,
    video: false,
    voteCount: 13500,
    runtime: 50,
    trailer: 'https://www.youtube.com/embed/5hAXVqrljbs'
  },
  {
    id: 14,
    title: 'The Crown',
    description: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign.',
    backdropPath: 'https://image.tmdb.org/t/p/original/wHhcDmdBLhTpM4YFXSjWKb4ATca.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg',
    releaseDate: '2016-11-04',
    voteAverage: 8.7,
    genreIds: [18, 36],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'The Crown',
    popularity: 1750.8,
    video: false,
    voteCount: 11200,
    runtime: 58,
    trailer: 'https://www.youtube.com/embed/JWtnJjn6ng0'
  },
  {
    id: 15,
    title: 'Money Heist',
    description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history.',
    backdropPath: 'https://image.tmdb.org/t/p/original/qFCjlPODfgzKKrUOr1hgJ1uDhZI.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',
    releaseDate: '2017-05-02',
    voteAverage: 8.3,
    genreIds: [80, 18, 53],
    adult: false,
    originalLanguage: 'es',
    originalTitle: 'La Casa de Papel',
    popularity: 2800.1,
    video: false,
    voteCount: 15600,
    runtime: 67,
    trailer: 'https://www.youtube.com/embed/_InqQJRqGW4'
  },
  {
    id: 16,
    title: 'House of Cards',
    description: 'A Congressman works his way up the political ladder, with his wife alongside him.',
    backdropPath: 'https://image.tmdb.org/t/p/original/fNdYUBZEGt8Z0gYl0wLPl6HyJw7.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/2y7NmWyHHJhK3a8cFHPhhJLKc9U.jpg',
    releaseDate: '2013-02-01',
    voteAverage: 8.8,
    genreIds: [18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'House of Cards',
    popularity: 1600.4,
    video: false,
    voteCount: 9800,
    runtime: 51,
    trailer: 'https://www.youtube.com/embed/ULwUzF1q5w4'
  },
  {
    id: 17,
    title: 'Bridgerton',
    description: 'The romantic adventures of the Bridgerton siblings in Regency-era England.',
    backdropPath: 'https://image.tmdb.org/t/p/original/cJZ4d4MwXOTrZJjI0vLckEKZCl5.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg',
    releaseDate: '2020-12-25',
    voteAverage: 7.3,
    genreIds: [18, 10749],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Bridgerton',
    popularity: 2200.7,
    video: false,
    voteCount: 7400,
    runtime: 62,
    trailer: 'https://www.youtube.com/embed/gpv7ayf_tyE'
  },
  {
    id: 18,
    title: 'Orange Is the New Black',
    description: 'A privileged New York City woman is sentenced to a women\'s prison.',
    backdropPath: 'https://image.tmdb.org/t/p/original/fFbdvLHMhI8ZYHK5KyWJbKjJJUQ.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/ag4KpQqcXJhVOg8VuYvZEOH5CQ.jpg',
    releaseDate: '2013-07-11',
    voteAverage: 7.8,
    genreIds: [35, 18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Orange Is the New Black',
    popularity: 1450.2,
    video: false,
    voteCount: 8900,
    runtime: 58,
    trailer: 'https://www.youtube.com/embed/fBITGyJynfA'
  },
  {
    id: 19,
    title: 'The Queen\'s Gambit',
    description: 'A young orphaned chess prodigy struggles with addiction while competing.',
    backdropPath: 'https://image.tmdb.org/t/p/original/34OGjFEbHKBQvsgWzgqzcrB6OJF.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg',
    releaseDate: '2020-10-23',
    voteAverage: 8.5,
    genreIds: [18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'The Queen\'s Gambit',
    popularity: 2300.5,
    video: false,
    voteCount: 12700,
    runtime: 56,
    trailer: 'https://www.youtube.com/embed/CDrieqwSdgI'
  },
  {
    id: 20,
    title: 'Dark',
    description: 'A family saga with a supernatural twist set in a German town.',
    backdropPath: 'https://image.tmdb.org/t/p/original/bGPQWGdOILo7RvfGpPJ5uzrKsz4.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/lKnVrU1QCCFjNGCNrHzXdj4V2rM.jpg',
    releaseDate: '2017-12-01',
    voteAverage: 8.7,
    genreIds: [18, 9648, 878],
    adult: false,
    originalLanguage: 'de',
    originalTitle: 'Dark',
    popularity: 2000.1,
    video: false,
    voteCount: 14300,
    runtime: 54,
    trailer: 'https://www.youtube.com/embed/rrwycJ08PSA'
  },
  {
    id: 21,
    title: 'Dune',
    description: 'Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding.',
    backdropPath: 'https://image.tmdb.org/t/p/original/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    releaseDate: '2021-09-15',
    voteAverage: 8.0,
    genreIds: [878, 12, 18],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Dune',
    popularity: 2400.3,
    video: false,
    voteCount: 11800,
    runtime: 155,
    trailer: 'https://www.youtube.com/embed/n9xhJrPXop4'
  },
  {
    id: 22,
    title: 'John Wick',
    description: 'An ex-hitman comes out of retirement to track down the gangsters who killed his dog.',
    backdropPath: 'https://image.tmdb.org/t/p/original/umC04Cozevu8nn3JTDJ1pc7PVTn.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg',
    releaseDate: '2014-10-22',
    voteAverage: 7.4,
    genreIds: [28, 53],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'John Wick',
    popularity: 1800.7,
    video: false,
    voteCount: 15200,
    runtime: 101,
    trailer: 'https://www.youtube.com/embed/C0BMx-qxsP4'
  },
  {
    id: 23,
    title: 'The Matrix',
    description: 'A computer hacker learns about the true nature of reality and his role in the war against its controllers.',
    backdropPath: 'https://image.tmdb.org/t/p/original/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    releaseDate: '1999-03-30',
    voteAverage: 8.7,
    genreIds: [28, 878],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'The Matrix',
    popularity: 2500.9,
    video: false,
    voteCount: 18900,
    runtime: 136,
    trailer: 'https://www.youtube.com/embed/vKQi3bBA1y8'
  },
  {
    id: 24,
    title: 'Inception',
    description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task.',
    backdropPath: 'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    releaseDate: '2010-07-15',
    voteAverage: 8.8,
    genreIds: [28, 878, 53],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Inception',
    popularity: 2600.4,
    video: false,
    voteCount: 21300,
    runtime: 148,
    trailer: 'https://www.youtube.com/embed/YoHD9XEInc0'
  },
  {
    id: 25,
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    backdropPath: 'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    posterPath: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    releaseDate: '2014-10-26',
    voteAverage: 8.6,
    genreIds: [18, 878],
    adult: false,
    originalLanguage: 'en',
    originalTitle: 'Interstellar',
    popularity: 2300.1,
    video: false,
    voteCount: 19400,
    runtime: 169,
    trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E'
  }
];

// Create movie categories
export const getNetflixOriginals = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const originals = mockMovies.filter(movie => [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].includes(movie.id));
      resolve(originals);
    }, 500);
  });
};

export const getTrending = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const trending = [...mockMovies].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
      resolve(trending);
    }, 500);
  });
};

export const getTopRated = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const topRated = [...mockMovies].sort((a, b) => b.voteAverage - a.voteAverage).slice(0, 6);
      resolve(topRated);
    }, 500);
  });
};

export const getActionMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const actionMovies = mockMovies.filter(movie => movie.genreIds.includes(28));
      resolve(actionMovies);
    }, 500);
  });
};

export const getComedyMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const comedyMovies = mockMovies.filter(movie => movie.genreIds.includes(35));
      resolve(comedyMovies);
    }, 500);
  });
};

export const getHorrorMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const horrorMovies = mockMovies.filter(movie => movie.genreIds.includes(27));
      resolve(horrorMovies);
    }, 500);
  });
};

export const getRomanceMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const romanceMovies = mockMovies.filter(movie => movie.genreIds.includes(10749));
      resolve(romanceMovies);
    }, 500);
  });
};

export const getDocumentaries = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const documentaries = mockMovies.filter(movie => movie.genreIds.includes(99));
      resolve(documentaries);
    }, 500);
  });
};

export const getSciFiMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const scifiMovies = mockMovies.filter(movie => movie.genreIds.includes(878));
      resolve(scifiMovies);
    }, 500);
  });
};

export const getDramaMovies = (): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const dramaMovies = mockMovies.filter(movie => movie.genreIds.includes(18));
      resolve(dramaMovies);
    }, 500);
  });
};

export const getFeaturedMovie = (): Promise<Movie> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMovies[8]); // Stranger things
    }, 300);
  });
};

export const getAllCategories = (): Promise<MovieCategory[]> => {
  return new Promise(async (resolve) => {
    const categories: MovieCategory[] = [
      { title: 'Netflix Originals', movies: await getNetflixOriginals() },
      { title: 'Trending Now', movies: await getTrending() },
      { title: 'Top Rated', movies: await getTopRated() },
      { title: 'Action Movies', movies: await getActionMovies() },
      { title: 'Sci-Fi Movies', movies: await getSciFiMovies() },
      { title: 'Drama Series', movies: await getDramaMovies() },
      { title: 'Comedy Movies', movies: await getComedyMovies() },
      { title: 'Horror Movies', movies: await getHorrorMovies() },
    ];
    resolve(categories);
  });
};

export const getMovieById = (id: number): Promise<Movie | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const movie = mockMovies.find(m => m.id === id);
      resolve(movie || null);
    }, 300);
  });
};