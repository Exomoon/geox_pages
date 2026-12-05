const $ = (id) => document.getElementById(id);
const fmt = {format: (n) => Number(n).toLocaleString(state.lang === 'en' ? 'en-US' : 'sv-SE', {maximumFractionDigits: 1})};
const state = {catalog:null, scenario:null, frame:null, regionId:'aegean', mode:'full', layers:new Map(), layerSettings:new Map(), resultId:null, timer:null, api:false, customDirty:false, lang:'sv', analysisBounds:null, searchMarker:null, lastGeocodeAt:0};

const localPlaces = [
  {name:'Aten', aliases:['Athens','Athína'], lat:37.9838, lon:23.7275},
  {name:'Santorini', aliases:['Thira','Thera'], lat:36.3932, lon:25.4615},
  {name:'Kreta', aliases:['Crete'], lat:35.2401, lon:24.8093},
  {name:'Heraklion', aliases:['Iraklio'], lat:35.3387, lon:25.1442},
  {name:'Chania', aliases:['Hania'], lat:35.5138, lon:24.0180},
  {name:'Rhodos', aliases:['Rhodes'], lat:36.4341, lon:28.2176},
  {name:'Naxos', aliases:[], lat:37.1036, lon:25.3760},
  {name:'Paros', aliases:[], lat:37.0856, lon:25.1489},
  {name:'Mykonos', aliases:[], lat:37.4467, lon:25.3289},
  {name:'Syros', aliases:['Ermoupoli'], lat:37.4446, lon:24.9429},
  {name:'Milos', aliases:[], lat:36.6914, lon:24.3936},
  {name:'Korinth', aliases:['Corinth','Korint'], lat:37.9386, lon:22.9322},
  {name:'Delos', aliases:['Dilos'], lat:37.3964, lon:25.2674},
  {name:'Samos', aliases:[], lat:37.7548, lon:26.9778},
  {name:'Kos', aliases:[], lat:36.8915, lon:27.2877},
  {name:'Mytilene', aliases:['Lesbos'], lat:39.1070, lon:26.5553},
  {name:'Troja', aliases:['Troy','Troia'], lat:39.9575, lon:26.2389},
  {name:'Thessaloniki', aliases:['Saloniki'], lat:40.6401, lon:22.9444},
  {name:'Doggerbanken', aliases:['Dogger Bank'], lat:55.1, lon:2.5},
  {name:'London', aliases:[], lat:51.5072, lon:-0.1276},
  {name:'Amsterdam', aliases:[], lat:52.3676, lon:4.9041},
  {name:'Hamburg', aliases:[], lat:53.5511, lon:9.9937},
  {name:'Köpenhamn', aliases:['Copenhagen'], lat:55.6761, lon:12.5683},
  {name:'Paris', aliases:[], lat:48.8566, lon:2.3522},
  {name:'Stockholm', aliases:[], lat:59.3293, lon:18.0686},
  {name:'Sundaland', aliases:['Sunda Shelf','Sundasockeln'], lat:2.0, lon:107.0},
  {name:'Singapore', aliases:['Singapor'], lat:1.3521, lon:103.8198},
  {name:'Jakarta', aliases:['Batavia'], lat:-6.2088, lon:106.8456},
  {name:'Kuala Lumpur', aliases:['KL'], lat:3.1390, lon:101.6869},
  {name:'Borneo', aliases:['Kalimantan'], lat:0.9619, lon:114.5548},
  {name:'Sumatra', aliases:['Sumatera'], lat:-0.5897, lon:101.3431},
  {name:'Java', aliases:['Jawa'], lat:-7.6145, lon:110.7122},
  {name:'Natuna', aliases:['Natuna Islands','Natunaöarna'], lat:3.9, lon:108.2}
];
const geocoderEndpoint = 'https://nominatim.openstreetmap.org/search';

const translations = {
  en: {
    brandStatus: '— [Experimental, under development]',
    scenarioPlatform: 'Geospatial scenario platform',
    methodSources: 'Method & sources',
    headline: 'Read coastal change layer by layer.',
    intro: 'Compare sea-level change alone with a scenario where land motion, erosion and deposition also reshape terrain. Experimental, under development.',
    eyebrow: 'PALAEOCOAST · EUROPE · EXPERIMENTAL, UNDER DEVELOPMENT',
    regionGlobal: 'Global',
    regionSundaland: 'Sunda Shelf',
    globalYears: '26 ka',
    sundaTag: '2′ · Focus',
    zoomToSundaland: 'Sunda Shelf',
    inundationBadge: 'Inundation History',
    inundationIntervalLabel: 'Inundation interval',
    todayDepthLabel: 'Present depth / height',
    epochClassLabel: 'Model class at selected time',
    rslDriverLabel: 'Relative sea level (GIA)',
    dataSourceLabel: 'Data source',
    resolutionLabel: 'Resolution & time step',
    shelf80_100: 'Seabed 80–100 m depth (exploration filter)',
    hanebuth_cores: 'Hanebuth sediment cores (SO115)',
    modern_coastline: 'Modern coastline (reference)',
    regionEurope: 'Europe',
    overview: '5 km',
    aegean: 'Aegean Sea',
    ready: '600 m',
    nextRegion: '450 m',
    timeScenario: 'Time & scenario',
    scenario: 'Scenario',
    selectedTime: 'Selected time',
    older: 'Older',
    play: 'Play timeline',
    pause: 'Pause',
    comparison: 'Map view',
    reconstruction: 'Reconstruction',
    comparisonHelp: 'The reconstruction updates directly with time. Difference shows only where land motion, erosion or deposition changes the class compared with the same sea level on present terrain.',
    full: 'Landscape',
    seaOnly: 'Sea level',
    swipe: 'Swipe',
    difference: 'Difference from sea level only',
    seaModel: 'Control · sea level only',
    fullModel: 'Reconstruction · all processes',
    processLayers: 'Process layers',
    processTimeNote: 'Older dates show cumulative change in metres. At 0 BP the layers show process extent and assumed rate in mm/year.',
    recalculate: 'Advanced: recalculate model',
    recalcHint: 'This changes model assumptions, not layer visibility. Disable a process and recalculate the selected time locally.',
    rateWarning: 'Demo rates are synthetic and regionally generalised—not measured erosion or sedimentation rates.',
    landMotion: 'Land motion',
    erosion: 'Erosion',
    deposition: 'Deposition',
    calculate: 'Recalculate selected time',
    cellAnalysis: 'Cell analysis',
    clickPrompt: 'Click inside the selected model area to inspect a calculated cell.',
    todayTerrain: 'Present terrain',
    relativeHeightAnomaly: '+ relative height anomaly (land + sea)',
    laterUplift: '− later uplift / + later subsidence',
    laterErosion: '+ later erosion',
    laterDeposition: '− later deposition',
    reconstructedTerrain: '= reconstructed past terrain',
    seaSurface: 'Selected sea surface',
    heightMargin: 'Elevation margin',
    computedClass: 'Calculated class',
    simpleClass: 'Sea-only class',
    legend: 'Legend',
    resolutionQuality: 'Resolution & quality',
    basemapDetail: 'Basemap',
    basemapNote: 'Ocean relief (Esri GEBCO/NOAA)',
    modelCell: 'Model cell',
    terrainSource: 'Terrain source',
    resolutionWarning: 'Zoom enlarges cells but creates no new terrain information.',
    fitRegion: 'Zoom to analysis coverage',
    drawAoi: 'Draw analysis area',
    gotoCoordinates: 'Go to coordinates',
    methodTitle: 'What the model shows — and does not show',
    methodIntro: 'The model reconstructs geometric and geophysical palaeotopography. It does not date settlements or model physical sediment transport, waves, or ice-free conditions.',
    methodCalcHeading: 'Palaeotopography & Coastline Calculation',
    geoxReportLink: 'Read full scientific report & interactive principle overview on GeoX ↗',
    verifiedCandidates: 'Verified candidates for local refinement',
    datumWarning: 'These sources must not be merged without documented vertical-datum harmonisation. Finer resampling is not greater real accuracy.',
    opacity: 'Opacity',
    lacksRegional: 'Lacks regional data in this scenario.',
    iceUnavailableAtTime: 'No integrated ice-extent source matches this selected time. This does not by itself mean ice-free conditions.',
    land: 'Land',
    connectedSea: 'Connected sea',
    closedBasin: 'Closed basin',
    closedBasinsSeparate: 'Closed depressions are displayed with the separate layer.',
    noProcessDiff: 'No process difference',
    noDiffZeroBP: 'No difference at 0 BP',
    baselineDiffHint: 'The control scenario contains no landscape processes at any epoch.',
    zeroBPDiffHint: 'Cumulative landscape processes are zero at the reference baseline.',
    upliftSubsidence: 'Uplift / subsidence',
    warmUplift: 'Warm = uplift',
    blueSubsidence: 'Blue = subsidence',
    diffFromSeaOnly: 'Difference from sea level only',
    zeroBPNote: 'At 0 BP the scenario shows assumed rate, not cumulative change or observations.',
    fixedSymbolNote: 'Fixed symbol scale across timeline. Symbols are regular samples from the 600 m grid; faint surface shows variation between them.',
    emptyLayerZeroNote: '0 m: there is no subsequent time interval from 0 BP to modern datum.',
    deltaEffect: 'Landscape process effect',
    changedCells: 'changed cells',
    modelGrid: 'Model grid',
    surface: 'Continuous surface',
    markers: 'Sample markers',
    both: 'Both',
    off: 'Off',
    searchPlaceholder: 'Search place or lat, lon',
    searching: 'Searching for place…',
    noPlaceFound: 'No place found within the current analysis area.',
    outsideCoverage: 'is outside current analysis coverage.',
    waitSearch: 'Please wait a second before next search.',
    geocoderDown: 'Place search unavailable right now.',
    searchAttribution: 'Search data © OpenStreetMap',
    close: 'Close',
    mobileLayers: 'Layers',
    mobileComparison: 'Compare',
    mobileAnalysis: 'Analysis',
    cellSplitRequiresApi: 'Cell breakdown requires local Python server. Static map still displays all precomputed layers.',
    landMotionDisplay: 'Land motion display',
    reconstructionTooltip: 'Sea level and all active landscape processes',
    differenceTooltip: 'Cells that change classification when landscape processes are included',
    calcStatusPresent: '0 BP is the reference baseline: cumulative change is 0 m; map layers show assumed scenario rates.',
    calcStatusStatic: 'Static demo: precomputed results work, but custom recalculation requires Python server.',
    calcStatusDirty: 'Modified assumptions are ready to compute for selected epoch.',
    calcStatusDefault: 'Disable a process if you wish to run an advanced local recalculation.',
    modelControlsAria: 'Model controls',
    analysisRegionsAria: 'Analysis regions',
    timelineAria: 'Timeline',
    mapToolsAria: 'Map tools',
    cellInfoAria: 'Cell information',
    navigableMapAria: 'Navigable map',
    searchAria: 'Search',
    closeAria: 'Close',
    mapViewAria: 'Map view'
  },
  sv: {
    brandStatus: '— [Experimentell, under utveckling]',
    methodTitle: 'Vad modellen visar — och inte visar',
    methodIntro: 'Modellen rekonstruerar geometriska och geofysiska forntida kuster. Den daterar inte bosättningar och modellerar inte vågor, erosionstransport eller lokal isfrihet.',
    methodCalcHeading: 'Beräkning av forntida markyta & kustlinje',
    geoxReportLink: 'Läs fullständig vetenskaplig rapport & interaktiv principskiss på GeoX ↗',
    verifiedCandidates: 'Verifierade kandidater för lokal förfining',
    datumWarning: 'Dessa underlag får inte fogas ihop utan dokumenterad vertikal datumharmonisering. Finare omprovtagning är inte högre faktisk noggrannhet.',
    regionGlobal: 'Globalt',
    regionSundaland: 'Sundaland',
    globalYears: '26 ka',
    sundaTag: '2′ · Fokus',
    zoomToSundaland: 'Sundaland',
    inundationBadge: 'Översvämningshistorik',
    inundationIntervalLabel: 'Översvämningsintervall',
    todayDepthLabel: 'Dagens djup / höjd',
    epochClassLabel: 'Modellens klass vid vald tid',
    rslDriverLabel: 'Relativ havsnivå (GIA)',
    dataSourceLabel: 'Datakälla',
    resolutionLabel: 'Upplösning & tidssteg',
    shelf80_100: 'Havsbotten 80–100 m djup (utforskningsfilter)',
    hanebuth_cores: 'Hanebuths sedimentkärnor (SO115)',
    modern_coastline: 'Dagens kustlinje (referens)',
    regionEurope: 'Europa',
    overview: '5 km',
    aegean: 'Egeiska havet',
    ready: '600 m',
    nextRegion: '450 m',
    timeScenario: 'Tid & scenario',
    scenario: 'Scenario',
    selectedTime: 'Vald tid',
    older: 'Äldre',
    play: 'Spela tidsserie',
    pause: 'Pausa',
    comparison: 'Jämförelse',
    reconstruction: 'Rekonstruktion',
    difference: 'Skillnad mot bara havsnivå',
    seaModel: 'Kontroll · bara havsnivå',
    fullModel: 'Rekonstruktion · alla processer',
    processLayers: 'Processlager',
    processTimeNote: 'Äldre tider visar kumulativ förändring i meter. Vid 0 BP visas processområde och antagen hastighet i mm/år.',
    recalculate: 'Avancerat: räkna om modell',
    recalcHint: 'Detta ändrar modellens antaganden, inte vilka lager som syns. Stäng av en process och räkna om den valda tidpunkten lokalt.',
    rateWarning: 'Demots hastigheter är syntetiska och regionalt generaliserade – inte uppmätta erosions- eller sedimentationshastigheter.',
    landMotion: 'Landrörelse',
    erosion: 'Erosion',
    deposition: 'Sedimentation',
    calculate: 'Räkna om vald tid',
    cellAnalysis: 'Cellanalys',
    clickPrompt: 'Klicka inom valt modellområde för att läsa den beräknade cellen.',
    todayTerrain: 'Dagens markhöjd',
    relativeHeightAnomaly: '+ relativhöjdsanomali (land + hav)',
    laterUplift: '− senare landhöjning / + landsänkning',
    laterErosion: '+ senare erosion',
    laterDeposition: '− senare sedimentpålagring',
    reconstructedTerrain: '= rekonstruerad äldre markhöjd',
    seaSurface: 'Vald havsyta',
    heightMargin: 'Höjdmarginal',
    computedClass: 'Beräknad klass',
    simpleClass: 'Klass endast hav',
    legend: 'Teckenförklaring',
    resolutionQuality: 'Upplösning & kvalitet',
    basemapDetail: 'Bakgrundskarta',
    basemapNote: 'Havsbottenrelief (Esri GEBCO/NOAA)',
    modelCell: 'Modellcell',
    terrainSource: 'Terrängunderlag',
    resolutionWarning: 'Zoom visar cellerna större men skapar ingen ny terränginformation.',
    opacity: 'Opacitet',
    lacksRegional: 'Saknar regionalt underlag i detta scenario.',
    iceUnavailableAtTime: 'Ingen integrerad isutbredningskälla matchar den valda tiden. Det betyder inte i sig att området var isfritt.',
    land: 'Land',
    connectedSea: 'Hav med kontakt',
    closedBasin: 'Sluten sänka',
    closedBasinsSeparate: 'Slutna sänkor visas med det separata lagret.',
    noProcessDiff: 'Ingen processkillnad',
    noDiffZeroBP: 'Ingen skillnad vid 0 BP',
    baselineDiffHint: 'Kontrollen innehåller inga separata landskapsprocesser, oavsett vald tid.',
    zeroBPDiffHint: 'De kumulativa landskapsprocesserna är noll i referensläget.',
    upliftSubsidence: 'Landhöjning / landsänkning',
    warmUplift: 'Varm = landhöjning',
    blueSubsidence: 'Blå = landsänkning',
    diffFromSeaOnly: 'Skillnad mot bara havsnivå',
    zeroBPNote: 'Vid 0 BP visas scenariots antagna hastighet, inte kumulativ förändring eller mätdata.',
    fixedSymbolNote: 'Fast symbolskala för hela tidsserien. Symbolerna är regelbundna stickprov ur 600-metersgridden; den svaga ytan visar variationen mellan dem.',
    emptyLayerZeroNote: '0 m: det finns inget senare tidsintervall från 0 BP till referensläget.',
    deltaEffect: 'Landskapsprocessernas effekt',
    changedCells: 'ändrade celler',
    modelGrid: 'Modellgrid',
    surface: 'Sammanhängande yta',
    markers: 'Stickprovsmarkörer',
    both: 'Båda',
    off: 'Av',
    searchPlaceholder: 'Sök ort eller lat, lon',
    searching: 'Söker efter plats…',
    noPlaceFound: 'Ingen plats hittades inom det valda analysområdet.',
    outsideCoverage: 'ligger utanför nuvarande analystäckning.',
    waitSearch: 'Vänta en sekund innan nästa sökning.',
    geocoderDown: 'Ortsökningen svarar inte just nu.',
    searchAttribution: 'Sökdata © OpenStreetMap',
    close: 'Stäng',
    mobileLayers: 'Lager',
    mobileComparison: 'Jämför',
    mobileAnalysis: 'Analys',
    cellSplitRequiresApi: 'Celluppdelning kräver den lokala Pythonservern. Den statiska kartan visar fortfarande alla färdigberäknade lager.',
    landMotionDisplay: 'Visning av landrörelse',
    reconstructionTooltip: 'Havsnivå och alla aktiva landskapsprocesser',
    differenceTooltip: 'Celler som får annan klass när landskapsprocesserna räknas med',
    calcStatusPresent: '0 BP är referensläget: kumulativ förändring är 0 m; kartlagren visar i stället scenariots antagna hastigheter.',
    calcStatusStatic: 'Statisk demo: färdiga resultat fungerar, men egen beräkning kräver Pythonservern.',
    calcStatusDirty: 'Ändrade antaganden är redo att beräknas för vald tid.',
    calcStatusDefault: 'Stäng av en process om du vill göra en avancerad lokal omberäkning.',
    modelControlsAria: 'Modellkontroller',
    analysisRegionsAria: 'Analysområden',
    timelineAria: 'Tidslinje',
    mapToolsAria: 'Kartverktyg',
    cellInfoAria: 'Cellinformation',
    navigableMapAria: 'Navigerbar karta',
    searchAria: 'Sök',
    closeAria: 'Stäng',
    mapViewAria: 'Kartvisning'
  }
};

