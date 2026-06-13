import { TMDB_TOKEN } from '$env/static/private';

export interface Movie {
	tmdbId: number;
	title: string;
	originalTitle: string;
	originalLanguage: string;
	tagline?: string;
	releaseDate?: `${number}-${number}-${number}`;
	overview?: string;
	runtime?: number;
	poster?: URL;
	genres: string[];
	directors?: string[];
}

interface TmdbResponse {
	title: string;
	original_title: string;
	original_language: string;
	tagline?: string;
	release_date?: `${number}-${number}-${number}`;
	overview?: string;
	runtime: number | null;
	poster_path: `/${string}` | null;
	genres: { id: number; name: string }[];
	credits?: {
		cast: { name: string; character: string }[];
		crew: { name: string; job: string }[];
	};
}

export async function getMovie(
	tmdbId: number,
	imgWidth: 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'original'
): Promise<Movie> {
	const res = await fetch(
		`https://api.themoviedb.org/3/movie/${tmdbId}?language=ko-KR&append_to_response=credits`,
		{
			method: 'GET',
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`
			}
		}
	);

	if (!res.ok) {
		throw new Error(`TMDB ${tmdbId} 조회 실패 - status: ${res.status}`);
	}

	const resJson: TmdbResponse = await res.json();

	return {
		tmdbId,
		title: resJson.title,
		originalTitle: resJson.original_title,
		originalLanguage: resJson.original_language,
		tagline: resJson.tagline || undefined,
		overview: resJson.overview || undefined,
		runtime: resJson.runtime || undefined,
		releaseDate: resJson.release_date || undefined,
		poster: resJson.poster_path
			? new URL(`https://image.tmdb.org/t/p/${imgWidth}${resJson.poster_path}`)
			: undefined,
		genres: resJson.genres.map((item) => item.name),
		directors: resJson.credits?.crew
			.filter((item) => item.job === 'Director')
			.map((item) => item.name)
	};
}
