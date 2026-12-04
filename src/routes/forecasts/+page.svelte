<script lang="ts">
    // https://agweather.geo.msu.edu/forecasts/
    // THIS IS A FORECAST TABLE PAGE BUT NEEDS TO BE JUST A LIST OF FORECAST PRODUCTS
    import type { PageData } from './$types';
    import LinkListItem from '$lib/components/LinkListItem.svelte';    

    // import type { SixtyHrForecastResponse } from '$lib/types/forecast';
    import { goto } from '$app/navigation';
    import { base } from '$app/paths';
    // import { jsonToCsv, downloadCsv } from '$lib/csv';

    let { data }: { data: PageData } = $props();

    // Group stations by region for accessible and clean <optgroup> selection
    let stationsByRegion = $derived.by(() => {
        const map = new Map<string, typeof data.stations>();
        for (const station of data.stations) {
            const group = map.get(station.region) ?? [];
            group.push(station);
            map.set(station.region, group);
        }
        return Array.from(map.entries());
    });

    function handleStationSelect(event: Event) {
        const target = event.target as HTMLSelectElement;
        const code = target.value;
        goto(`${base}/forecasts/fcst.asp?station=${encodeURIComponent(code)}`, {
            keepFocus: true,
            noScroll: true
        });
    }

    // function formatDateTime(isoString: string): { dateStr: string; timeStr: string } {
    //     try {
    //         const d = new Date(isoString);
    //         const dateStr = d.toLocaleDateString('en-US', {
    //             weekday: 'short',
    //             month: 'short',
    //             day: 'numeric',
    //             timeZone: 'America/Detroit'
    //         });
    //         const timeStr = d.toLocaleTimeString('en-US', {
    //             hour: 'numeric',
    //             minute: '2-digit',
    //             timeZone: 'America/Detroit'
    //         });
    //         return { dateStr, timeStr };
    //     } catch {
    //         return { dateStr: isoString, timeStr: '' };
    //     }
    // }

</script>

<svelte:head>
    <title>{data.title} | MSU Agricultural Weather Office</title>
</svelte:head>