const scenarioUi = {
  en: {
    global_degroeve: { name: 'PalaeoCoast Global · De Groeve (2022)', status: 'GLOBAL PALAEODROWNING: 26,000 BP to present at 500-year steps from De Groeve et al. (2022) with GEBCO 2021 and SELEN4 GIA RSL. Click any cell to inspect inundation timing.' },
    sundaland_degroeve: { name: 'Sundaland deep dive (Sunda Shelf)', status: 'SUNDA SHELF: 2 arcminute bathymetry, 80–100 m depth filter, and Hanebuth (2000) SO115 sediment cores showing the North Sunda River and Meltwater Pulse 1A.' },
    baseline: { name: 'Sea level only · control', status: 'CONTROL: present terrain and illustrative sea level. No separate land motion, erosion or deposition.' },
    spatial_scenario: { name: 'Sea level + landscape', status: 'HYPOTHETICAL TEST: synthetic land motion, erosion and deposition—not measurements.' },
    europe_overview: { name: 'Europe overview (5 km)', status: 'ILLUSTRATIVE OVERVIEW: present terrain with a manually selected sea-level curve; no ICE-6G_C correction. DATED-1 ice extent is a separate overlay.' },
    doggerland_overview: { name: 'Doggerland regional (450 m)', status: 'REGIONAL: 450 m bathymetry and prehistoric landscape reconstruction.' },
    aegean_ice6g_c: { name: 'Aegean ICE-6G_C', status: 'SCIENTIFIC MODEL: combined change in ground height relative to past sea level affects the coastline calculation. This is not pure land uplift.' },
    europe_ice6g_c: { name: 'Europe ICE-6G_C', status: 'SCIENTIFIC MODEL: ICE-6G_C relative land–sea change affects terrain and coastline; it is not pure uplift or an ice outline. DATED-1 separately displays ice extent.' },
    doggerland_ice6g_c: { name: 'Doggerland ICE-6G_C', status: 'SCIENTIFIC MODEL: combined change in ground height relative to past sea level affects the coastline calculation. This is not pure land uplift.' }
  },
  sv: {
    global_degroeve: { name: 'PalaeoCoast Global · De Groeve (2022)', status: 'GLOBAL ÖVERSVÄMNING: 26 000 BP till nutid med 500-års tidssteg från De Groeve m.fl. (2022), GEBCO 2021 och SELEN4 GIA. Klicka på valfri cell för översvämningsintervall.' },
    sundaland_degroeve: { name: 'Sundaland fördjupning (Sundasockeln)', status: 'SUNDASOCKELN: 2 bågminuters batymetri, 80–100 m djupfilter och Hanebuths (2000) SO115-sedimentkärnor längs Nord-Sundafloden och Meltwater Pulse 1A.' },
    baseline: { name: 'Bara havsnivå · kontroll', status: 'KONTROLL: dagens terräng och illustrativ havsnivå. Ingen separat landrörelse, erosion eller sedimentpålagring.' },
    spatial_scenario: { name: 'Havsnivå + landskap', status: 'HYPOTETISKT TEST: syntetisk landrörelse, erosion och sedimentpålagring – inte mätningar.' },
    europe_overview: { name: 'Europa översikt (5 km)', status: 'ILLUSTRATIV ÖVERSIKT: dagens terräng med manuellt vald havsnivåkurva; ingen ICE-6G_C-korrigering. DATED-1:s isutbredning är ett separat visningslager.' },
    doggerland_overview: { name: 'Doggerland regional (450 m)', status: 'REGIONAL: 450 m batymetri och forntida landskapsrekonstruktion.' },
    aegean_ice6g_c: { name: 'Egeiska havet ICE-6G_C', status: 'VETENSKAPLIG MODELL: kombinerad förändring av markhöjd relativt dåtidens hav påverkar kustberäkningen. Detta är inte ren landhöjning.' },
    europe_ice6g_c: { name: 'Europa ICE-6G_C', status: 'VETENSKAPLIG MODELL: ICE-6G_C:s relativa land–hav-förändring påverkar terräng och kust. Det är varken ren landhöjning eller en isgräns; DATED-1 visar isutbredningen separat.' },
    doggerland_ice6g_c: { name: 'Doggerland ICE-6G_C', status: 'VETENSKAPLIG MODELL: kombinerad förändring av markhöjd relativt dåtidens hav påverkar kustberäkningen. Detta är inte ren landhöjning.' }
  }
};

const processLabels = {
  en: {
    paleo_elevation: 'Terrain relief · background',
    terrain_change: 'Reconstructed minus modern elevation',
    relative_height_anomaly: 'Relative sea-surface / land anomaly (GIA)',
    coastline: 'Reconstructed coastline',
    sensitivity: 'Sensitivity margin (±5 m)',
    basins: 'Enclosed basins',
    land_motion: 'Assumed land motion after selected date → 1950',
    erosion: 'Assumed erosion after selected date → 1950',
    deposition: 'Assumed deposition after selected date → 1950',
    ice_extent: 'Ice sheet extent (DATED-1)',
    palaeodrainage: 'Palaeodrainage channels (EMODnet)',
    shelf_80_100: 'Seabed 80–100 m depth (exploration filter)',
    hanebuth_cores: 'Hanebuth sediment cores (SO115)',
    modern_coastline: 'Modern coastline (reference)'
  },
  sv: {
    paleo_elevation: 'Terrängrelief · bakgrund',
    terrain_change: 'Rekonstruerad minus dagens höjd',
    relative_height_anomaly: 'Markhöjd relativt samtidens hav (GIA)',
    coastline: 'Rekonstruerad kust',
    sensitivity: 'Känsliga områden (±5 m)',
    basins: 'Slutna sänkor',
    land_motion: 'Antagen landrörelse efter vald tid → 1950',
    erosion: 'Antagen erosion efter vald tid → 1950',
    deposition: 'Antagen sedimentpålagring efter vald tid → 1950',
    ice_extent: 'Isutbredning (DATED-1)',
    palaeodrainage: 'Fornfloddalar / kanaler (EMODnet)',
    shelf_80_100: 'Havsbotten 80–100 m djup (utforskningsfilter)',
    hanebuth_cores: 'Hanebuths sedimentkärnor (SO115)',
    modern_coastline: 'Dagens kustlinje (referens)'
  }
};

const rateLabels = {
  en: {
    paleo_elevation: 'Terrain relief · background',
    terrain_change: 'Reconstructed minus modern elevation',
    relative_height_anomaly: 'Relative sea-surface / land anomaly (GIA)',
    coastline: 'Reconstructed coastline',
    sensitivity: 'Sensitivity margin (±5 m)',
    basins: 'Enclosed basins',
    land_motion: 'Assumed land motion at 0 BP',
    erosion: 'Assumed erosion at 0 BP',
    deposition: 'Assumed deposition at 0 BP',
    ice_extent: 'Ice sheet extent (DATED-1)',
    palaeodrainage: 'Palaeodrainage channels (EMODnet)',
    bathymetric_relief: 'Bathymetric relief (seabed & channels)'
  },
  sv: {
    paleo_elevation: 'Terrängrelief · bakgrund',
    terrain_change: 'Rekonstruerad minus dagens höjd',
    relative_height_anomaly: 'Markhöjd relativt samtidens hav (GIA)',
    coastline: 'Rekonstruerad kust',
    sensitivity: 'Känsliga områden (±5 m)',
    basins: 'Slutna sänkor',
    land_motion: 'Antagen landrörelse vid 0 BP',
    erosion: 'Antagen erosion vid 0 BP',
    deposition: 'Antagen sedimentpålagring vid 0 BP',
    ice_extent: 'Isutbredning (DATED-1)',
    palaeodrainage: 'Fornfloddalar / kanaler (EMODnet)',
    bathymetric_relief: 'Batymetrisk relief (havsbotten & kanaler)'
  }
};

