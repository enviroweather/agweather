import type { ForecastStation } from './types/forecast';

/**
 * Normalizes user or system input to the MAWN file station code.
 * MAWN files in https://mawn.geo.msu.edu/rawdata/legacy/fcsts/nbmnbs/data/
 * follow the pattern: fous16<code-lowercase>.json (e.g. fous16klan.json).
 *
 * This function accepts:
 * - "klan" -> "klan"
 * - "KLAN" -> "klan"
 * - "LAN"  -> "klan" (auto-prepends 'k' for 3-letter FAA/IATA codes)
 * - "fous16klan" -> "klan"
 * - "fous16klan.json" -> "klan"
 */
export function normalizeStationCode(input: string): string {
	let code = input.trim().toLowerCase();
	// strip file extension if present
	if (code.endsWith('.json')) {
		code = code.slice(0, -5);
	}
	// strip fous16 prefix if present
	if (code.startsWith('fous16')) {
		code = code.slice(6);
	}
	// if 3 letters (e.g. 'lan', 'grr'), prepend 'k' for ICAO
	if (code.length === 3 && /^[a-z]{3}$/.test(code)) {
		code = 'k' + code;
	}
	return code;
}

/**
 * Constructs the full MAWN upstream URL for a given station code.
 */
export function getRawDataUrl(stationCode: string): string {
	const code = normalizeStationCode(stationCode);
	return `https://mawn.geo.msu.edu/rawdata/legacy/fcsts/nbmnbs/data/fous16${code}.json`;
}

/**
 * Curated list of Michigan weather stations available in the MAWN NBM/NBS forecast repository,
 * sourced from notes/station-info.csv (excluding Wisconsin stations) and grouped into
 * 6 Michigan forecast / agricultural regions.
 */