<div id="forecast_index_page" class="py-8 px-4 sm:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
        <!-- HERO SECTION -->
        <div class="bg-msu-dark text-white p-4 sm:p-8 rounded-2xl shadow-lg border-b-4 border-emerald-500">
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <!-- <span class="badge bg-emerald-800 text-emerald-200 border-none font-bold text-xs uppercase tracking-wider mb-2">
                        Michigan
                    </span> -->
                    <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                        Michigan Forecast Products
                    </h1>
                    <p class="text-slate-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                        Federal Forecast products available for Michigan Agricultural producers
                    </p>
                </div>

            </div>
        </div>

        <!-- page descriptionn-->
        <div id="Forecast Page Description"
            class="bg-slate-800 p-4 rounded-xl bg-slate-50 border border-slate-300 text-white shadow-sm flex flex-col justify-between">
            <p>The following are primarily direct links to text-forecasts from the National Weather Services by Region.  We also provide 
                    local NWS station forecasts based on the National Blend of Models forecast product for hourly data both formatted and in raw text.
                    NWS forecast reports open in a new tab or window. 
            </p>
        </div>

        <!-- TWO COLUMN FORECAST SECTION-->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 content-start" > <!-- class="grid grid-cols-1 md:grid-cols-2 gap-6 " -->

            <!-- COLUMN ONE -->
            <div class="grid gap-4 content-start">

               <div id="state_forecast" 
                    class="bg-white p-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 shadow-sm flex flex-col justify-between" >
                    <h2 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
                        State Forecast
                    </h2>
                    <div class="py-4 flex items-center">
                        <ul>
                            <LinkListItem
                                href="https://forecast.weather.gov/product.php?site=grr&product=sft&issuedby=mi"
                                text="NWS Tabular State Forecast Text"
                            />
                        </ul>
                    </div>
                    <div class="mt-4 pt-4 border-t border-emerald-800 text-xs text-slate-600 font-mono">
                        FPUS63 KGRR text forecast product
                    </div>
                </div>

                <div id="Regional-Forecast-Discussions"
                     class="content-start p-4 rounded-xl bg-white border border-slate-300 text-slate-800 shadow-sm flex flex-col justify-between"
                    >
                    <h2 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
                        NWS Michigan Regional Forecast Report
                    </h2>
                    <div class="py-4 flex  align-top">
                        <ul class="linklist">
                            <LinkListItem 
                                href="https://forecast.weather.gov/product.php?site=PPG&issuedby=MQT&product=ZFP&format=CI&version=4&glossary=1"
                                text = "West/Central Upper Peninsula Regional Forecast"
                                />
                            <LinkListItem 
                                href="https://forecast.weather.gov/product.php?site=CRH&product=ZFP&issuedby=APX"  
                                text="Eastern Upper/Northern Lower Peninsula Regional Forecast"
                                /> 
                            <LinkListItem 
                                href="https://forecast.weather.gov/product.php?site=grr&product=zfp&issuedby=grr"
                                text="Southwestern Lower Peninsula Regional Forecast"
                                />
                            <LinkListItem
                                href="https://forecast.weather.gov/product.php?site=NWS&product=ZFP&issuedby=DTX"
                                text="Southeastern Lower Peninsula Regional Forecast"
                                />
                            <LinkListItem
                                href="https://forecast.weather.gov/product.php?site=NWS&product=ZFP&issuedby=IWX"
                                text="Michiana Counties (MI/IN) Regional Forecast"
                                />                             
                        </ul>
                    </div>
                    <div class="mt-4 pt-4 border-t border-emerald-800 text-xs text-slate-600 font-mono">
                         FPUS53 text forecast product
                    </div>
                </div>
            </div>

            <!--- COLUMN TWO -->
            <div class="grid gap-4">

                <div id="Regional-Forecast-Discussions"
                     class="bg-white p-4 rounded-xl bg-white border border-slate-300 text-slate-800 shadow-sm flex flex-col justify-between"
                    >
                    <h2 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
                        Michigan Regional Forecast Discussions
                    </h2>
                    <div class="py-4 flex  align-top">
                        <ul class="linklist">
                            <LinkListItem href="https://forecast.weather.gov/product.php?site=NWS&product=AFD&issuedby=MQT" text="West/Central Upper Peninsula" />
                            <LinkListItem href="https://forecast.weather.gov/product.php?site=NWS&issuedby=apx&product=AFD" text="Eastern Upper/Northern Lower Peninsula" />
                            <LinkListItem href="https://forecast.weather.gov/product.php?site=NWS&issuedby=GRR&product=AFD" text="Southwestern Lower Peninsula" />
                            <LinkListItem href="https://forecast.weather.gov/product.php?site=DTX&issuedby=DTX&product=AFD" text="Southeastern Lower Peninsula" />
                            <LinkListItem href="https://forecast.weather.gov/product.php?site=DTX&issuedby=IWX&product=AFD" text="Michiana Counties (MI/IN)" />
                        </ul>
                    </div>
                    <div class="mt-4 pt-4 border-t border-emerald-800 text-xs text-slate-600 font-mono">
                        FXUS63 text forecast product
                    </div>
                </div>

                <div id="state_forecast" 
                    class="bg-white p-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 shadow-sm flex flex-col justify-between" >
                    <h2 class="text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
                        Local Forecast by NWS Michigan Station
                    </h2>
                    <div class="py-4 flex flex-col gap-2">                        
                        <label for="nws-station-picker" class="block text-xs font-bold  tracking-wider text-slate-800 mb-1.5">
                        Select Weather Station to load NBM Forecast Data
                        </label>

                        <select
                            id="nws-station-picker"
                            class="select select-bordered select-sm w-full sm:w-80 bg-white text-slate-800 font-medium"
                            value=""
                            onchange={handleStationSelect}
                            aria-label="Select weather station for forecast"
                        >
                            {#each stationsByRegion as [region, stations] (region)}
                                <optgroup label={region}>
                                    {#each stations as station (station.code)}
                                        <option value={station.code}>
                                            {station.name} ({station.code.toUpperCase()})
                                        </option>
                                    {/each}
                                </optgroup>
                            {/each}
                        </select>
                    </div>

                    <div class="mt-4 pt-4 border-t border-emerald-800 text-xs text-slate-600 font-mono">
                        <a class="underline" href="https://vlab.noaa.gov/web/mdl/nbm">National Blend of Models</a> Forecast Data
                    </div>
                </div>

            </div>


        </div>

    </div>
</div>