const layerDescriptions = {
  en: {
    paleo_elevation: 'Reconstructed elevation with epoch terrain shading. Sea level defines inundation; landscape processes alter topography.',
    terrain_change: 'Reconstructed elevation minus present elevation (m). Shows cumulative sum of land motion, erosion and deposition.',
    relative_height_anomaly: 'ICE-6G_C ground elevation anomaly relative to contemporaneous sea level compared to 0 ka. Combines crustal and sea-surface effects.',
    coastline: 'Boundary between computed land and hydraulically connected sea.',
    sensitivity: "Cells whose classification changes within the model's illustrative ±5 m elevation tolerance.",
    basins: 'Depressions below sea level lacking a topological open-sea connection.',
    land_motion: 'Cumulative assumed crustal movement to 1950. Warm pluses = uplift, blue = subsidence; symbols are grid samples.',
    erosion: 'Cumulative assumed material stripped away after selected epoch.',
    deposition: 'Cumulative assumed sediment accumulated after selected epoch.',
    ice_extent: 'Empirical ice sheet margin documented for this epoch. Absence of layer does not imply ice-free conditions.',
    palaeodrainage: 'Mapped palaeochannels from EMODnet Geology feature inventory.',
    shelf_80_100: 'Modern seabed 80–100 m below sea level (terrace flooded rapidly during Meltwater Pulse 1A).',
    hanebuth_cores: 'Marine sediment cores from the ancient North Sunda River valley (Hanebuth 2000, PANGAEA, CC BY 3.0).',
    bathymetric_relief: 'High-relief seabed shading from GEBCO highlighting submerged palaeoriver valleys, submarine canyons and shelf sills.',
    modern_coastline: 'Present-day coastline displayed simultaneously with modeled palaeocoastline.'
  },
  sv: {
    paleo_elevation: 'Rekonstruerad höjd med tidsberoende terrängskuggning. Havsnivån avgör vad som översvämmas; landskapsprocesserna ändrar själva höjden.',
    terrain_change: 'Rekonstruerad höjd minus dagens höjd, i meter. Visar bidraget från landrörelse, erosion och sedimentpålagring.',
    relative_height_anomaly: 'ICE-6G_C-markhöjd relativt samtidens hav jämfört med 0 ka. Innehåller både land- och havsyteeffekter och är inte ren landhöjning.',
    coastline: 'Gränsen mellan beräknat land och hav med havskontakt.',
    sensitivity: 'Celler vars klass kan ändras inom modellens illustrativa höjdmarginal.',
    basins: 'Terräng under havsytan utan beräknad kontakt med öppet hav.',
    land_motion: 'Kumulativ antagen rörelse till 1950. Varma plus visar höjning och blå plus visar sänkning; symbolerna är stickprov ur modellgridden.',
    erosion: 'Kumulativ antagen höjd som eroderats bort efter vald äldre tid.',
    deposition: 'Kumulativ antagen sedimenthöjd som lagrats efter vald äldre tid.',
    ice_extent: 'Källbelagd empirisk isutbredning för just detta tidssteg. Saknat lager betyder inte automatiskt isfritt.',
    palaeodrainage: 'Kartlagda palaeokanaler från EMODnet Geology. Inventariet är inte en samtidig eller komplett flodrekonstruktion.',
    shelf_80_100: 'Dagens havsbotten på 80–100 m djup (terrass översvämmad snabbt under Meltwater Pulse 1A).',
    hanebuth_cores: 'Marina sedimentkärnor längs forntida Nord-Sundafloden (Hanebuth 2000, PANGAEA, CC BY 3.0).',
    bathymetric_relief: 'Högreliefskuggning av havsbotten från GEBCO som framhäver dränkta forntida floddalar, undervattensraviner och trösklar.',
    modern_coastline: 'Dagens kustlinje visad samtidigt med den modellerade äldre kustlinjen.'
  }
};

const rateDescriptions = {
  en: {
    land_motion: 'Assumed land motion rate at 0 BP (1950), in mm/yr—not observational data.',
    erosion: 'Area where scenario assumes erosion at 0 BP (1950), shown as mm/yr—not observational data.',
    deposition: 'Area where scenario assumes deposition at 0 BP (1950), shown as mm/yr—not observational data.'
  },
  sv: {
    land_motion: 'Antagen landrörelsehastighet vid referensläget 0 BP (1950), i mm/år – inte mätdata.',
    erosion: 'Område där scenariot antar erosion vid 0 BP (1950), visat som mm/år – inte mätdata.',
    deposition: 'Område där scenariot antar sedimentpålagring vid 0 BP (1950), visat som mm/år – inte mätdata.'
  }
};

document.querySelectorAll('[data-i18n]').forEach(el => el.dataset.sv = el.textContent);
document.querySelectorAll('[data-i18n-title]').forEach(el => el.dataset.svTitle = el.title);
document.querySelectorAll('[data-i18n-aria]').forEach(el => el.dataset.svAria = el.getAttribute('aria-label'));

const sourceResolutionTranslations = {
  en: {
    'GEBCO 2020 · cirka 30 bågsekunder (ungefär 740 × 925 m här)': 'GEBCO 2020 · approx. 30 arcsec (~740 × 925 m here)',
    'GEBCO 2020 cirka 30 bågsekunder; ICE-6G_C-korrektionens faktiska upplösning är 1 grad': 'GEBCO 2020 ~30 arcsec; ICE-6G_C native resolution 1°',
    'GEBCO 2020 · cirka 1 bågminut i denna Europaöversikt': 'GEBCO 2020 · approx. 1 arcmin in European overview',
    'GEBCO 2020 cirka 1 bågminut; ICE-6G_C-korrektionens faktiska upplösning är 1 grad': 'GEBCO 2020 ~1 arcmin; ICE-6G_C native resolution 1°',
    'EMODnet DTM 2024 · 1/4 bågminut i denna export (cirka 270 × 460 m); modellcell 450 m': 'EMODnet DTM 2024 · 1/4 arcmin export (~270 × 460 m); model cell 450 m',
    'EMODnet-export cirka 270 × 460 m; ICE-6G_C-korrektionens faktiska upplösning är 1 grad': 'EMODnet export ~270 × 460 m; ICE-6G_C native resolution 1°',
    'De Groeve et al. (2022) 6 bågminuters översikt (~11 km)': 'De Groeve et al. (2022) 6-arcmin global overview (~11 km)',
    'GEBCO 2021 2 bågminuter (~3,7 km vid ekvatorn)': 'GEBCO 2021 2 arcmin (~3.7 km at equator)',
    'Globalt grid · 6 bågminuter översikt / 2 bågminuter analys': 'Global grid · 6 arcmin overview / 2 arcmin focus',
    'Modellgrid · 2 bågminuter (~3.7 km)': 'Model grid · 2 arcmin (~3.7 km)'
  }
};

function formatSourceResolution(val) {
  if (state.lang === 'en' && val && sourceResolutionTranslations.en[val]) return sourceResolutionTranslations.en[val];
  return val;
}

function baseLayerTitle(mode) {
  if (state.lang === 'en') {
    if (mode === 'difference') return 'Difference from sea level only';
    if (mode === 'sea') return 'Sea level only';
    return 'Full landscape reconstruction';
  }
  if (mode === 'difference') return 'Skillnad mot bara havsnivå';
  if (mode === 'sea') return 'Enbart havsnivå';
  return 'Hela landskapsscenariot';
}

function formatUnits(units) {
  if (state.lang !== 'en' || !units) return units;
  const unitMap = {
    'klass': 'class',
    'ändrad klass': 'changed class',
    'rasterkant': 'raster edge',
    'klassändring inom testintervall': 'class change within test interval',
    'klass 3': 'class 3',
    'm': 'm',
    'meter': 'metres',
    'mm/år': 'mm/yr',
    'polygon': 'vector'
  };
  return unitMap[units] || units;
}

function layerDetail(name, info) {
  if (state.lang === 'en') {
    if (name === 'ice_extent') return 'DATED-1 most credible extent with published minimum and maximum margins (CC BY 3.0).';
    if (name === 'palaeodrainage') return 'Mapped palaeochannels from EMODnet Geology. Inventory is not a contemporaneous or complete river network.';
    return layerDescriptions.en[name] || info?.detail || '';
  }
  return info?.detail || layerDescriptions.sv[name] || '';
}

const map = L.map('map', {
  zoomControl: false,
  minZoom: 1,
  maxZoom: 14,
  zoomSnap: .25,
  zoomDelta: .25,
  wheelPxPerZoomLevel: 90,
  worldCopyJump: false,
  maxBoundsViscosity: 0.5
}).setView([37.6, 25.4], 6);
L.control.zoom({position: 'bottomright'}).addTo(map);
L.control.scale({imperial: false, position: 'bottomleft'}).addTo(map);

const basemaps = {
  ocean: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}', {
    maxNativeZoom: 10,
    maxZoom: 14,
    noWrap: true,
    attribution: '© Esri, GEBCO, NOAA'
  }),
  shaded: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}', {
    maxNativeZoom: 10,
    maxZoom: 14,
    noWrap: true,
    attribution: '© Esri'
  })
};
const basemapMeta = {
  ocean: { sv: 'Havsbottenrelief (Esri GEBCO/NOAA)', en: 'Ocean relief (Esri GEBCO/NOAA)' },
  shaded: { sv: 'Terrängrelief utan etiketter (Esri)', en: 'Shaded Relief, no labels (Esri)' }
};
let savedBasemap = 'ocean';
try { savedBasemap = localStorage.getItem('palaeocoast_basemap') || 'ocean'; } catch {}
if (!basemaps[savedBasemap]) savedBasemap = 'ocean';
let currentBasemap = basemaps[savedBasemap];
currentBasemap.addTo(map);

function updateBasemapQualityLabel() {
  const key = $('basemapSelect')?.value || savedBasemap || 'ocean';
  const entry = basemapMeta[key] || basemapMeta.ocean;
  setText('qualityBasemap', entry[state.lang] || entry.sv);
}

function setBasemap(key) {
  if (!basemaps[key]) return;
  if (basemaps[key] !== currentBasemap) {
    map.removeLayer(currentBasemap);
    currentBasemap = basemaps[key];
    currentBasemap.addTo(map);
    currentBasemap.bringToBack();
  }
  if ($('basemapSelect')) $('basemapSelect').value = key;
  updateBasemapQualityLabel();
  try { localStorage.setItem('palaeocoast_basemap', key); } catch {}
}
if ($('basemapSelect')) {
  $('basemapSelect').value = savedBasemap;
  $('basemapSelect').onchange = (e) => setBasemap(e.target.value);
}
updateBasemapQualityLabel();

map.createPane('terrain'); map.getPane('terrain').style.zIndex = 405;
map.createPane('resultA'); map.getPane('resultA').style.zIndex = 410;
map.createPane('resultB'); map.getPane('resultB').style.zIndex = 420;
map.createPane('relief'); map.getPane('relief').style.zIndex = 425;
map.createPane('masks'); map.getPane('masks').style.zIndex = 426;
map.createPane('geodata'); map.getPane('geodata').style.zIndex = 430;
map.createPane('process'); map.getPane('process').style.zIndex = 430;
map.createPane('coastlines'); map.getPane('coastlines').style.zIndex = 435;
map.createPane('markers'); map.getPane('markers').style.zIndex = 440;

function paneForLayer(name) {
  if (name === 'paleo_elevation') return 'terrain';
  if (name === 'bathymetric_relief') return 'relief';
  if (name === 'coastline' || name === 'modern_coastline') return 'coastlines';
  if (name === 'shelf_80_100' || name === 'basins' || name === 'sensitivity' || name === 'class_difference') return 'masks';
  if (name === 'hanebuth_cores' || name === 'land_motion_symbols') return 'markers';
  return 'geodata';
}

function t(key) {
  return translations[state.lang]?.[key] || translations.sv?.[key] || document.querySelector(`[data-i18n="${key}"]`)?.dataset.sv || key;
}
function currentScenario() { return state.catalog.scenarios.find(s => s.id === $('scenario').value); }
function currentFrame() { return currentScenario().frames[+$('time').value]; }
function setText(id, value) { const el = $(id); if (el) el.textContent = value; }

const mobileMedia = window.matchMedia('(max-width: 900px)');
const mobilePanelOrigins = new Map();
let activeMobilePanel = null;
let activeMobileTrigger = null;

function syncMobileControls() {
  if (!state.catalog) return;
  const desktopScenario = $('scenario'), mobileScenario = $('mobileScenario');
  if (mobileScenario && desktopScenario) {
    mobileScenario.innerHTML = desktopScenario.innerHTML;
    mobileScenario.value = desktopScenario.value;
  }
  const desktopTime = $('time'), mobileTime = $('mobileTime');
  if (mobileTime && desktopTime) {
    mobileTime.max = desktopTime.max;
    mobileTime.value = desktopTime.value;
  }
  setText('mobileAge', state.frame ? `${fmt.format(state.frame.age_bp)} BP` : '—');
  const mobilePlay = $('mobilePlay');
  if (mobilePlay) {
    mobilePlay.lastElementChild.textContent = state.timer ? t('pause') : t('play');
    mobilePlay.firstElementChild.textContent = state.timer ? 'Ⅱ' : '▶';
  }
}

function closeMobileSheet({restoreFocus = false} = {}) {
  if (!activeMobilePanel) return;
  const target = $(activeMobilePanel), origin = mobilePanelOrigins.get(activeMobilePanel);
  if (target && origin) {
    target.classList.remove('in-mobile-sheet');
    if (origin.next && origin.next.parentNode === origin.parent) origin.parent.insertBefore(target, origin.next);
    else origin.parent.append(target);
  }
  $('mobileSheet').hidden = true;
  $('mobileSheetBackdrop').hidden = true;
  document.body.classList.remove('mobile-sheet-open');
  document.querySelectorAll('[data-mobile-panel]').forEach(button => button.classList.remove('active'));
  const trigger = activeMobileTrigger;
  activeMobilePanel = null;
  activeMobileTrigger = null;
  if (restoreFocus) trigger?.focus();
}

function openMobileSheet(panelId, trigger = null) {
  if (!mobileMedia.matches) return;
  if (activeMobilePanel === panelId) { closeMobileSheet({restoreFocus: true}); return; }
  closeMobileSheet();
  const target = $(panelId);
  if (!target || target.hidden) return;
  mobilePanelOrigins.set(panelId, {parent: target.parentNode, next: target.nextSibling});
  $('mobileSheetContent').append(target);
  target.classList.add('in-mobile-sheet');
  setText('mobileSheetTitle', target.querySelector('h2')?.textContent || 'Panel');
  $('mobileSheet').hidden = false;
  $('mobileSheetBackdrop').hidden = false;
  document.body.classList.add('mobile-sheet-open');
  trigger?.classList.add('active');
  activeMobilePanel = panelId;
  activeMobileTrigger = trigger;
  $('closeMobileSheet').focus({preventScroll: true});
}

const rasterTransitions = new Map();

function tileCoordinateAvailable(tileRanges, coords) {
  if (!tileRanges) return true;
  const runs = tileRanges[String(coords.z)]?.[String(coords.y)];
  return Boolean(runs?.some(([start, end]) => coords.x >= start && coords.x <= end));
}