export const NWS_STATIONS: ForecastStation[] = [
	// Central Michigan (Mid-Michigan & South Central)
	{ code: 'klan', name: 'Lansing (Capital City Airport / MSU)', region: 'Central Michigan' },
	{ code: 'kjxn', name: 'Jackson (Reynolds Field)', region: 'Central Michigan' },
	{ code: 'krnp', name: 'Owosso Community Airport', region: 'Central Michigan' },
	{ code: 'ktew', name: 'Mason (Jewett Field)', region: 'Central Michigan' },
	{ code: 'kmop', name: 'Mount Pleasant Municipal', region: 'Central Michigan' },
	{ code: 'kamn', name: 'Alma (Gratiot Community)', region: 'Central Michigan' },
	{ code: 'kfpk', name: 'Charlotte (Fitch H. Beach Airport)', region: 'Central Michigan' },
	{ code: 'krqb', name: 'Big Rapids (Roben-Hood Airport)', region: 'Central Michigan' },
	{ code: 'kjym', name: 'Hillsdale Municipal', region: 'Central Michigan' },

	// West & Southwest Michigan
	{ code: 'kgrr', name: 'Grand Rapids (Gerald R. Ford)', region: 'West & Southwest Michigan' },
	{ code: 'kbiv', name: 'Holland (Tulip City)', region: 'West & Southwest Michigan' },
	{ code: 'kmkg', name: 'Muskegon County Airport', region: 'West & Southwest Michigan' },
	{ code: 'kazo', name: 'Kalamazoo / Battle Creek', region: 'West & Southwest Michigan' },
	{ code: 'kbtl', name: 'Battle Creek (W. K. Kellogg)', region: 'West & Southwest Michigan' },
	{ code: 'kbeh', name: 'Benton Harbor (Southwest Regional)', region: 'West & Southwest Michigan' },
	{ code: 'klwa', name: 'South Haven Regional', region: 'West & Southwest Michigan' },
	{ code: 'krmy', name: 'Marshall (Brooks Field)', region: 'West & Southwest Michigan' },
	{ code: 'koeb', name: 'Coldwater (Branch County)', region: 'West & Southwest Michigan' },
	{ code: 'kirs', name: 'Sturgis (Kirsch Municipal)', region: 'West & Southwest Michigan' },

	// Southeast Michigan
	{ code: 'kdtw', name: 'Detroit Metro Airport', region: 'Southeast Michigan' },
	{ code: 'karb', name: 'Ann Arbor Municipal', region: 'Southeast Michigan' },
	{ code: 'kdet', name: 'Detroit (Coleman A. Young City)', region: 'Southeast Michigan' },
	{ code: 'kptk', name: 'Pontiac (Oakland County Intl)', region: 'Southeast Michigan' },
	{ code: 'kyip', name: 'Ypsilanti (Willow Run)', region: 'Southeast Michigan' },
	{ code: 'kozw', name: 'Howell (Livingston County)', region: 'Southeast Michigan' },
	{ code: 'kadg', name: 'Adrian (Lenawee County)', region: 'Southeast Michigan' },
	{ code: 'kfnt', name: 'Flint (Bishop International)', region: 'Southeast Michigan' },
	{ code: 'konz', name: 'Detroit / Grosse Ile', region: 'Southeast Michigan' },
	{ code: 'kduh', name: 'Lambertville (Toledo Suburban)', region: 'Southeast Michigan' },
	{ code: 'kttf', name: 'Monroe (Custer Airport)', region: 'Southeast Michigan' },
	{ code: 'kmtc', name: 'Mt. Clemens (Selfridge ANGB)', region: 'Southeast Michigan' },
	{ code: 'kvll', name: 'Troy (Oakland / Troy Airport)', region: 'Southeast Michigan' },

	// Saginaw Valley & The Thumb
	{ code: 'kmbs', name: 'Saginaw / Midland / Bay City (MBS International)', region: 'Saginaw Valley & The Thumb' },
	{ code: 'khyx', name: 'Saginaw (Saginaw County H.W. Browne Airport)', region: 'Saginaw Valley & The Thumb' },
	{ code: 'kphn', name: 'Port Huron (St. Clair County)', region: 'Saginaw Valley & The Thumb' },
	{ code: 'kbax', name: 'Bad Axe (Huron County Memorial)', region: 'Saginaw Valley & The Thumb' },
	{ code: 'kcfs', name: 'Caro (Tuscola Area)', region: 'Saginaw Valley & The Thumb' },
	{ code: 'kp58', name: 'Port Hope', region: 'Saginaw Valley & The Thumb' },

	// Northern Lower Peninsula
	{ code: 'ktvc', name: 'Traverse City (Cherry Capital)', region: 'Northern Lower Peninsula' },
	{ code: 'kcad', name: 'Cadillac (Wexford County)', region: 'Northern Lower Peninsula' },
	{ code: 'kmbl', name: 'Manistee (Blacker Airport)', region: 'Northern Lower Peninsula' },
	{ code: 'kldm', name: 'Ludington (Mason County)', region: 'Northern Lower Peninsula' },
	{ code: 'kglr', name: 'Gaylord Regional', region: 'Northern Lower Peninsula' },
	{ code: 'kapn', name: 'Alpena County Regional', region: 'Northern Lower Peninsula' },
	{ code: 'kpln', name: 'Pellston Regional', region: 'Northern Lower Peninsula' },
	{ code: 'kcvx', name: 'Charlevoix Municipal', region: 'Northern Lower Peninsula' },
	{ code: 'kfks', name: 'Frankfort (Dow Memorial)', region: 'Northern Lower Peninsula' },
	{ code: 'khtl', name: 'Houghton Lake (Roscommon County)', region: 'Northern Lower Peninsula' },
	{ code: 'ksjx', name: 'Beaver Island Airport', region: 'Northern Lower Peninsula' },
	{ code: 'kacb', name: 'Bellaire (Antrim County)', region: 'Northern Lower Peninsula' },
	{ code: 'kslh', name: 'Cheboygan County Airport', region: 'Northern Lower Peninsula' },
	{ code: 'kgov', name: 'Grayling (Army Airfield)', region: 'Northern Lower Peninsula' },
	{ code: 'kmgn', name: 'Harbor Springs Airport', region: 'Northern Lower Peninsula' },
	{ code: 'kosc', name: 'Oscoda (Oscoda-Wurtsmith)', region: 'Northern Lower Peninsula' },
	{ code: 'kpzq', name: 'Rogers City (Presque Isle County)', region: 'Northern Lower Peninsula' },

	// Upper Peninsula
	{ code: 'ksaw', name: 'Marquette (Sawyer International)', region: 'Upper Peninsula' },
	{ code: 'kesc', name: 'Escanaba (Delta County)', region: 'Upper Peninsula' },
	{ code: 'kcmx', name: 'Hancock / Houghton (Houghton County)', region: 'Upper Peninsula' },
	{ code: 'kanj', name: 'Sault Ste. Marie (Sanderson Field)', region: 'Upper Peninsula' },
	{ code: 'kimt', name: 'Iron Mountain (Ford Airport)', region: 'Upper Peninsula' },
	{ code: 'kiwd', name: 'Ironwood (Gogebic-Iron County)', region: 'Upper Peninsula' },
	{ code: 'kmnm', name: 'Menominee Regional', region: 'Upper Peninsula' },
	{ code: 'kmcd', name: 'Mackinac Island Airport', region: 'Upper Peninsula' },
	{ code: 'kciu', name: 'Chippewa International (AWOS)', region: 'Upper Peninsula' },
	{ code: 'kp59', name: 'Copper Harbor', region: 'Upper Peninsula' },
	{ code: 'kisq', name: 'Manistique (Schoolcraft County)', region: 'Upper Peninsula' },
	{ code: 'kp53', name: 'Munising', region: 'Upper Peninsula' },
	{ code: 'kery', name: 'Newberry (Luce County)', region: 'Upper Peninsula' }
];

export function findStation(code: string): ForecastStation | undefined {
	const normalized = normalizeStationCode(code);
	return NWS_STATIONS.find((s) => s.code.toLowerCase() === normalized);
}
