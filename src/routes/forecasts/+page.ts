import type { PageLoad } from './$types';
import { browser } from '$app/environment';
import { NWS_STATIONS, findStation, normalizeStationCode } from '$lib/forecast-stations';

/** Static-safe metadata; query-string station selection is resolved after hydration. */
export const load: PageLoad = ({ url }) => {
	return {
		title: 'Forecast Products',
		pageTitle: 'Agricultural Weather Office',	
		stations: NWS_STATIONS
	};
};