const SparseTileLayer = L.TileLayer.extend({
  createTile(coords, done) {
    if (tileCoordinateAvailable(this.options.tileRanges, coords)) {
      return L.TileLayer.prototype.createTile.call(this, coords, done);
    }
    const tile = document.createElement('img');
    tile.alt = '';
    tile.setAttribute('role', 'presentation');
    queueMicrotask(() => done(null, tile));
    return tile;
  },
});

function removeMapLayer(key) {
  const trans = rasterTransitions.get(key);
  if (trans) {
    if (trans.pending && map.hasLayer(trans.pending)) map.removeLayer(trans.pending);
    if (trans.current && map.hasLayer(trans.current)) map.removeLayer(trans.current);
    rasterTransitions.delete(key);
  }
  const layer = state.layers.get(key);
  if (layer) {
    if (map.hasLayer(layer)) map.removeLayer(layer);
    state.layers.delete(key);
  }
}

function clearAllMapLayers() {
  for (const [key, trans] of rasterTransitions) {
    if (trans.pending && map.hasLayer(trans.pending)) map.removeLayer(trans.pending);
    if (trans.current && map.hasLayer(trans.current)) map.removeLayer(trans.current);
  }
  rasterTransitions.clear();
  for (const [key, layer] of state.layers) {
    if (map.hasLayer(layer)) map.removeLayer(layer);
  }
  state.layers.clear();
}

function addImage(key, info, pane = 'process', opacity = .8) {
  if (!info || (!info.tiles && !info.url)) {
    removeMapLayer(key);
    return null;
  }
  const newSource = info.tiles || info.url;
  const isTile = Boolean(info.tiles);
  let trans = rasterTransitions.get(key);

  if (!trans) {
    trans = {current: null, currentSource: null, pending: null, pendingSource: null};
    rasterTransitions.set(key, trans);
  }

  if (trans.currentSource === newSource && trans.current && map.hasLayer(trans.current)) {
    if (trans.pending && map.hasLayer(trans.pending)) map.removeLayer(trans.pending);
    trans.pending = null;
    trans.pendingSource = null;
    trans.current.setOpacity(opacity);
    state.layers.set(key, trans.current);
    return trans.current;
  }

  if (trans.pendingSource === newSource && trans.pending && map.hasLayer(trans.pending)) {
    trans.pending.setOpacity(opacity);
    state.layers.set(key, trans.pending);
    return trans.pending;
  }

  const nextLayer = isTile
    ? new SparseTileLayer(info.tiles, {pane, opacity, interactive: false, noWrap: Boolean(info.bounds), bounds: info.bounds, minNativeZoom: info.min_native_zoom || 1, maxNativeZoom: info.max_native_zoom || 13, maxZoom: 16, tileRanges: info.tile_ranges, className: 'model-raster'})
    : L.imageOverlay(info.url.includes('?') ? info.url : `${info.url}?v=20261205_v4`, info.bounds, {pane, opacity, interactive: false, crossOrigin: false, className: 'model-raster'});

  if (trans.pending) {
    if (map.hasLayer(trans.pending)) map.removeLayer(trans.pending);
    trans.pending = null;
    trans.pendingSource = null;
  }

  if (!trans.current || !map.hasLayer(trans.current)) {
    nextLayer.addTo(map);
    trans.current = nextLayer;
    trans.currentSource = newSource;
    state.layers.set(key, nextLayer);
    return nextLayer;
  }

  trans.pending = nextLayer;
  trans.pendingSource = newSource;
  state.layers.set(key, nextLayer);
  nextLayer.addTo(map);

  const swapToNext = () => {
    if (trans.pending !== nextLayer) return;
    if (trans.current && map.hasLayer(trans.current)) {
      map.removeLayer(trans.current);
    }
    trans.current = nextLayer;
    trans.currentSource = newSource;
    trans.pending = null;
    trans.pendingSource = null;
  };

  if (isTile) {
    nextLayer.once('load', swapToNext);
  } else {
    const el = nextLayer.getElement();
    if (el && el.complete) {
      swapToNext();
    } else {
      nextLayer.once('load', swapToNext);
      nextLayer.once('error', () => {
        if (trans.pending !== nextLayer) return;
        if (map.hasLayer(nextLayer)) map.removeLayer(nextLayer);
        trans.pending = null;
        trans.pendingSource = null;
        if (trans.current) state.layers.set(key, trans.current);
      });
    }
  }

  return nextLayer;
}
const processRateLayers = {land_motion: 'uplift_rate', erosion: 'erosion_rate', deposition: 'deposition_rate'};
function processDisplay(name) {
  const vector = state.frame.vector_layers?.[name];
  if (vector) return {info: vector, key: name, isRate: false, isVector: true};
  const scenarioVector = state.scenario.frames.find(frame => frame.vector_layers?.[name])?.vector_layers?.[name];
  if (scenarioVector) return {info: {...scenarioVector, empty: true}, key: name, isRate: false, isVector: true};
  const cumulative = state.frame.layers[name], rateKey = processRateLayers[name], rate = rateKey ? state.frame.layers[rateKey] : null;
  if (state.frame.age_bp === 0 && rate && !rate.empty) return {info: rate, key: rateKey, isRate: true};
  return {info: cumulative, key: name, isRate: false, isVector: false};
}
function motionScale(layerKey = 'land_motion') {
  const max = Math.max(.001, ...state.scenario.frames.flatMap(frame => [Math.abs(frame.layers[layerKey]?.min || 0), Math.abs(frame.layers[layerKey]?.max || 0)]));
  return {max, low: max / 3, high: max * 2 / 3};
}
function motionLevel(value, layerKey) {
  const magnitude = Math.abs(value), scale = motionScale(layerKey);
  return magnitude >= scale.high ? 'high' : magnitude >= scale.low ? 'medium' : 'low';
}
function renderMotionSymbols(opacity = 1) {
  removeMapLayer('land_motion_symbols');
  const display = processDisplay('land_motion'), symbols = display.info?.symbols || [];
  if (!symbols.length) return;
  const maxAbs = Math.max(...symbols.map(symbol => Math.abs(symbol.value)), .001);
  const stride = map.getZoom() <= 5 ? 2 : 1;
  const group = L.layerGroup();
  symbols.forEach((symbol, index) => {
    if (index % stride) return;
    const positive = symbol.value > 0;
    const magnitude = Math.abs(symbol.value);
    const level = motionLevel(symbol.value, display.key);
    const size = Math.round(18 + Math.min(8, magnitude / maxAbs * 8));
    const glyph = '+';
    const valueSign = positive ? '+' : '−';
    const unit = display.isRate ? (state.lang === 'en' ? 'mm/yr' : 'mm/år') : 'm';
    const valueLabel = `${valueSign}${fmt.format(magnitude)} ${unit}`;
    const motionType = positive ? (state.lang === 'en' ? 'Uplift' : 'Landhöjning') : (state.lang === 'en' ? 'Subsidence' : 'Landsänkning');
    const subtitle = display.isRate ? (state.lang === 'en' ? 'Assumed rate at 0 BP' : 'Antagen hastighet vid 0 BP') : (state.lang === 'en' ? 'Cumulative land motion' : 'Kumulativ landrörelse');
    const explanation = display.isRate
      ? (state.lang === 'en' ? 'Scenario assumption at 1950 datum—not a measurement.' : 'Scenarioantagande vid referensläget 1950 – inte en mätning.')
      : (state.lang === 'en' ? 'Change from selected epoch to 1950.' : 'Förändring från vald äldre tid till 1950.');
    const magLabel = level === 'high' ? (state.lang === 'en' ? 'high' : 'stor') : level === 'medium' ? (state.lang === 'en' ? 'medium' : 'medelstor') : (state.lang === 'en' ? 'small' : 'liten');
    const icon = L.divIcon({
      className: 'motion-marker',
      iconSize: [size, size], iconAnchor: [size / 2, size / 2],
      html: `<span class="motion-symbol ${positive ? 'uplift' : 'subsidence'} level-${level}" style="--symbol-size:${size}px;opacity:${opacity}" aria-hidden="true">${glyph}</span>`
    });
    L.marker([symbol.lat, symbol.lon], {icon, pane: 'markers', keyboard: false})
      .bindPopup(`<div class="motion-popup"><span class="motion-popup-symbol ${positive ? 'uplift' : 'subsidence'} level-${level}">${glyph}</span><div><small>${subtitle}</small><strong>${motionType} · ${valueLabel}</strong><p>${explanation} · ${magLabel} ${state.lang === 'en' ? 'magnitude' : 'magnitud'}.</p></div></div>`)
      .addTo(group);
  });
  group.addTo(map); state.layers.set('land_motion_symbols', group);
}
function refreshMotionSymbols() {
  const settings = state.layerSettings.get('land_motion');
  if (settings?.enabled && !['surface', 'off'].includes(settings.visual) && !processDisplay('land_motion').info.empty) {
    renderMotionSymbols(settings.opacity);
  }
}
function renderResult() {
  const frame = state.frame;
  const isDeGroeve = ['global_degroeve', 'sundaland_degroeve'].includes(state.scenario.id);
  const baseOpacity = isDeGroeve ? .92 : .76;
  if (state.mode === 'full') {
    removeMapLayer('state_sea');
    removeMapLayer('class_difference');
    addImage('state_full', frame.layers.state_full, 'resultB', baseOpacity);
  } else if (state.mode === 'sea') {
    removeMapLayer('state_full');
    removeMapLayer('class_difference');
    addImage('state_sea', frame.layers.state_sea, 'resultA', baseOpacity);
  } else if (state.mode === 'difference') {
    removeMapLayer('state_sea');
    addImage('state_full', frame.layers.state_full, 'resultB', .48);
    if (frame.changed_cells > 0) addImage('class_difference', frame.layers.class_difference, 'masks', .98);
    else removeMapLayer('class_difference');
  }
}

function layerLabel(name, display = processDisplay(name)) {
  const lang = state.lang || 'sv';
  const labels = display.isRate ? rateLabels[lang] : processLabels[lang];
  return labels?.[name] || display.info?.title || name;
}
function layerDescription(name, display = processDisplay(name)) {
  const lang = state.lang || 'sv';
  const descs = display.isRate ? rateDescriptions[lang] : layerDescriptions[lang];
  return descs?.[name] || '';
}

const processNames = ['paleo_elevation', 'terrain_change', 'relative_height_anomaly', 'coastline', 'sensitivity', 'basins', 'land_motion', 'erosion', 'deposition'];
processNames.push('ice_extent', 'palaeodrainage', 'shelf_80_100', 'hanebuth_cores', 'modern_coastline', 'bathymetric_relief');

for (const name of processNames) state.layerSettings.set(name, {
  enabled: name === 'coastline' || name === 'paleo_elevation' || name === 'ice_extent' || name === 'shelf_80_100' || name === 'hanebuth_cores' || name === 'modern_coastline' || name === 'bathymetric_relief',
  opacity: name === 'coastline' || name === 'modern_coastline' ? 1 : name === 'paleo_elevation' || name === 'bathymetric_relief' ? 0.88 : name === 'shelf_80_100' ? 0.85 : 0.78,
  visual: name === 'land_motion' ? 'both' : null
});
const vectorCache = new Map();
function availableProcessNames() {
  return processNames.filter(name => state.frame.layers[name] || state.frame.vector_layers?.[name] || state.scenario.frames.some(frame => frame.vector_layers?.[name]));
}
function vectorStyle(name, opacity, feature = null) {
  if (name === 'ice_extent') {
    const extent = feature?.properties?.extent;
    if (extent === 'maximum') return {color: '#79adbf', weight: 1.4, opacity: opacity * .95, dashArray: '5 4', fillColor: '#dff2f7', fillOpacity: opacity * .03};
    if (extent === 'minimum') return {color: '#e6f7fa', weight: 1.3, opacity, fillColor: '#eefbff', fillOpacity: opacity * .07};
    return {color: '#9ed1df', weight: 1.7, opacity, fillColor: '#c8e9f1', fillOpacity: opacity * .22};
  }
  return {color: '#3aa6b7', weight: 2, opacity, fillOpacity: 0, dashArray: '6 4'};
}
async function addVector(name, info, opacity) {
  const url = info.url;
  if (!vectorCache.has(url)) vectorCache.set(url, fetch(url).then(response => { if (!response.ok) throw Error(`Kunde inte läsa ${url}`); return response.json(); }));
  try {
    const data = await vectorCache.get(url);
    if (state.frame.vector_layers?.[name]?.url !== url || !state.layerSettings.get(name)?.enabled) return;
    removeMapLayer(name);
    const isCores = name === 'hanebuth_cores';
    const layer = L.geoJSON(data, {
      pane: paneForLayer(name), interactive: true,
      style: feature => vectorStyle(name, opacity, feature),
      pointToLayer: (feature, latlng) => {
        return L.circleMarker(latlng, {
          radius: 7,
          fillColor: '#fa9a38',
          color: '#ffffff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.95
        });
      },
      onEachFeature: (feature, featureLayer) => {
        if (isCores) {
          const props = feature.properties || {};
          const isEn = state.lang === 'en';
          const title = props.name || 'Sediment core';
          const depth = props.depth_m !== undefined ? `${props.depth_m} m` : '—';
          const rec = props.recovery_m !== undefined ? `${props.recovery_m} m` : '—';
          const unit = props.unit || '—';
          const doi = props.doi || '10.1594/PANGAEA.869934';
          const popupContent = `
            <div class="core-popup">
              <h4>${title}</h4>
              <p class="core-tag">${isEn ? 'Sunda Shelf Sediment Core · SO115' : 'Sedimentkärna · Sundasockeln (SO115)'}</p>
              <table>
                <tr><th>${isEn ? 'Water depth' : 'Vattendjup'}</th><td class="core-val">${depth}</td></tr>
                <tr><th>${isEn ? 'Core recovery' : 'Kärnlängd'}</th><td class="core-val">${rec}</td></tr>
                <tr><th>${isEn ? 'Device' : 'Provtagare'}</th><td>${props.device || 'Gravity corer'}</td></tr>
                <tr><th>${isEn ? 'Facies / Unit' : 'Facies / Lager'}</th><td>${unit}</td></tr>
                <tr><th>${isEn ? 'Context' : 'Sammanhang'}</th><td>${isEn ? 'North Sunda River (MWP-1A)' : 'Nord-Sundafloden (MWP-1A)'}</td></tr>
              </table>
              <p class="core-note"><em>${isEn ? 'Modern bathymetry shows seabed shape. Sediment cores & seismics reveal what lies beneath.' : 'Dagens batymetri visar havsbottnens form. Sedimentkärnor och seismik behövs för att undersöka vad som ligger under den.'}</em></p>
              <p class="core-link"><a href="https://doi.org/${doi}" target="_blank" rel="noopener noreferrer">${isEn ? 'View in PANGAEA ↗' : 'Öppna data i PANGAEA ↗'}</a></p>
            </div>
          `;
          featureLayer.bindPopup(popupContent, {maxWidth: 320});
          return;
        }
        const extentLabels = state.lang === 'en'
          ? {maximum: 'Maximum published extent', most_credible: 'Most credible extent', minimum: 'Minimum published extent'}
          : {maximum: 'Största publicerade utbredning', most_credible: 'Mest trovärdig utbredning', minimum: 'Minsta publicerade utbredning'};
        const extent = extentLabels[feature.properties?.extent];
        featureLayer.bindPopup(`<b>${layerLabel(name)}</b>${extent ? `<small>${extent}</small>` : ''}<p>${layerDetail(name, info)}</p>`);
      },
    }).addTo(map);
    state.layers.set(name, layer);
  } catch (error) { showMapMessage(error.message); }
}
function setProcessOpacity(name, layer, opacity) {
  if (name === 'land_motion') { layer.setOpacity(opacity * .24); return; }
  if (state.frame.vector_layers?.[name]) { layer.setStyle(feature => vectorStyle(name, opacity, feature)); return; }
  layer.setOpacity(opacity);
}
function buildLayerControls() {
  $('layerControls').innerHTML = '';
  for (const name of availableProcessNames()) {
    const settings = state.layerSettings.get(name);
    const display = processDisplay(name), info = display.info;
    const description = info.empty ? (name === 'ice_extent' ? t('iceUnavailableAtTime') : t('lacksRegional')) : layerDescription(name, display);
    const row = document.createElement('div'); row.className = `layer-row layer-${name}${info.empty ? ' is-empty' : ''}`; row.title = description;
    const available = !info.empty;
    const visual = name === 'land_motion' ? '<span class="layer-glyphs"><i>+</i><i>+</i></span>' : `<span class="layer-swatch ${name}"></span>`;
    const motionMode = name === 'land_motion' ? `<select class="motion-display" aria-label="${t('landMotionDisplay')}"><option value="surface" ${settings.visual === 'surface' ? 'selected' : ''}>${t('surface')}</option><option value="markers" ${settings.visual === 'markers' ? 'selected' : ''}>${t('markers')}</option><option value="both" ${settings.visual === 'both' ? 'selected' : ''}>${t('both')}</option><option value="off" ${settings.visual === 'off' ? 'selected' : ''}>${t('off')}</option></select>` : '';
    row.innerHTML = `<input type="checkbox" data-layer="${name}" ${settings.enabled && available ? 'checked' : ''} ${available ? '' : 'disabled'}><div class="layer-copy"><label>${visual}<span>${layerLabel(name, display)}</span></label><small>${description}</small>${motionMode}</div><div class="opacity-control"><span>${t('opacity')}</span><input type="range" min="0" max="100" value="${Math.round(settings.opacity * 100)}" aria-label="${t('opacity')}" title="${t('opacity')} ${Math.round(settings.opacity * 100)} %" ${settings.enabled && available ? '' : 'disabled'}></div>`;
    const toggle = row.children[0], opacity = row.querySelector('input[type=range]');
    toggle.onchange = () => { settings.enabled = toggle.checked; opacity.disabled = !toggle.checked; toggleProcess(name, settings.enabled && available, settings.opacity); };
    opacity.oninput = () => {
      settings.opacity = +opacity.value / 100;
      opacity.title = `${t('opacity')} ${opacity.value} %`;
      const trans = rasterTransitions.get(name);
      if (trans) {
        if (trans.current && map.hasLayer(trans.current)) setProcessOpacity(name, trans.current, settings.opacity);
        if (trans.pending && map.hasLayer(trans.pending)) setProcessOpacity(name, trans.pending, settings.opacity);
      }
      const layer = state.layers.get(name);
      if (layer && layer !== trans?.current && layer !== trans?.pending) setProcessOpacity(name, layer, settings.opacity);
      if (name === 'land_motion' && !['surface', 'off'].includes(settings.visual)) renderMotionSymbols(settings.opacity);
    };
    const motionSelect = row.querySelector('.motion-display');
    if (motionSelect) motionSelect.onchange = () => { settings.visual = motionSelect.value; toggleProcess(name, settings.enabled && available, settings.opacity); };
    $('layerControls').append(row);
    if (settings.enabled && available) toggleProcess(name, true, settings.opacity);
    else removeMapLayer(name);
  }
}
function toggleProcess(name, on, opacity) {
  if (!on) {
    removeMapLayer(name);
    if (name === 'land_motion') removeMapLayer('land_motion_symbols');
  } else {
    const display = processDisplay(name);
    if (display.isVector) addVector(name, display.info, opacity);
    else if (name !== 'land_motion' || !['markers', 'off'].includes(state.layerSettings.get(name)?.visual)) {
      addImage(name, display.info, paneForLayer(name), name === 'land_motion' ? opacity * .24 : opacity);
    }
    if (name === 'land_motion' && !['surface', 'off'].includes(state.layerSettings.get(name)?.visual)) {
      renderMotionSymbols(opacity);
    }
  }
  updateLegend(name, on);
}
function renderLegendBlock(activeName) {
  const display = activeName ? processDisplay(activeName) : null;
  const info = display?.info || state.frame.layers[state.mode === 'difference' ? 'class_difference' : state.mode === 'sea' ? 'state_sea' : 'state_full'];
  if (!activeName && state.mode === 'difference' && state.frame.changed_cells === 0) {
    const baseline = state.scenario.id === 'baseline';
    return baseline ? `<b>${t('noProcessDiff')}</b><p class="hint">${t('baselineDiffHint')}</p>` : `<b>${t('noDiffZeroBP')}</b><p class="hint">${t('zeroBPDiffHint')}</p>`;
  }
  if (info.empty) {
    const title = activeName ? layerLabel(activeName, display) : baseLayerTitle(state.mode);
    return `<b>${title} · ${formatUnits(info.units)}</b><p class="hint">${t('emptyLayerZeroNote')}</p>`;
  }
  if (activeName === 'land_motion') {
    const scale = motionScale(display.key), low = fmt.format(scale.low), high = fmt.format(scale.high), max = fmt.format(scale.max);
    const to = state.lang === 'en' ? 'to' : 'till';
    return `<b>${t('upliftSubsidence')} · ${formatUnits(info.units)}</b><div class="motion-symbol-explanation"><span><i class="motion-key uplift level-medium">+</i> ${t('warmUplift')}</span><span><i class="motion-key subsidence level-medium">+</i> ${t('blueSubsidence')}</span></div><div class="motion-legend"><span class="motion-key subsidence level-high">+</span><small>−${max} ${to} −${high}</small><span class="motion-key subsidence level-medium">+</span><small>−${high} ${to} −${low}</small><span class="motion-key subsidence level-low">+</span><small>−${low} ${to} 0</small><span class="motion-key uplift level-low">+</span><small>0 ${to} +${low}</small><span class="motion-key uplift level-medium">+</span><small>+${low} ${to} +${high}</small><span class="motion-key uplift level-high">+</span><small>+${high} ${to} +${max}</small></div><div class="gradient" style="background:linear-gradient(90deg,#344b89,#9cadd3,#f3efe1,#e5a08f,#8f382e)"></div><p class="legend-note">${display.isRate ? t('zeroBPNote') : t('fixedSymbolNote')}</p>`;
  }
  if (info.kind === 'ice' || info.kind === 'drainage') {
    const title = layerLabel(activeName, display);
    const detail = layerDetail(activeName, info);
    if (info.kind === 'ice' && info.uncertainty) {
      const labels = state.lang === 'en'
        ? ['Maximum published extent', 'Most credible extent', 'Minimum published extent']
        : ['Största publicerade utbredning', 'Mest trovärdig utbredning', 'Minsta publicerade utbredning'];
      return `<b>${title}</b><div class="ice-uncertainty-legend"><span class="ice-key ice-max"></span><small>${labels[0]}</small><span class="ice-key ice-mc"></span><small>${labels[1]}</small><span class="ice-key ice-min"></span><small>${labels[2]}</small></div><p class="legend-note">${detail}</p>`;
    }
    const color = info.kind === 'ice' ? '#dff2f7' : '#3aa6b7';
    return `<div class="legend-row"><i class="swatch" style="background:${color};border:1px solid #307a8b"></i>${title}</div><p class="legend-note">${detail}</p>`;
  }
  if (info.kind === 'cores') {
    const title = layerLabel(activeName, display);
    return `<div class="legend-row"><i class="swatch" style="background:#fa9a38;border-radius:50%;border:2px solid #ffffff"></i>${title}</div>`;
  }
  if (info.kind === 'state') {
    return `<div class="legend-row"><i class="swatch" style="background:#d3c091"></i>${t('land')}</div><div class="legend-row"><i class="swatch" style="background:#155870"></i>${t('connectedSea')}</div><p class="legend-note">${t('closedBasinsSeparate')}</p>`;
  }
  if (['diverging', 'positive', 'terrain', 'relief'].includes(info.kind)) {
    const gradients = {paleo_elevation: 'linear-gradient(90deg,#10384b,#4f93a0,#d9c89e,#8da672,#8a725e,#e8e3d8)', bathymetric_relief: 'linear-gradient(90deg,#041024,#10446c,#2c7394,#4bb0b9,#90d9cf)', terrain_change: 'linear-gradient(90deg,#4a63a8,#f3efe1,#cb5b3e)', erosion: 'linear-gradient(90deg,#fff4d5,#d04d2e)', deposition: 'linear-gradient(90deg,#eef5c6,#30896f)', land_motion: 'linear-gradient(90deg,#4a63a8,#f3efe1,#cb5b3e)'};
    const title = activeName ? layerLabel(activeName, display) : baseLayerTitle(state.mode);
    const minVal = info.kind === 'relief' ? '-5000 m' : (info.min ?? '');
    const maxVal = info.kind === 'relief' ? '0 m' : (info.max ?? '');
    return `<b>${title} · ${formatUnits(info.units)}</b><div class="gradient" style="background:${gradients[activeName] || 'linear-gradient(90deg,#133d59,#d8c89a,#6d5139)'}"></div><div class="legend-scale"><span>${minVal}</span><span>${info.kind === 'diverging' ? '0' : ''}</span><span>${maxVal}</span></div><p class="legend-note">${activeName ? layerDescription(activeName, display) : ''}</p>`;
  }
  const title = state.mode === 'difference' && !activeName ? t('diffFromSeaOnly') : (activeName ? layerLabel(activeName, display) : baseLayerTitle(state.mode));
  const swatchBg = activeName === 'modern_coastline' ? '#ffffff' : activeName === 'shelf_80_100' ? '#36c9c6' : info.kind === 'coast' ? '#ffee91' : info.kind === 'basin' ? '#725982' : '#ee7c3f';
  return `<div class="legend-row"><i class="swatch" style="background:${swatchBg}"></i>${title}</div>`;
}
function updateLegend() {
  if (!state.frame) return;
  const activeOverlays = availableProcessNames().filter(name => state.layerSettings.get(name)?.enabled && !processDisplay(name).info.empty);
  const blocks = [renderLegendBlock(null), ...activeOverlays.map(name => renderLegendBlock(name))];
  $('legend').innerHTML = `<div class="legend-stack">${blocks.map(html => `<div class="legend-item">${html}</div>`).join('')}</div>`;
}
function updateRegionBranding() {
  const isGlobalEra = ['global', 'sundaland'].includes(state.regionId);
  setText('brandBadge', isGlobalEra ? '26 ka – 0 BP · De Groeve / SELEN4' : '22 ka – 0 BP · GIA');
  const regionNames = {
    global: state.lang === 'en' ? 'GLOBAL' : 'GLOBALT',
    sundaland: state.lang === 'en' ? 'SUNDA SHELF' : 'SUNDALAND',
    europe: state.lang === 'en' ? 'EUROPE' : 'EUROPA',
    aegean: state.lang === 'en' ? 'AEGEAN' : 'EGEISKA HAVET',
    doggerland: 'DOGGERLAND'
  };
  const rLabel = regionNames[state.regionId] || 'EUROPA';
  const suffix = state.lang === 'en' ? 'EXPERIMENTAL, UNDER DEVELOPMENT' : 'EXPERIMENTELL, UNDER UTVECKLING';
  setText('eyebrowText', `PALAEOCOAST · ${rLabel} · ${suffix}`);
}
function renderFrame(frameOverride = null) {
  state.scenario = currentScenario(); state.frame = frameOverride || currentFrame(); state.resultId = frameOverride?.result_id || null;
  const differenceButton = document.querySelector('[data-mode="difference"]');
  differenceButton.disabled = !state.scenario.has_landscape_processes || state.scenario.comparison_available === false;
  $('comparisonSection').hidden = !state.scenario.has_landscape_processes || state.scenario.comparison_available === false;
  $('mobileComparisonButton').hidden = $('comparisonSection').hidden;
  if ($('comparisonSection').hidden && activeMobilePanel === 'comparisonSection') closeMobileSheet();
  if ((!state.scenario.has_landscape_processes || state.scenario.comparison_available === false) && state.mode === 'difference') {
    state.mode = 'full'; document.querySelectorAll('.segmented button').forEach(button => button.classList.toggle('active', button.dataset.mode === 'full'));
  }
  setText('age', `${fmt.format(state.frame.age_bp)} BP`);
  setText('scenarioStatus', (scenarioUi[state.lang] || scenarioUi.sv)?.[state.scenario.id]?.status || state.scenario.status);
  setText('seaLand', `${fmt.format(state.frame.sea_only.land_km2)} km² ${t('land').toLowerCase()}`);
  setText('fullLand', `${fmt.format(state.frame.full.land_km2)} km² ${t('land').toLowerCase()}`);
  const d = state.frame.delta;
  setText('deltaStats', state.lang === 'en'
    ? `${t('deltaEffect')}: land ${signed(d.land_km2)} km² · sea ${signed(d.ocean_km2)} km² · basins ${signed(d.basin_km2)} km² · ${fmt.format(state.frame.changed_cells)} ${t('changedCells')}`
    : `${t('deltaEffect')}: land ${signed(d.land_km2)} km² · hav ${signed(d.ocean_km2)} km² · sänkor ${signed(d.basin_km2)} km² · ${fmt.format(state.frame.changed_cells)} ${t('changedCells')}`);
  const resM = state.scenario.resolution_m;
  const crsStr = state.scenario.crs || (['global', 'sundaland'].includes(state.regionId) ? 'EPSG:3857 (Web Mercator)' : 'EPSG:3035 (ETRS89-LAEA)');
  const terrainSrc = state.scenario.terrain_source || formatSourceResolution(state.scenario.source_resolution);
  if (resM) {
    const formattedRes = resM >= 1000 ? `${(resM / 1000).toFixed(resM % 1000 === 0 ? 0 : 1)} km` : `${fmt.format(resM)} m`;
    setText('modelResolution', `${t('modelGrid')} · ${formattedRes} · ${formatSourceResolution(state.scenario.source_resolution)}`);
    setText('qualityModelCell', `${formattedRes} × ${formattedRes} · ${crsStr}`);
  } else if (state.scenario.model_resolution) {
    const modRes = formatSourceResolution(state.scenario.model_resolution);
    setText('modelResolution', modRes);
    setText('qualityModelCell', `${modRes} · ${crsStr}`);
  } else {
    setText('modelResolution', t('modelGrid'));
    setText('qualityModelCell', `— · ${crsStr}`);
  }
  setText('qualityTerrainSource', terrainSrc);
  updateRegionBranding();
  updateBasemapQualityLabel();
  renderResult(); buildLayerControls();
  updateLegend(); clearCell(); updateCalculationControls(); syncMobileControls();
}
function signed(n) { return `${n >= 0 ? '+' : '−'}${fmt.format(Math.abs(n))}`; }
function normaliseSearch(value) { return value.toLocaleLowerCase('sv-SE').normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
function localSearch(query) {
  const needle = normaliseSearch(query);
  if (!needle) return [];
  return localPlaces.filter(place => [place.name, ...place.aliases].some(name => normaliseSearch(name).includes(needle))).slice(0, 6);
}
function hideSearchResults() { $('searchResults').hidden = true; $('searchResults').replaceChildren(); $('goto').setAttribute('aria-expanded', 'false'); }
function showSearchResults(results, {external = false} = {}) {
  const list = $('searchResults'); list.replaceChildren();
  for (const result of results) {
    const button = document.createElement('button'); button.type = 'button'; button.setAttribute('role', 'option');
    const title = document.createElement('strong'); title.textContent = result.name;
    const meta = document.createElement('small'); meta.textContent = result.detail || `${result.lat.toFixed(4)}°, ${result.lon.toFixed(4)}°`;
    button.append(title, meta); button.onclick = () => goToPlace(result); list.append(button);
  }
  if (external) { const attribution = document.createElement('a'); attribution.href = 'https://www.openstreetmap.org/copyright'; attribution.target = '_blank'; attribution.rel = 'noreferrer'; attribution.className = 'search-attribution'; attribution.textContent = t('searchAttribution'); list.append(attribution); }
  list.hidden = !results.length; $('goto').setAttribute('aria-expanded', String(results.length > 0));
}
function showMapMessage(message) { $('aoiMessage').hidden = false; $('aoiMessage').textContent = message; }
function goToPlace(place) {
  const point = L.latLng(place.lat, place.lon);
  if (state.analysisBounds && !state.analysisBounds.contains(point)) { showMapMessage(`${place.name} ${t('outsideCoverage')}`); return; }
  $('aoiMessage').hidden = true; hideSearchResults(); $('goto').value = place.name;
  if (state.searchMarker) map.removeLayer(state.searchMarker);
  state.searchMarker = L.circleMarker(point, {radius: 7, color: '#fff', weight: 2, fillColor: '#ee7c3f', fillOpacity: 1, pane: 'markerPane'}).addTo(map).bindTooltip(place.name, {permanent: false, direction: 'top'});
  map.flyTo(point, Math.max(map.getZoom(), 9));
}
function parseCoordinates(value) {
  const parts = value.trim().split(/[,; ]+/).map(Number).filter(Number.isFinite);
  return parts.length >= 2 && Math.abs(parts[0]) <= 90 && Math.abs(parts[1]) <= 180 ? {name: `${parts[0].toFixed(5)}°, ${parts[1].toFixed(5)}°`, lat: parts[0], lon: parts[1]} : null;
}
async function geocodePlace(query) {
  const cacheKey = `palaeocoast:geocode:${normaliseSearch(query)}`;
  try { const cached = JSON.parse(localStorage.getItem(cacheKey)); if (Array.isArray(cached)) return cached; } catch {}
  if (Date.now() - state.lastGeocodeAt < 1000) throw Error(t('waitSearch'));
  state.lastGeocodeAt = Date.now();
  const bounds = state.analysisBounds;
  const params = new URLSearchParams({q: query, format: 'jsonv2', limit: '5', 'accept-language': state.lang});
  if (bounds) { params.set('viewbox', `${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()},${bounds.getSouth()}`); params.set('bounded', '1'); }
  const response = await fetch(`${geocoderEndpoint}?${params}`);
  if (!response.ok) throw Error(t('geocoderDown'));
  const data = await response.json();
  const results = data.map(item => ({name: item.display_name.split(',')[0], detail: item.display_name, lat: Number(item.lat), lon: Number(item.lon)}));
  try { localStorage.setItem(cacheKey, JSON.stringify(results)); } catch {}
  return results;
}
function configureAnalysisBounds(fit = true) {
  const raw = state.scenario?.analysis_bounds || state.scenario?.bounds || state.frame?.layers?.state_full?.bounds;
  if (!raw) return;
  state.analysisBounds = L.latLngBounds(raw);
  map.setMinZoom(1);
  map.setMaxZoom(14);
  map.setMaxBounds(null);
  if (state.regionId === 'global') {
    map.setMaxBounds(L.latLngBounds([[-85.051129, -210.0], [85.051129, 210.0]]));
    if (fit) map.setView([12, 20], 1.5);
    return;
  }
  const regionMinZoom = map.getBoundsZoom(state.analysisBounds, false, [8, 8]);
  map.setMinZoom(Math.max(1, regionMinZoom - 1));
  if (fit) map.fitBounds(state.analysisBounds, {padding: [8, 8], animate: false});
  map.setMaxBounds(state.analysisBounds.pad(0.12));
}
function scenariosForRegion(regionId) { return state.catalog.scenarios.filter(scenario => scenario.region_id === regionId); }
const defaultScenarioForRegion = {
  global: 'global_degroeve',
  sundaland: 'sundaland_degroeve',
  aegean: 'spatial_scenario',
  europe: 'europe_ice6g_c',
  doggerland: 'doggerland_overview'
};
function setRegion(regionId, preferredScenario = null, fit = true) {
  const scenarios = scenariosForRegion(regionId);
  if (!scenarios.length) return;
  clearAllMapLayers();
  state.regionId = regionId;
  const reliefPane = map.getPane('relief');
  if (reliefPane) reliefPane.style.zIndex = ['global', 'sundaland'].includes(regionId) ? 402 : 425;
  const bathymetricSetting = state.layerSettings.get('bathymetric_relief');
  if (bathymetricSetting) bathymetricSetting.enabled = true;
  document.querySelectorAll('[data-region]').forEach(button => button.classList.toggle('active', button.dataset.region === regionId));
  $('scenario').innerHTML = scenarios.map(s => `<option value="${s.id}">${(scenarioUi[state.lang] || scenarioUi.sv)?.[s.id]?.name || s.name}</option>`).join('');
  const fallbackScenario = defaultScenarioForRegion[regionId] || scenarios[0].id;
  $('scenario').value = scenarios.some(s => s.id === preferredScenario) ? preferredScenario : fallbackScenario;
  $('time').max = currentScenario().frames.length - 1; $('time').value = 0;
  state.scenario = currentScenario(); configureAnalysisBounds(fit); $('aoiMessage').hidden = true;
  syncMobileControls();
}
const dataStatusTranslations = {
  en: {
    'GEBCO 2020': {
      status: 'Measurement composite — active',
      detail: 'Aegean demo uses ~30 arcseconds on 600 m grid. Europe overview uses ~1 arcminute on 5 km grid. Heterogeneous sources; not for navigation.'
    },
    'Illustrativ havsnivåkurva': {
      name: 'Illustrative sea-level curve',
      status: 'User assumption — active',
      detail: 'Manually chosen demonstration values, not a regionally validated RSL reconstruction.'
    },
    'Rörelse och morfologi': {
      name: 'Land motion & morphology',
      status: 'User assumption — scenario',
      detail: 'Synthetic elevation adjustments. Uplift, erosion, and deposition are specified vertical changes, not dynamic physical transport.'
    },
    'EMODnet DTM 2024': {
      status: 'Measurement composite — Doggerland',
      detail: 'Doggerland uses a 1/4 arcminute export on a 450 m grid. Bathymetry references LAT while land is a source composite; full vertical harmonisation remains.'
    },
    'BRITICE-CHRONO': {
      status: 'Empirical reconstruction — map layer',
      detail: 'Empirical ice extents displayed at 22,000 and 16,000 BP. Absence at other displayed times indicates lack of matching layer, not ice-free conditions.'
    },
    'DATED-1': {
      status: 'Empirical reconstruction — European ice layer',
      detail: 'Eurasian ice sheet shown with most credible, minimum, and maximum extents at source epochs between 22,000 and 10,000 BP. Ice is an overlay and does not alter GIA or coastal computation.'
    },
    'EMODnet Geology palaeochannels': {
      status: 'Mapped geometry — map layer',
      detail: 'Mapped palaeochannels displayed as a feature inventory; not to be interpreted as a contemporaneous or complete river network.'
    },
    'Regional GIA/RSL': {
      status: 'Illustrative scenarios lack GIA',
      detail: 'Legacy Europe/Doggerland demos still use an illustrative eustatic curve. Choose an ICE-6G_C scenario for model-derived spatial relative elevation; regional datum harmonisation and validation remain.'
    },
    'ICE-6G_C VM5a': {
      status: 'Scientific model — integrated as separate scenario',
      detail: '1° time-dependent relative land-sea elevation alters classification and coastline. Display grid is finer but does not synthesize local GIA detail. Results are model-derived and pending regional validation.'
    },
    'De Groeve et al. (2022) AGE 2021': {
      status: 'Scientific reconstruction — active in global mode',
      detail: 'Global raster dataset of historical coastline drowning in 500-year steps (26,000 BP – 0 BP), 2 arcminutes. CC BY 4.0 (DOI: 10.1111/geb.13573).'
    },
    'Hanebuth (2000) sedimentkärnor': {
      name: 'Hanebuth (2000) sediment cores',
      status: 'Empirical observations — Sunda Shelf',
      detail: 'Marine sediment cores along the ancient North Sunda River with 80 AMS-14C dates documenting palaeocoasts and Meltwater Pulse 1A. PANGAEA (CC BY 3.0).'
    },
    'Copernicus DEM GLO-30': {
      status: 'Verified candidate — not integrated',
      detail: '30 m DSM over land, vertical datum EGM2008. DSM is not bare earth and requires datum and coastal harmonisation.'
    }
  }
};

function updateMethodContent() {
  const isEn = state.lang === 'en';
  const calcList = $('methodCalcList');
  if (calcList) {
    calcList.innerHTML = isEn
      ? `<li><strong>− U (Land motion):</strong> Scenario assumption for tectonic/isostatic uplift. If land has risen since the epoch, palaeo-elevation was lower (−U). Subsidence means land was higher (+).</li>
         <li><strong>A_rel (GIA / ICE-6G_C):</strong> Geophysically modelled relative elevation anomaly (solid-Earth deformation + geoid/sea-surface shift) from ICE-6G_C VM5a. Applied in ICE-6G_C scenarios.</li>
         <li><strong>Hydraulic connectivity:</strong> Cells below sea level (M ≤ 0) require a 4-connected topological path to an ocean seed to become connected sea. Enclosed basins remain dry land.</li>`
      : `<li><strong>− U (Landhöjning):</strong> Om marken höjts efter vald forntid låg den äldre markytan lägre än dagens DEM (−U). Landsänkning innebär att marken låg högre (+).</li>
         <li><strong>A_rel (GIA / ICE-6G_C):</strong> Geofysiskt beräknad relativhöjdsanomali (jordskorpans deformation + gravitationsskift i havsytan) från ICE-6G_C VM5a. Används i ICE-6G_C-scenarierna.</li>
         <li><strong>Topologisk kontakt:</strong> Celler under havsytan (M ≤ 0) kräver hydraulisk fyrgrannskapsförbindelse till havsfrö för att bli sammanhängande hav. Slutna sänkor förblir torrlagda.</li>`;
  }
  const reportLink = $('geoxReportLink');
  if (reportLink) {
    reportLink.href = isEn ? 'https://geox.dev/sealevel-en.html#method' : 'https://geox.dev/sealevel-sv.html#metod';
  }
  const candList = $('verifiedCandidatesList');
  if (candList) {
    candList.innerHTML = isEn
      ? `<li><a href="https://emodnet.ec.europa.eu/en/emodnet-bathymetry-dtm-2024-release" target="_blank" rel="noreferrer">EMODnet Bathymetry DTM 2024</a> · integrated into Doggerland as a 1/4 arcminute export · bathymetry in LAT and composite land model.</li>
         <li><a href="https://doi.org/10.1594/PANGAEA.945729" target="_blank" rel="noreferrer">BRITICE-CHRONO</a> · empirical ice extent at 22 ka and 16 ka · CC BY 4.0.</li>
         <li><a href="https://doi.org/10.1594/PANGAEA.848117" target="_blank" rel="noreferrer">DATED-1</a> · Eurasian ice sheet with minimum, most credible, and maximum extents at 22–10 ka · CC BY 3.0.</li>
         <li><a href="https://emodnet.ec.europa.eu/en/geology" target="_blank" rel="noreferrer">EMODnet Geology</a> · palaeochannels as a feature inventory.</li>
         <li><a href="https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM" target="_blank" rel="noreferrer">Copernicus DEM GLO-30</a> · 30 m DSM · EGM2008.</li>
         <li><a href="https://www.gebco.net/data_and_products/gridded_bathymetry_data/" target="_blank" rel="noreferrer">GEBCO 2025</a> · global 15″ grid · heterogeneous vertical datums in coastal zones.</li>`
      : `<li><a href="https://emodnet.ec.europa.eu/en/emodnet-bathymetry-dtm-2024-release" target="_blank" rel="noreferrer">EMODnet Bathymetry DTM 2024</a> · integrerat i Doggerland som 1/4 bågminutsexport · batymetri i LAT och sammansatt landdel.</li>
         <li><a href="https://doi.org/10.1594/PANGAEA.945729" target="_blank" rel="noreferrer">BRITICE-CHRONO</a> · empirisk isutbredning vid 22 ka och 16 ka · CC BY 4.0.</li>
         <li><a href="https://doi.org/10.1594/PANGAEA.848117" target="_blank" rel="noreferrer">DATED-1</a> · eurasisk isutbredning med minimi-, mest trovärdig och maximigräns vid 22–10 ka · CC BY 3.0.</li>
         <li><a href="https://emodnet.ec.europa.eu/en/geology" target="_blank" rel="noreferrer">EMODnet Geology</a> · palaeokanaler som featureinventarium.</li>
         <li><a href="https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM" target="_blank" rel="noreferrer">Copernicus DEM GLO-30</a> · 30 m DSM · EGM2008.</li>
         <li><a href="https://www.gebco.net/data_and_products/gridded_bathymetry_data/" target="_blank" rel="noreferrer">GEBCO 2025</a> · globalt 15″ grid · heterogena höjddatum i delar av kustzonen.</li>`;
  }
  if (state.catalog?.data_status) {
    $('dataStatus').innerHTML = state.catalog.data_status.map(d => {
      const tr = isEn ? dataStatusTranslations.en[d.name] : null;
      const name = tr?.name || d.name;
      const status = tr?.status || d.status;
      const detail = tr?.detail || d.detail;
      return `<article class="data-card"><b>${name}</b><span>${status}</span><p>${detail}</p></article>`;
    }).join('');
  }
}

function setLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'sv';
  $('language').textContent = state.lang === 'sv' ? 'EN' : 'SV';
  document.documentElement.lang = state.lang;
  $('goto').placeholder = t('searchPlaceholder');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = translations[state.lang]?.[key] || el.dataset.sv;
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    el.title = translations[state.lang]?.[key] || el.dataset.svTitle || el.title;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    el.setAttribute('aria-label', translations[state.lang]?.[key] || el.dataset.svAria || el.getAttribute('aria-label'));
  });
  updateMethodContent();
  updateCalculationControls();
  updateBasemapQualityLabel();
  updateRegionBranding();
  if (state.catalog) {
    const currentVal = $('scenario').value;
    const scenarios = scenariosForRegion(state.regionId);
    $('scenario').innerHTML = scenarios.map(s => `<option value="${s.id}">${(scenarioUi[state.lang] || scenarioUi.sv)?.[s.id]?.name || s.name}</option>`).join('');
    if (scenarios.some(s => s.id === currentVal)) $('scenario').value = currentVal;
    renderFrame();
    buildLayerControls();
    updateLegend();
    syncMobileControls();
  }
}
function populate() {
  const params = new URLSearchParams(location.search), requestedScenario = params.get('scenario');
  const requestedScenarioEntry = state.catalog.scenarios.find(s => s.id === requestedScenario);
  const requestedRegion = params.get('region') || requestedScenarioEntry?.region_id || 'aegean';
  setRegion(requestedRegion, requestedScenario || defaultScenarioForRegion[requestedRegion] || 'spatial_scenario', false);
  updateMethodContent();
  const requested = params.get('compare');
  const requestedAgeValue = params.get('age'), requestedAge = Number(requestedAgeValue);
  if (requestedAgeValue !== null && Number.isFinite(requestedAge)) {
    const ageIndex = currentScenario().frames.findIndex(frame => frame.age_bp === requestedAge);
    if (ageIndex >= 0) $('time').value = ageIndex;
  }
  state.scenario = currentScenario(); configureAnalysisBounds(true);
  for (const name of (params.get('layers') || '').split(',')) if (processNames.includes(name)) state.layerSettings.get(name).enabled = true;
  const viewLat = Number(params.get('lat')), viewLon = Number(params.get('lon')), viewZoom = Number(params.get('zoom'));
  if (params.has('lat') && params.has('lon') && params.has('zoom') && Number.isFinite(viewLat) && Number.isFinite(viewLon) && Number.isFinite(viewZoom)) map.setView([viewLat, viewLon], Math.min(14, Math.max(map.getMinZoom(), viewZoom)), {animate: false});
  if (['full', 'sea', 'difference'].includes(requested)) {
    state.mode = requested;
    document.querySelectorAll('.segmented button').forEach(button => button.classList.toggle('active', button.dataset.mode === requested));
  }
  const requestedLang = params.get('lang');
  if (requestedLang === 'en' || requestedLang === 'sv') {
    setLanguage(requestedLang);
  } else {
    renderFrame();
  }
}
function clearCell() {
  $('emptyCell').hidden = false;
  $('cellDetails').hidden = true;
  if ($('inundationBox')) $('inundationBox').hidden = true;
}
const staticLookupCache = new Map();
const TARGET_DEGROEVE_AGES = [
  26000, 24000, 22000, 20000, 19000, 18000, 17000, 16000, 15000,
  14500, 14000, 13000, 12000, 11500, 11000, 10000, 9000, 8000,
  7000, 6000, 4000, 2000, 0
];

function loadLookupPixels(url) {
  if (!staticLookupCache.has(url)) {
    staticLookupCache.set(url, new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d', {willReadFrequently: true});
        ctx.drawImage(img, 0, 0);
        resolve({width: img.width, height: img.height, data: ctx.getImageData(0, 0, img.width, img.height).data});
      };
      img.onerror = () => reject(new Error(`Could not load lookup ${url}`));
      img.src = url;
    }));
  }
  return staticLookupCache.get(url);
}

async function queryStaticDeGroeveCell(slug, lat, lon, age) {
  const isEn = state.lang === 'en';
  let row, col, ageCode, depth, sourceLabel, resLabel;
  let localRslM = null;

  if (slug === 'sundaland_degroeve') {
    if (lon < 95.0 || lon >= 120.0 || lat <= -10.0 || lat > 12.0) {
      throw new Error(isEn
        ? 'Point lies outside the Sundaland focus area (95°–120° E, 10° S–12° N)'
        : 'Punkten ligger utanför Sundalandområdet (95°–120° E, 10° S–12° N)');
    }
    const [cellGrid, rslGrid] = await Promise.all([
      loadLookupPixels('data/regions/sundaland/cell_lookup.png?v=20261205-3'),
      loadLookupPixels('data/regions/sundaland/rsl_lookup.png?v=20261205-3').catch(() => null)
    ]);
    col = Math.min(cellGrid.width - 1, Math.max(0, Math.floor((lon - 95.0) * 30.0)));
    row = Math.min(cellGrid.height - 1, Math.max(0, Math.floor((12.0 - lat) * 30.0)));
    const idx = (row * cellGrid.width + col) * 4;
    const ageIdx = cellGrid.data[idx];
    ageCode = ageIdx === 255 ? -9999 : ageIdx * 5;
    const encDepth = (cellGrid.data[idx + 1] << 8) | cellGrid.data[idx + 2];
    depth = Math.round(((encDepth * 0.5) - 15000.0) * 10) / 10;

    if (rslGrid) {
      let epochIdx = TARGET_DEGROEVE_AGES.indexOf(Math.round(age));
      if (epochIdx < 0) epochIdx = 0;
      const rslCol = Math.min(rslGrid.width - 1, Math.max(0, Math.floor((lon - 95.0) * 5.0)));
      const rslRow = Math.min(109, Math.max(0, Math.floor((12.0 - lat) * 5.0)));
      const y = epochIdx * 110 + rslRow;
      const rIdx = (y * rslGrid.width + rslCol) * 4;
      if (rslGrid.data[rIdx + 2] === 0) {
        const encRsl = (rslGrid.data[rIdx] << 8) | rslGrid.data[rIdx + 1];
        localRslM = Math.round(encRsl - 32768) / 10.0;
      }
    }
    sourceLabel = 'De Groeve et al. (2022) / GEBCO 2021 + SELEN4 GIA';
    resLabel = isEn ? '2 arcminutes (~3.7 km at equator)' : '2 bågminuter (~3,7 km vid ekvatorn)';
  } else if (slug === 'global_degroeve') {
    if (lat < -90.0 || lat > 90.0) {
      throw new Error(isEn ? 'Point lies outside global coverage' : 'Punkten ligger utanför det globala området');
    }
    const normLon = ((((lon + 180.0) % 360.0) + 360.0) % 360.0) - 180.0;
    const [ageGrid, bathyGrid] = await Promise.all([
      loadLookupPixels('data/regions/global/age_lookup.png?v=20261205-3'),
      loadLookupPixels('data/regions/global/cell_lookup.png?v=20261205-3').catch(() => null)
    ]);
    col = Math.min(ageGrid.width - 1, Math.max(0, Math.floor((normLon + 180.0) * 10.0)));
    row = Math.min(ageGrid.height - 1, Math.max(0, Math.floor((90.0 - lat) * 10.0)));
    const aIdx = (row * ageGrid.width + col) * 4;
    const ageIdx = ageGrid.data[aIdx];
    ageCode = ageIdx === 255 ? -9999 : ageIdx * 5;
    if (bathyGrid) {
      const bRow = Math.min(bathyGrid.height - 1, Math.max(0, Math.floor(row / 2)));
      const bCol = Math.min(bathyGrid.width - 1, Math.max(0, Math.floor(col / 2)));
      const bIdx = (bRow * bathyGrid.width + bCol) * 4;
      const encDepth = (bathyGrid.data[bIdx + 1] << 8) | bathyGrid.data[bIdx + 2];
      depth = Math.round(((encDepth * 5.0) - 15000.0) * 10) / 10;
    } else {
      depth = ageCode === 0 ? 0.0 : (ageCode > 0 ? -100.0 : -3000.0);
    }
    sourceLabel = 'De Groeve et al. (2022) / GEBCO 2021';
    resLabel = isEn ? '6-arcmin global overview (~11 km)' : '6 bågminuter global översikt (~11 km)';
  } else {
    throw new Error(t('cellSplitRequiresApi'));
  }

  let isLand, fullClass, fullClassName, lastLandBp, firstSeaBp, inundationInterval;
  if (ageCode === -9999) {
    isLand = false; fullClass = 2;
    fullClassName = 'Hav (permanent djuphav)';
    lastLandBp = null; firstSeaBp = null;
    inundationInterval = isEn ? 'Permanent deep ocean since LGM (no subaerial phase)' : 'Permanent djuphav sedan LGM (ingen översvämning)';
  } else if (ageCode === 0) {
    isLand = true; fullClass = 1;
    fullClassName = 'Land';
    lastLandBp = 0; firstSeaBp = null;
    inundationInterval = isEn ? 'Exposed today (0 BP / modern baseline)' : 'Torrlagt i dag (0 BP / referensläge)';
  } else {
    lastLandBp = Math.round(ageCode * 100);
    firstSeaBp = lastLandBp - 500;
    inundationInterval = isEn
      ? `${lastLandBp} – ${firstSeaBp} BP (last land ${lastLandBp} BP)`
      : `${lastLandBp} – ${firstSeaBp} BP (sista land ${lastLandBp} BP)`;
    isLand = ageCode <= (age / 100.0);
    fullClass = isLand ? 1 : 2;
    fullClassName = isLand ? 'Land' : 'Hav med kontakt';
  }

  const slM = age === 0 ? 0.0 : Math.round(-120.0 * (age / 26000.0) * 10) / 10;
  const giaDriverM = localRslM !== null ? Math.round((localRslM - slM) * 10) / 10 : 0.0;
  return {
    lat, lon, row, column: col,
    today_m: depth,
    sea_surface_m: slM,
    local_rsl_m: localRslM,
    uniform_eustatic_m: slM,
    gia_driver_m: giaDriverM,
    full_class: fullClass,
    full_class_name: fullClassName,
    is_global: true,
    last_land_bp: lastLandBp,
    first_sea_bp: firstSeaBp,
    inundation_interval: inundationInterval,
    data_source: sourceLabel,
    cell_size: resLabel,
    time_resolution: isEn ? '500 yr (26,000 BP – 0 BP)' : '500 år (26 000 BP – 0 BP)'
  };
}

async function inspectCell(latlng) {
  const analysisTrigger = document.querySelector('[data-mobile-panel="cellSection"]');
  const supportsStaticLookup = ['global_degroeve', 'sundaland_degroeve'].includes(state.scenario?.id);
  let data;
  if (!state.api) {
    if (!supportsStaticLookup) {
      $('emptyCell').innerHTML = `<p>${t('cellSplitRequiresApi')}</p>`;
      if (activeMobilePanel !== 'cellSection') openMobileSheet('cellSection', analysisTrigger);
      return;
    }
    try {
      data = await queryStaticDeGroeveCell(state.scenario.id, latlng.lat, latlng.lng, state.frame.age_bp);
    } catch (err) {
      $('emptyCell').innerHTML = `<p>${err.message}</p>`;
      if (activeMobilePanel !== 'cellSection') openMobileSheet('cellSection', analysisTrigger);
      return;
    }
  } else {
    const q = new URLSearchParams({scenario: state.scenario.id, age: state.frame.age_bp, lat: latlng.lat, lon: latlng.lng}); if (state.resultId) q.set('result', state.resultId);
    const response = await fetch(`/api/cell?${q}`); data = await response.json();
    if (!response.ok) { $('emptyCell').innerHTML = `<p>${data.error}</p>`; if (activeMobilePanel !== 'cellSection') openMobileSheet('cellSection', analysisTrigger); return; }
  }
  $('emptyCell').hidden = true; $('cellDetails').hidden = false;
  setText('cellCoordinates', state.lang === 'en'
    ? `${data.lat.toFixed(5)}°, ${data.lon.toFixed(5)}° · row ${data.row}, col ${data.column}`
    : `${data.lat.toFixed(5)}°, ${data.lon.toFixed(5)}° · rad ${data.row}, kolumn ${data.column}`);

  const formatClassName = (name) => {
    if (state.lang !== 'en') return name;
    if (name === 'Land') return 'Land';
    if (name === 'Hav med kontakt' || name === 'Hav') return 'Connected sea';
    if (name === 'Sluten sänka') return 'Closed basin';
    if (typeof name === 'string' && name.includes('Djuphav')) return 'Deep ocean (permanent seabed since LGM)';
    return name;
  };

  const isGlobal = Boolean(data.is_global);
  const inunBox = $('inundationBox');
  const eqBox = $('regionalEquation');
  const metricsBox = $('regionalMetrics');

  if (isGlobal && inunBox) {
    inunBox.hidden = false;
    if (eqBox) eqBox.hidden = true;
    if (metricsBox) metricsBox.hidden = true;
    setText('inundationInterval', data.inundation_interval || '—');
    const statusText = data.last_land_bp !== null
      ? (data.last_land_bp === 0
          ? (state.lang === 'en' ? 'Present land (0 BP)' : 'Torrlagt i dag (0 BP)')
          : (state.lang === 'en' ? `Land until ${fmt.format(data.last_land_bp)} BP` : `Torrlagt fram till ${fmt.format(data.last_land_bp)} BP`))
      : (state.lang === 'en' ? 'Permanent deep ocean since LGM' : 'Permanent djuphav sedan LGM');
    setText('inundationStatus', statusText);
    setText('inundationDepth', `${fmt.format(data.today_m)} m`);
    setText('inundationEpochClass', formatClassName(data.full_class_name));
    const rslRow = $('inundationRslRow');
    if (rslRow) {
      if (data.local_rsl_m !== null && data.local_rsl_m !== undefined) {
        rslRow.hidden = false;
        const signDiff = data.gia_driver_m >= 0 ? `+${data.gia_driver_m}` : `${data.gia_driver_m}`;
        setText('inundationRsl', state.lang === 'en'
          ? `${data.local_rsl_m} m (SELEN4) · Eustatic ${data.uniform_eustatic_m} m (GIA diff ${signDiff} m)`
          : `${data.local_rsl_m} m (SELEN4) · Eustatisk ${data.uniform_eustatic_m} m (GIA-skillnad ${signDiff} m)`);
      } else {
        rslRow.hidden = true;
      }
    }
    setText('inundationSource', data.data_source || 'De Groeve et al. (2022) / GEBCO 2021');
    setText('inundationResolution', `${data.cell_size} · ${data.time_resolution}`);
  } else {
    if (inunBox) inunBox.hidden = true;
    if (eqBox) eqBox.hidden = false;
    if (metricsBox) metricsBox.hidden = false;
    setText('todayHeight', `${fmt.format(data.today_m)} m`);
    setText('upliftValue', `${signed(-data.uplift_since_m)} m`);
    setText('erosionValue', `${signed(data.erosion_since_m)} m`);
    setText('depositionValue', `${signed(-data.deposition_since_m)} m`);
    setText('paleoHeight', `${fmt.format(data.paleo_m)} m`);
    const relRow = $('relativeHeightRow');
    if (relRow) {
      relRow.hidden = Math.abs(data.relative_height_anomaly_m || 0) < 1e-9;
      setText('relativeHeightValue', `${signed(data.relative_height_anomaly_m || 0)} m`);
    }
    setText('seaSurface', `${fmt.format(data.sea_surface_m)} m`);
    setText('margin', `${fmt.format(data.margin_m)} m`);
    const sensitiveTag = state.lang === 'en' ? ' · sensitive' : ' · känslig';
    setText('cellClass', formatClassName(data.full_class_name) + (data.sensitive ? sensitiveTag : ''));
    setText('simpleClass', formatClassName(data.sea_only_class_name));
  }

  if (activeMobilePanel !== 'cellSection') openMobileSheet('cellSection', analysisTrigger);
}
async function calculate() {
  const button = $('calculate'); button.disabled = true; setText('calculationStatus', state.lang === 'en' ? 'Computing and generating layers…' : 'Beräknar och skapar kartlager…');
  const overrides = {};
  try {
    const response = await fetch('/api/compute', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({scenario: state.scenario.id, age_bp: state.frame.age_bp, enabled: {uplift: $('enableUplift').checked, erosion: $('enableErosion').checked, deposition: $('enableDeposition').checked}, overrides})});
    const result = await response.json(); if (!response.ok) throw Error(result.error);
    renderFrame({...result, layers: result.layers}); state.customDirty = false; button.disabled = true;
    const effect = result.custom_effect;
    if (effect?.class_changed_cells) setText('calculationStatus', state.lang === 'en' ? `Done · ${fmt.format(effect.class_changed_cells)} cells changed classification vs standard; max terrain change ${fmt.format(effect.max_abs_terrain_change_m)} m.` : `Klart · ${fmt.format(effect.class_changed_cells)} celler bytte klass jämfört med standardscenariot; största terrängskillnad ${fmt.format(effect.max_abs_terrain_change_m)} m.`);
    else if (effect) setText('calculationStatus', state.lang === 'en' ? `Done · terrain changed up to ${fmt.format(effect.max_abs_terrain_change_m)} m, but no cells changed class at this epoch.` : `Klart · terrängen ändrades upp till ${fmt.format(effect.max_abs_terrain_change_m)} m, men ingen cell bytte land/hav/sänka vid denna tid.`);
    else setText('calculationStatus', result.cache_hit ? (state.lang === 'en' ? 'Done · identical result loaded from cache.' : 'Klart · identiskt resultat hämtat ur cache.') : (state.lang === 'en' ? 'Done · newly computed result cached.' : 'Klart · nytt resultat beräknat och cachat.'));
  } catch (error) { setText('calculationStatus', state.lang === 'en' ? `Could not compute: ${error.message}` : `Kunde inte beräkna: ${error.message}`); } finally { button.disabled = !state.api || !state.customDirty; }
}
function hasCustomAssumptions() { return !$('enableUplift').checked || !$('enableErosion').checked || !$('enableDeposition').checked; }
function updateCalculationControls() {
  const present = state.frame?.age_bp === 0;
  $('customCalculation').closest('section').hidden = true;
  for (const id of ['enableUplift', 'enableErosion', 'enableDeposition']) $(id).disabled = present;
  $('calculate').disabled = present || !state.api || !state.customDirty;
  if (present) setText('calculationStatus', t('calcStatusPresent'));
  else if (!state.api) setText('calculationStatus', t('calcStatusStatic'));
  else if (state.customDirty) setText('calculationStatus', t('calcStatusDirty'));
  else setText('calculationStatus', t('calcStatusDefault'));
}
function markCustomDirty() { state.customDirty = true; updateCalculationControls(); }
function refreshCustomState() { if (hasCustomAssumptions()) { markCustomDirty(); return; } state.customDirty = false; if (state.resultId) renderFrame(); updateCalculationControls(); }
async function detectApi() { try { const r = await fetch('/api/health'); state.api = r.ok; } catch {} updateCalculationControls(); }

$('scenario').onchange = () => {
  closeMobileSheet();
  clearAllMapLayers();
  $('time').max = currentScenario().frames.length - 1;
  $('time').value = 0;
  state.scenario = currentScenario();
  state.regionId = state.scenario.region_id;
  configureAnalysisBounds(true);
  renderFrame();
  if (hasCustomAssumptions()) markCustomDirty();
};

let timeScrubRaf = null;
function handleTimeInput() {
  state.scenario = currentScenario();
  state.frame = currentFrame();
  setText('age', `${fmt.format(state.frame.age_bp)} BP`);
  if (timeScrubRaf) cancelAnimationFrame(timeScrubRaf);
  timeScrubRaf = requestAnimationFrame(() => {
    timeScrubRaf = null;
    renderFrame();
    if (hasCustomAssumptions()) markCustomDirty();
  });
}

$('time').oninput = handleTimeInput;
$('play').onclick = () => {
  if (state.timer) {
    clearInterval(state.timer); state.timer = null;
    $('play').lastElementChild.textContent = t('play'); syncMobileControls(); return;
  }
  state.timer = setInterval(() => { $('time').value = (+$('time').value + 1) % currentScenario().frames.length; renderFrame(); }, 1200);
  $('play').lastElementChild.textContent = t('pause'); syncMobileControls();
};
$('mobileScenario').onchange = () => { $('scenario').value = $('mobileScenario').value; $('scenario').dispatchEvent(new Event('change')); };
$('mobileTime').oninput = () => { $('time').value = $('mobileTime').value; handleTimeInput(); };
$('mobilePlay').onclick = () => $('play').click();
document.querySelectorAll('[data-mobile-panel]').forEach(button => button.onclick = () => openMobileSheet(button.dataset.mobilePanel, button));
$('closeMobileSheet').onclick = () => closeMobileSheet({restoreFocus: true});
$('mobileSheetBackdrop').onclick = () => closeMobileSheet({restoreFocus: true});
mobileMedia.addEventListener('change', event => { if (!event.matches) closeMobileSheet(); setTimeout(() => map.invalidateSize(), 0); });
document.querySelectorAll('.segmented button').forEach(button => button.onclick = () => { document.querySelectorAll('.segmented button').forEach(b => b.classList.remove('active')); button.classList.add('active'); state.mode = button.dataset.mode; renderResult(); updateLegend(); });
$('calculate').onclick = calculate;
for (const id of ['enableUplift', 'enableErosion', 'enableDeposition']) $(id).addEventListener('input', refreshCustomState);
map.on('mousemove', e => setText('cursorCoordinates', `${e.latlng.lat.toFixed(5)}°, ${e.latlng.lng.toFixed(5)}° · WGS84`));
map.on('zoomend', refreshMotionSymbols);
map.on('click', e => inspectCell(e.latlng));
document.querySelectorAll('[data-region]').forEach(button => button.onclick = () => {
  const region = button.dataset.region;
  setRegion(region, defaultScenarioForRegion[region], true); renderFrame();
});
const sundaShortcut = $('sundalandShortcut');
if (sundaShortcut) {
  sundaShortcut.onclick = () => {
    setRegion('sundaland', 'sundaland_degroeve', true);
    renderFrame();
  };
}
$('goto').oninput = () => showSearchResults(localSearch($('goto').value));
$('goto').onkeydown = e => { if (e.key === 'Escape') hideSearchResults(); };
$('gotoForm').onsubmit = async e => {
  e.preventDefault(); const query = $('goto').value.trim(); if (!query) return;
  const coordinates = parseCoordinates(query); if (coordinates) { goToPlace(coordinates); return; }
  const local = localSearch(query); if (local.length && (local.length === 1 || normaliseSearch(local[0].name) === normaliseSearch(query))) { goToPlace(local[0]); return; }
  showMapMessage(t('searching'));
  try { const results = await geocodePlace(query); $('aoiMessage').hidden = true; if (!results.length) { showMapMessage(t('noPlaceFound')); hideSearchResults(); return; } showSearchResults(results, {external: true}); }
  catch (error) { showMapMessage(error.message); }
};
document.addEventListener('pointerdown', event => { if (!$('gotoForm').contains(event.target)) hideSearchResults(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && activeMobilePanel) closeMobileSheet({restoreFocus: true}); });
$('methodButton').onclick = () => $('methodDialog').showModal(); $('closeMethod').onclick = () => $('methodDialog').close();
$('language').onclick = () => setLanguage(state.lang === 'sv' ? 'en' : 'sv');

fetch('data/catalog.json?v=20261205-3').then(r => r.json()).then(catalog => { state.catalog = catalog; populate(); detectApi(); }).catch(error => { document.body.innerHTML = `<main style="padding:3rem"><h1>PalaeoCoast kunde inte starta</h1><p>${error.message}</p><p>Kör <code>python web_server.py</code> och öppna den angivna adressen.</p></main>`; });
