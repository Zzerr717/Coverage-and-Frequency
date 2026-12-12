const cityCoords = {
  "Knoxville": { lat: 35.9606, lng: -83.9207 },
  "Powell": { lat: 36.0312, lng: -84.0291 },
  "Clinton": { lat: 36.1034, lng: -84.1319 },
  "Oak Ridge": { lat: 36.0104, lng: -84.2696 },
  "Oneida": { lat: 36.4987, lng: -84.5105 },
  "Wartburg": { lat: 36.1045, lng: -84.5908 },
  "Oliver Springs": { lat: 36.0384, lng: -84.3416 },
  "Huntsville": { lat: 36.4106, lng: -84.4905 },
  "Heiskell": { lat: 36.0851, lng: -84.0566 },
  "Helenwood": { lat: 36.4201, lng: -84.5405 },
  "Harriman": { lat: 35.9340, lng: -84.5519 },
  "Sunbright": { lat: 36.2462, lng: -84.6716 },
  "Coalfield": { lat: 36.0334, lng: -84.4516 },
  "Winfield": { lat: 36.5645, lng: -84.4555 },
  "Pioneer": { lat: 36.4323, lng: -84.3122 }
};

const stores = [
  {name:"WEIGEL'S #20 / 322550", city:"Powell", address:"2119 West Emory Road, Powell, TN 37849", coverage:2, frequency:3, occm:"HV"},
  {name:"GIT-N-GO MKT. #1 / 322619", city:"Clinton", address:"1106 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:2, frequency:3, occm:"HV"},
  {name:"GIT N GO 2 / 322629", city:"Clinton", address:"501 South Charles G Seivers Boulevard, Clinton, TN 37716", coverage:3, frequency:4, occm:"SV"},
  {name:"WEIGEL'S #12 / 322674", city:"Knoxville", address:"5621 Western Avenue, Knoxville, TN 37921", coverage:3, frequency:4, occm:"SV"},
  {name:"WEIGEL'S #45 / 355807", city:"Knoxville", address:"7801 Oak Ridge Highway, Knoxville, TN 37931", coverage:3, frequency:4, occm:"SV"},
  {name:"THE LOCAL MARKET #112 / 597906", city:"Knoxville", address:"7322 Oak Ridge Highway, Knoxville, TN 37931", coverage:1, frequency:1, occm:"LV"},
  {name:"KENJO #21 / 601638", city:"Knoxville", address:"8901 Oak Ridge Highway, Knoxville, TN 37931", coverage:2, frequency:2, occm:"NV"},
  {name:"WEIGEL'S #36 / 641114", city:"Oak Ridge", address:"2385 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:2, frequency:3, occm:"HV"},
  {name:"WEIGEL'S #49 / 693691", city:"Knoxville", address:"8410 Middlebrook Pike, Knoxville, TN 37923", coverage:3, frequency:4, occm:"SV"},
  {name:"WEIGEL'S #30 / 830436", city:"Knoxville", address:"1000 North Cedar Bluff Road, Knoxville, TN 37923", coverage:3, frequency:4, occm:"SV"},
  {name:"GIT N GO 3 / 830472", city:"Clinton", address:"638 Clinch Avenue, Clinton, TN 37716", coverage:3, frequency:4, occm:"SV"},
  {name:"WEIGEL'S #32 / 830621", city:"Knoxville", address:"9148 Fox Lonas Road Northwest, Knoxville, TN 37923", coverage:3, frequency:4, occm:"SV"},
  {name:"PILOT TRAVEL #403 / 167910", city:"Heiskell", address:"1915 East Raccoon Valley Drive, Heiskell, TN 37754", coverage:2, frequency:3, occm:"HV"},
  {name:"KENJO MKT #37 / 162306", city:"Oak Ridge", address:"1395 TURNPIKE, Oak Ridge, TN 37830", coverage:2, frequency:3, occm:"HV"},
  {name:"MIKE'S SERVICE STATI / 734409", city:"Oneida", address:"18810 Alberta Street, Oneida, TN 37841", coverage:1, frequency:1, occm:"LV"},
  {name:"SMOKEY'S TOBACCO OUT / 854547", city:"Helenwood", address:"14450 Scott Highway, Helenwood, TN 37755", coverage:2, frequency:3, occm:"HV"},
  {name:"LOVELL SHELL / 861078", city:"Knoxville", address:"512 Lovell Road, Knoxville, TN 37932", coverage:1, frequency:1, occm:"LV"},
  {name:"MAPCO # 420882 / 883964", city:"Knoxville", address:"7301 Middlebrook Pike, Knoxville, TN 37909", coverage:2, frequency:3, occm:"HV"},
  {name:"BIG ORANGE COUNTRY S / 935312", city:"Oneida", address:"19803 Alberta Street, Oneida, TN 37841", coverage:2, frequency:3, occm:"HV"},
  {name:"LEE'S FOOD MART #17 / 970237", city:"Wartburg", address:"222 Mill Street, Wartburg, TN 37887", coverage:1, frequency:1, occm:"LV"},
  {name:"WEIGEL'S #63 / 036589", city:"Knoxville", address:"9729 Middlebrook Pike, Knoxville, TN 37931", coverage:3, frequency:4, occm:"SV"},
  {name:"LEE'S FOOD MART #6 / 057397", city:"Oneida", address:"15872 Scott Highway, Oneida, TN 37841", coverage:1, frequency:1, occm:"LV"},
  {name:"LEE'S FOOD MART #20 / 057418", city:"Huntsville", address:"545 Baker Highway, Huntsville, TN 37756", coverage:1, frequency:1, occm:"LV"},
  {name:"LEE'S FOOD MART #24 / 057428", city:"Winfield", address:"24550 Scott Highway, Winfield, TN 37892", coverage:2, frequency:2, occm:"NV"},
  {name:"LEE'S FOOD MART #25 / 057433", city:"Oneida", address:"976 West 3rd Avenue, Oneida, TN 37841", coverage:1, frequency:1, occm:"LV"},
  {name:"MURPHY EXPRESS #8539 - K / 143157", city:"Oneida", address:"19743 Alberta Street, Oneida, TN 37841", coverage:2, frequency:3, occm:"HV"},
  {name:"Snack N Pack / 223708", city:"Coalfield", address:"5707 Knoxville Highway, Coalfield, TN 37719", coverage:2, frequency:2, occm:"NV"},
  {name:"FAST TRACK MKT #6 / 174150", city:"Harriman", address:"1705 Morgan County Highway, Harriman, TN 37748", coverage:1, frequency:1, occm:"LV"},
  {name:"WEIGELS #71 / 175626", city:"Knoxville", address:"10625 Hardin Valley Road, Knoxville, TN 37932", coverage:3, frequency:4, occm:"SV"},
  {name:"SMARTSERV #2 / 211388", city:"Clinton", address:"779 North Main Street, Clinton, TN 37716", coverage:1, frequency:1, occm:"LV"},
  {name:"WEIGEL'S #74 / 267446", city:"Knoxville", address:"1405 Lovell Road, Knoxville, TN 37932", coverage:3, frequency:4, occm:"SV"},
  {name:"CLINTON HIGHWAY SHELL / 286801", city:"Knoxville", address:"6730 Clinton Highway, Knoxville, TN 37912", coverage:1, frequency:1, occm:"LV"},
  {name:"EXPRESS MARKET & DELI / 287926", city:"Huntsville", address:"1128 Howard Baker Highway, Huntsville, TN 37756", coverage:2, frequency:2, occm:"NV"},
  {name:"POWELL SHELL / 329668", city:"Powell", address:"7135 Clinton Highway, Powell, TN 37849", coverage:1, frequency:1, occm:"LV"},
  {name:"TIGER FOOD MART / 316461", city:"Sunbright", address:"8110 Morgan County Highway, Sunbright, TN 37872", coverage:2, frequency:2, occm:"NV"},
  {name:"J&C MARKET / 316590", city:"Oak Ridge", address:"99 East Tennessee Avenue, Oak Ridge, TN 37830", coverage:2, frequency:3, occm:"HV"},
  {name:"BREAD BOX #3471 / 510238", city:"Oak Ridge", address:"680 Emory Valley Road, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"BREAD BOX #3474 / 510260", city:"Knoxville", address:"1606 Lovell Road, Knoxville, TN 37932", coverage:2, frequency:2, occm:"NV"},
  {name:"RBS INC. MARATHON / 512295", city:"Clinton", address:"1060 Edgemoor Road, Clinton, TN 37716", coverage:2, frequency:2, occm:"NV"},
  {name:"WEIGEL'S #79 / 966663", city:"Oak Ridge", address:"417 South Illinois Avenue, Oak Ridge, TN 37830", coverage:3, frequency:4, occm:"SV"},
  {name:"GROVE MARKET / 290463", city:"Oak Ridge", address:"133 Randolph Road, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"LEE'S FOOD MART # 26 / A83249", city:"Huntsville", address:"6778 Howard Baker Highway, Huntsville, TN 37756", coverage:1, frequency:1, occm:"LV"},
  {name:"27 QUICKSTOP / A30309", city:"Wartburg", address:"3911 Morgan County Highway, Wartburg, TN 37887", coverage:1, frequency:1, occm:"LV"},
  {name:"MIDDLEBROOK LIQUOR STORE / A31015", city:"Knoxville", address:"7431 Middlebrook Pike, Knoxville, TN 37909", coverage:1, frequency:1, occm:"LV"},
  {name:"MACK'S DISCOUNT TOBACCO & FOOD MART / AB4750", city:"Clinton", address:"1974 Oak Ridge Highway, Clinton, TN 37716", coverage:2, frequency:3, occm:"HV"},
  {name:"SPEEDWAY #45926 / A36740", city:"Knoxville", address:"617 Lovell Road, Knoxville, TN 37932", coverage:2, frequency:3, occm:"HV"},
  {name:"COALFIELD MARATHON / A25759", city:"Oliver Springs", address:"6109 Knoxville Highway, Oliver Springs, TN 37840", coverage:2, frequency:2, occm:"NV"},
  {name:"SHELL / A25819", city:"Knoxville", address:"5328 Pleasant Ridge Road, Knoxville, TN 37912", coverage:2, frequency:2, occm:"NV"},
  {name:"WEIGEL'S #82 / A44142", city:"Powell", address:"2340 Clinton Highway, Powell, TN 37849", coverage:3, frequency:4, occm:"SV"},
  {name:"KARNS FOOD MART / A52109", city:"Knoxville", address:"7551 Oak Ridge Highway, Knoxville, TN 37931", coverage:2, frequency:2, occm:"NV"},
  {name:"SMOKER FRIENDLY #1 / B03795", city:"Oliver Springs", address:"321 East Tri County Boulevard, Oliver Springs, TN 37840", coverage:3, frequency:4, occm:"SV"},
  {name:"SMOKER FRIENDLY #4 / B03798", city:"Clinton", address:"933 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:3, frequency:4, occm:"SV"},
  {name:"SMOKER FRIENDLY #2 / B03809", city:"Oliver Springs", address:"966 East Tri County Boulevard, Oliver Springs, TN 37840", coverage:2, frequency:3, occm:"HV"},
  {name:"SMOKER FRIENDLY #3 / B03812", city:"Wartburg", address:"306 Watertank Hill Road, Wartburg, TN 37887", coverage:3, frequency:4, occm:"SV"},
  {name:"MURPHY USA #7661 / B07418", city:"Knoxville", address:"6783 Clinton Highway, Knoxville, TN 37912", coverage:2, frequency:3, occm:"HV"},
  {name:"PILOT TRAVEL #1577 / B12375", city:"Pioneer", address:"106 Comfort Lane, Pioneer, TN 37847", coverage:2, frequency:3, occm:"HV"},
  {name:"WAL MART NB WIM 3959 / B19836", city:"Knoxville", address:"3120 McKamey Road, Knoxville, TN 37921", coverage:2, frequency:2, occm:"NV"},
  {name:"EZ STOP #30 / B21402", city:"Powell", address:"7323 Clinton Highway, Powell, TN 37849", coverage:2, frequency:3, occm:"HV"},
  {name:"Turnpike Liquor Store / B24957", city:"Oak Ridge", address:"331 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"RACEWAY #6759 / B30476", city:"Knoxville", address:"9002 Oak Ridge Highway, Knoxville, TN 37931", coverage:2, frequency:2, occm:"NV"},
  {name:"ONEIDA Food Mart / B33289", city:"Oneida", address:"18360 Alberta Street, Oneida, TN 37841", coverage:2, frequency:2, occm:"NV"},
  {name:"CHILL STOP MARKET / B34934", city:"Oak Ridge", address:"1000 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"SPEEDWAY #45900 / B35325", city:"Clinton", address:"2148 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:2, frequency:3, occm:"HV"},
  {name:"PRICELESS FOODS #44 / B39220", city:"Oak Ridge", address:"691 Emory Valley Road, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"PETROS MARATHON / B42460", city:"Oliver Springs", address:"4250 Knoxville Highway, Oliver Springs, TN 37840", coverage:2, frequency:2, occm:"NV"},
  {name:"WEIGEL'S #89 / B42582", city:"Powell", address:"7565 Clinton Highway, Powell, TN 37849", coverage:3, frequency:4, occm:"SV"},
  {name:"WESTERN TOBACCO AND BEER / B44517", city:"Knoxville", address:"5746 Western Avenue, Knoxville, TN 37921", coverage:2, frequency:2, occm:"NV"},
  {name:"JB WINE & SPIRITS / B54832", city:"Oak Ridge", address:"202 South Illinois Avenue, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"Main Stop / B55032", city:"Wartburg", address:"1189 Main Street, Wartburg, TN 37887", coverage:2, frequency:2, occm:"NV"},
  {name:"KENJO MARKET #50 / B62626", city:"Oliver Springs", address:"557 East Tri County Boulevard, Oliver Springs, TN 37840", coverage:2, frequency:2, occm:"NV"},
  {name:"HEISKELL MARKET AND DELI / B65124", city:"Heiskell", address:"9443 Heiskell Road, Heiskell, TN 37754", coverage:1, frequency:1, occm:"LV"},
  {name:"NEIGHBORHOOD MARKET / B69443", city:"Oak Ridge", address:"400 South Illinois Avenue, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"DASH N' GO / B71351", city:"Knoxville", address:"10636 Hardin Valley Road, Knoxville, TN 37932", coverage:2, frequency:2, occm:"NV"},
  {name:"HOUCHENS IGA #41 / B75758", city:"Wartburg", address:"1014 Main Street, Wartburg, TN 37887", coverage:1, frequency:1, occm:"LV"},
  {name:"ROCKY TOP MARKETS #938 / B80980", city:"Clinton", address:"950 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:2, frequency:2, occm:"NV"},
  {name:"ROCKY TOP MARKETS #934 / B80984", city:"Knoxville", address:"2064 Castaic Lane & PELL, Knoxville, TN 37932", coverage:2, frequency:3, occm:"HV"},
  {name:"ROCKY TOP MARKETS #903 / B80989", city:"Oak Ridge", address:"1190 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"ROCKY TOP MARKETS #905 / B80994", city:"Oak Ridge", address:"20 Jefferson Avenue, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"ROCKY TOP MARKETS / B87528", city:"Wartburg", address:"520 Main Street, Wartburg, TN 37887", coverage:2, frequency:2, occm:"NV"},
  {name:"Smoking Joe Tobacco / B87834", city:"Oak Ridge", address:"122 East Division Road, Oak Ridge, TN 37830", coverage:2, frequency:3, occm:"HV"},
  {name:"Ian's Market #73 / B99057", city:"Knoxville", address:"7154 Oak Ridge Highway, Knoxville, TN 37931", coverage:2, frequency:2, occm:"NV"},
  {name:"CASEY'S #4207 / BB5550", city:"Knoxville", address:"421 North Cedar Bluff Road, Knoxville, TN 37923", coverage:2, frequency:3, occm:"HV"},
  {name:"CASEY'S #4209 / BB6111", city:"Knoxville", address:"6804 Clinton Highway, Knoxville, TN 37921", coverage:2, frequency:2, occm:"NV"},
  {name:"CASEY'S #4215 / BB6618", city:"Knoxville", address:"5800 Western Avenue, Knoxville, TN 37921", coverage:2, frequency:2, occm:"NV"},
  {name:"CASEY'S #4214 / BB6958", city:"Knoxville", address:"8541 Middlebrook Pike, Knoxville, TN 37923", coverage:3, frequency:4, occm:"SV"},
  {name:"Clinch Market & Deli / C03701", city:"Clinton", address:"185 Clinch Avenue, Clinton, TN 37716", coverage:2, frequency:2, occm:"NV"},
  {name:"ONE STOP MARKET / C06503", city:"Clinton", address:"463 North Main Street, Clinton, TN 37716", coverage:2, frequency:2, occm:"NV"},
  {name:"POPPA'S QUIK STOP #12 / C06950", city:"Huntsville", address:"8944 Baker Highway, Huntsville, TN 37756", coverage:2, frequency:3, occm:"HV"},
  {name:"Oak Ridge Vape & Smoke / C07451", city:"Oak Ridge", address:"21 Jefferson Avenue, Oak Ridge, TN 37830", coverage:2, frequency:3, occm:"HV"},
  {name:"ONEIDA FOODMART INC. / C11620", city:"Oneida", address:"3355 Coopertown Road, Oneida, TN 37841", coverage:1, frequency:1, occm:"LV"},
  {name:"Ians Market 94 / C12381", city:"Powell", address:"601 Edgemoor Road, Powell, TN 37849", coverage:2, frequency:2, occm:"NV"},
  {name:"Sam's Market / C14921", city:"Oliver Springs", address:"1304 East Tri County Boulevard, Oliver Springs, TN 37840", coverage:1, frequency:1, occm:"LV"},
  {name:"WEIGEL'S #104 / C18773", city:"Oak Ridge", address:"118 Union Valley Road, Oak Ridge, TN 37830", coverage:3, frequency:4, occm:"SV"},
  {name:"DOWNTOWN MARATHON / C23741", city:"Oliver Springs", address:"704 Main Street, Oliver Springs, TN 37840", coverage:2, frequency:2, occm:"NV"},
  {name:"Wartburg Discount Tobacco & Vape / C24972", city:"Wartburg", address:"2470 Morgan County Highway, Wartburg, TN 37887", coverage:1, frequency:1, occm:"LV"},
  {name:"EXXON LEES FOOD MART / C25172", city:"Knoxville", address:"8929 Oak Ridge Highway, Knoxville, TN 37931", coverage:1, frequency:1, occm:"LV"},
  {name:"A TO Z MARKET / C25384", city:"Oliver Springs", address:"1236 East Tri County Boulevard, Oliver Springs, TN 37840", coverage:1, frequency:1, occm:"LV"},
  {name:"Eagle Smoke Shop / C26278", city:"Clinton", address:"1112 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:1, frequency:1, occm:"LV"},
  {name:"1 Eleven Vape and Smoke / C26629", city:"Powell", address:"7217 Clinton Highway ste c, Powell, TN 37849", coverage:1, frequency:1, occm:"LV"},
  {name:"CASEY'S #4293 / C31000", city:"Knoxville", address:"2835 Schaad Road, Knoxville, TN 37921", coverage:3, frequency:4, occm:"SV"},
  {name:"Galaxy E Smoke #5 / C33641", city:"Clinton", address:"926 North Charles G Seivers Boulevard, Clinton, TN 37716", coverage:1, frequency:1, occm:"LV"},
  {name:"Choice Tobacco And Beer / C35852", city:"Knoxville", address:"6663 Oak Ridge Highway, Knoxville, TN 37931", coverage:1, frequency:1, occm:"LV"},
  {name:"GASMART / C36651", city:"Oak Ridge", address:"798 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"IN-N-OUT MARKET #2 / C44063", city:"Knoxville", address:"7501 Middlebrook Pike, Knoxville, TN 37909", coverage:2, frequency:2, occm:"NV"},
  {name:"QUICK STOP FOODMART / C44459", city:"Oak Ridge", address:"30 Jefferson Avenue, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"Total Liquor and Wine / C47565", city:"Oak Ridge", address:"2079 Oak Ridge Turnpike, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"Kwik Stop Food Mart / C52854", city:"Oak Ridge", address:"98 Arkansas Avenue, Oak Ridge, TN 37830", coverage:1, frequency:1, occm:"LV"},
  {name:"C & G Market / C53772", city:"Oak Ridge", address:"692 Emory Valley Road, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"Choice Smoke Shop / C55202", city:"Knoxville", address:"9627 Countryside Center Lane, Knoxville, TN 37931", coverage:1, frequency:1, occm:"LV"},
  {name:"Karns Market / C57195", city:"Knoxville", address:"6335 West Emory Road, Knoxville, TN 37931", coverage:1, frequency:1, occm:"LV"},
  {name:"Western Liquor & Wine / C60221", city:"Knoxville", address:"6050 Western Avenue, Knoxville, TN 37921", coverage:1, frequency:1, occm:"LV"},
  {name:"Poppa's Liquor / C61060", city:"Oneida", address:"19850 Alberta Street Unit 104, Oneida, TN 37841", coverage:2, frequency:2, occm:"NV"},
  {name:"CASEY'S #4634 / C61317", city:"Oneida", address:"18375 Alberta Street, Oneida, TN 37841", coverage:2, frequency:2, occm:"NV"},
  {name:"Powell Smoke Shop / C64285", city:"Powell", address:"7603 Clinton Highway ste 1, Powell, TN 37849", coverage:3, frequency:4, occm:"SV"},
  {name:"Corner Market / C65242", city:"Knoxville", address:"7325 Middlebrook Pike, Knoxville, TN 37909", coverage:2, frequency:2, occm:"NV"},
  {name:"Quik Mart / C65752", city:"Oak Ridge", address:"200 South Illinois Avenue, Oak Ridge, TN 37830", coverage:2, frequency:2, occm:"NV"},
  {name:"Powell Tobacco & Beer / C66704", city:"Powell", address:"2305 West Emory Road, Powell, TN 37849", coverage:2, frequency:2, occm:"NV"},
  {name:"Orbit Express #4 / C68094", city:"Powell", address:"2116 West Emory Road, Powell, TN 37849", coverage:2, frequency:2, occm:"NV"},
  {name:"CEDAR CORNER MARKET / C79169", city:"Knoxville", address:"9133 Executive Park Drive, Knoxville, TN 37923", coverage:1, frequency:1, occm:"LV"}
].map(s => ({
  ...s,
  lat: cityCoords[s.city]?.lat || 35.96,
  lng: cityCoords[s.city]?.lng || -83.92
}));

let data = JSON.parse(localStorage.getItem('routeData') || '{}');
let lastAction = null;
let plannedRoute = null;
let cyclePlan = null;
let selectedDayStores = null;

function getStoreData(name) {
  if (!data[name]) data[name] = { visits: 0, lastVisit: null };
  return data[name];
}

function getRemaining(store) {
  const d = getStoreData(store.name);
  const freqLeft = Math.max(0, store.frequency - d.visits);
  const covLeft = Math.max(0, store.coverage - d.visits);
  return { freqLeft, covLeft, totalLeft: freqLeft };
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function nearestNeighbor(storesList, startLat = 36.03, startLng = -84.03) {
  if (!storesList.length) return [];
  const remaining = [...storesList];
  const route = [];
  let currentLat = startLat;
  let currentLng = startLng;

  while (remaining.length && route.length < 9) {
    let nearestIdx = 0;
    let nearestDist = Infinity;
    remaining.forEach((s, i) => {
      const dist = haversine(currentLat, currentLng, s.lat, s.lng);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = i;
      }
    });
    const next = remaining.splice(nearestIdx, 1)[0];
    route.push(next);
    currentLat = next.lat;
    currentLng = next.lng;
  }
  return route;
}

function logVisit(name) {
  const s = getStoreData(name);
  lastAction = { name, prevVisits: s.visits, prevDate: s.lastVisit };
  s.visits++;
  s.lastVisit = new Date().toLocaleDateString();
  if (!Array.isArray(s.visitHistory)) s.visitHistory = [];
  s.visitHistory.push(new Date().toISOString());
  localStorage.setItem('routeData', JSON.stringify(data));
  document.getElementById('undoBtn').style.display = 'block';
  render();
}

function undoLast() {
  if (!lastAction) return;
  const s = getStoreData(lastAction.name);
  s.visits = lastAction.prevVisits;
  s.lastVisit = lastAction.prevDate;
  if (Array.isArray(s.visitHistory) && s.visitHistory.length) s.visitHistory.pop();
  localStorage.setItem('routeData', JSON.stringify(data));
  lastAction = null;
  document.getElementById('undoBtn').style.display = 'none';
  render();
}

function openRoute(stops) {
  if (!stops || stops.length === 0) return alert('No stores for this route.');
  const addresses = stops.slice(0, 9).map(s => encodeURIComponent(s.address));
  window.open(`https://www.google.com/maps/dir/${addresses.join('/')}`, '_blank');
}

function getPrioritizedStores() {
  return stores
    .map(s => ({ ...s, ...getRemaining(s) }))
    .filter(s => s.totalLeft > 0)
    .sort((a, b) => {
      if (b.covLeft !== a.covLeft) return b.covLeft - a.covLeft;
      if (b.freqLeft !== a.freqLeft) return b.freqLeft - a.freqLeft;
      return a.city.localeCompare(b.city);
    });
}

function planToday() {
  const needing = getPrioritizedStores();
  plannedRoute = nearestNeighbor(needing);
  if (!plannedRoute.length) return alert('All frequency targets are met!');
  snapshotRouteVisits(plannedRoute);
  cyclePlan = null;
  selectedDayStores = null;
  document.getElementById('clearPlanBtn').style.display = 'block';
  document.getElementById('routeBtn').style.display = 'block';
  document.getElementById('cycleView').style.display = 'none';
  document.getElementById('replanBtn').style.display = 'none';
  render();
}

function generateCyclePlan() {
  const needing = getPrioritizedStores();
  if (!needing.length) return alert('All frequency targets are already met!');

  const schedule = [];
  let remaining = [...needing];
  const startDate = new Date(2027, 0, 4);
  const maxDays = 8 * 5;

  for (let dayNum = 0; dayNum < maxDays && remaining.length; dayNum++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + Math.floor(dayNum / 5) * 7 + (dayNum % 5));

    const dayStores = nearestNeighbor(remaining);
    remaining = remaining.filter(s => !dayStores.includes(s));

    if (dayStores.length) {
      schedule.push({ date, stores: dayStores });
    }
  }

  cyclePlan = schedule;
  plannedRoute = null;
  selectedDayStores = null;
  document.getElementById('cycleView').style.display = 'block';
  document.getElementById('clearPlanBtn').style.display = 'block';
  document.getElementById('replanBtn').style.display = 'block';
  document.getElementById('routeBtn').style.display = 'none';
  document.getElementById('routeVisual').style.display = 'none';
  render();
}

function showDayStores(index) {
  if (!cyclePlan || !cyclePlan[index]) return;
  selectedDayStores = cyclePlan[index].stores;
  snapshotRouteVisits(selectedDayStores);
  plannedRoute = null;
  document.getElementById('routeBtn').style.display = 'block';
  render(index);
}

function clearPlan() {
  destroyRouteMap();
  plannedRoute = null;
  cyclePlan = null;
  selectedDayStores = null;
  document.getElementById('clearPlanBtn').style.display = 'none';
  document.getElementById('routeBtn').style.display = 'none';
  document.getElementById('replanBtn').style.display = 'none';
  document.getElementById('routeVisual').style.display = 'none';
  document.getElementById('cycleView').style.display = 'none';
  render();
}

// ---- Embedded route map (Leaflet + OpenStreetMap) --------------------------
let routeMap = null;
let routeVisitBaseline = {};

function snapshotRouteVisits(stops) {
  routeVisitBaseline = {};
  (stops || []).forEach(st => { routeVisitBaseline[st.name] = getStoreData(st.name).visits || 0; });
}

function destroyRouteMap() {
  if (routeMap) {
    try { routeMap.remove(); } catch (e) { /* container already gone */ }
    routeMap = null;
  }
}

// A stop counts as visited on this route if its visit count went up since the
// route (or day) was planned.
function routeStopVisited(store) {
  const base = routeVisitBaseline[store.name] || 0;
  return (getStoreData(store.name).visits || 0) > base;
}

// Stores only have city-level coordinates, so stops in the same city would
// stack exactly. Spread them on a small deterministic circle around the city.
function getRouteMapPoints(stops) {
  const groups = {};
  stops.forEach((st, i) => {
    const key = st.lat + ',' + st.lng;
    (groups[key] = groups[key] || []).push(i);
  });
  return stops.map((st, i) => {
    const group = groups[st.lat + ',' + st.lng];
    let lat = st.lat, lng = st.lng;
    if (group.length > 1) {
      const k = group.indexOf(i);
      const angle = -Math.PI / 2 + (2 * Math.PI * k) / group.length;
      const radius = 0.006 + 0.0015 * Math.max(0, group.length - 6); // degrees (~0.7 km)
      lat += radius * Math.sin(angle);
      lng += (radius * Math.cos(angle)) / Math.cos(st.lat * Math.PI / 180);
    }
    return { store: st, index: i, lat, lng, visited: routeStopVisited(st) };
  });
}

function routePopupHtml(pt) {
  const st = pt.store;
  const d = getStoreData(st.name);
  const rem = getRemaining(st);
  const status = pt.visited
    ? '<span class="pop-status done">✓ Visited on this route</span>'
    : '<span class="pop-status todo">Not yet visited on this route</span>';
  return '<div class="route-popup"><strong>Stop ' + (pt.index + 1) + ': ' + escapeHtml(st.name) + '</strong><br>' +
    escapeHtml(st.city) + ' • ' + escapeHtml(st.address.split(',')[0]) + '<br>' +
    'Visits: ' + (d.visits || 0) + ' / ' + st.frequency +
    (rem.totalLeft > 0 ? ' (' + rem.totalLeft + ' left)' : ' ✓ frequency met') + '<br>' +
    status + '</div>';
}

function renderRouteMap(stops, title) {
  const visual = document.getElementById('routeVisual');
  if (!visual || !stops || !stops.length) return;
  destroyRouteMap();

  const wrap = document.createElement('div');
  wrap.id = 'routeMapWrap';
  visual.appendChild(wrap);

  const points = getRouteMapPoints(stops);
  const sameCity = points.length > 1 && points.some((p, i) => points.some((q, j) => i !== j && p.store.city === q.store.city));
  const note = sameCity
    ? '<div class="route-map-note">Stores share city-level locations, so stops in the same city are spaced slightly around that city.</div>'
    : '';
  const legend = '<div class="route-map-legend"><span><span class="dot todo"></span>To visit</span>' +
    '<span><span class="dot done"></span>Visited on this route</span><span>' + points.filter(p => p.visited).length + ' of ' + points.length + ' stops visited</span></div>';

  if (typeof L === 'undefined') {
    wrap.innerHTML = '<div class="route-map-fallback">Map unavailable (the map library could not be loaded, e.g. offline). ' +
      'The stop list above shows the route in order.</div>';
    return;
  }

  wrap.innerHTML = '<div id="routeMap" aria-label="' + escapeHtml(title || 'Route map') + '"></div>' + legend + note;
  try {
    routeMap = L.map('routeMap', { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(routeMap);

    const latlngs = points.map(p => [p.lat, p.lng]);
    if (latlngs.length > 1) {
      L.polyline(latlngs, { color: '#8957e5', weight: 4, opacity: 0.85, dashArray: '8 6' }).addTo(routeMap);
    }
    points.forEach(p => {
      const label = String(p.index + 1);
      const icon = L.divIcon({
        className: 'route-marker' + (p.visited ? ' done' : ''),
        html: '<div class="pin">' + label + '</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });
      L.marker([p.lat, p.lng], { icon, title: (p.index + 1) + '. ' + p.store.name, zIndexOffset: p.visited ? 0 : 100 })
        .bindPopup(routePopupHtml(p))
        .addTo(routeMap);
    });

    if (latlngs.length === 1) routeMap.setView(latlngs[0], 13);
    else routeMap.fitBounds(L.latLngBounds(latlngs), { padding: [30, 30] });
    setTimeout(() => { if (routeMap) routeMap.invalidateSize(); }, 0);
  } catch (e) {
    destroyRouteMap();
    wrap.innerHTML = '<div class="route-map-fallback">Map could not be displayed. The stop list above shows the route in order.</div>';
  }
}

// ---- Cycle progress + export ----------------------------------------------
// The app has no stored cycle start/end dates: the header labels the cycle
// "January – February" and the 8-week plan starts Mon Jan 4, 2027. The cycle
// window used for pacing is Jan 1 – Feb 28, 2027 (end exclusive Mar 1, 2027),
// in local time.
const CYCLE_INFO = {
  label: 'January – February Cycle',
  start: new Date(2027, 0, 1),
  end: new Date(2027, 2, 1)
};
let cycleProgressOpen = false;

function toLocalISODate(d) {
  const pad = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function getCycleTiming(now = new Date()) {
  const start = CYCLE_INFO.start.getTime();
  const end = CYCLE_INFO.end.getTime();
  const totalDays = Math.round((end - start) / 86400000);
  const elapsed = Math.min(1, Math.max(0, (now.getTime() - start) / (end - start)));
  const phase = now.getTime() < start ? 'before' : (now.getTime() >= end ? 'after' : 'during');
  const dayOfCycle = phase === 'during'
    ? Math.floor((now.getTime() - start) / 86400000) + 1
    : (phase === 'before' ? 0 : totalDays);
  return { elapsed, phase, totalDays, dayOfCycle };
}

// Pace rule: required visits are spread evenly across the cycle, so visit k of
// a store needing F visits is due by the end of its slice (at fraction k / F of
// the cycle). Visits due by now = floor(F * elapsed fraction). A store is
// "behind" when it has logged fewer visits than are due by now.
function visitsDueByNow(frequency, elapsed) {
  return Math.min(frequency, Math.floor(frequency * elapsed + 1e-9));
}

function computeCycleProgress(now = new Date()) {
  const timing = getCycleTiming(now);
  const rows = stores.map(store => {
    const d = getStoreData(store.name);
    const visits = d.visits || 0;
    const required = store.frequency;
    const remaining = Math.max(0, required - visits);
    const dueByNow = visitsDueByNow(required, timing.elapsed);
    const complete = remaining === 0;
    const behind = !complete && visits < dueByNow;
    return {
      name: store.name,
      city: store.city,
      address: store.address,
      occm: store.occm,
      coverage: store.coverage,
      frequency: required,
      visits,
      lastVisit: d.lastVisit || null,
      required,
      remaining,
      coverageRemaining: Math.max(0, store.coverage - visits),
      extraVisits: Math.max(0, visits - required),
      dueByNow,
      behindBy: behind ? dueByNow - visits : 0,
      complete,
      behind,
      status: complete ? 'complete' : (behind ? 'behind' : 'on-track')
    };
  });

  const totalRequired = rows.reduce((a, r) => a + r.required, 0);
  const totalCompleted = rows.reduce((a, r) => a + Math.min(r.visits, r.required), 0);
  const totalVisitsLogged = rows.reduce((a, r) => a + r.visits, 0);
  const summary = {
    totalStores: rows.length,
    totalRequiredVisits: totalRequired,
    completedVisits: totalCompleted,
    totalVisitsLogged,
    remainingVisits: totalRequired - totalCompleted,
    percentComplete: totalRequired ? Math.round((totalCompleted / totalRequired) * 1000) / 10 : 100,
    storesComplete: rows.filter(r => r.complete).length,
    storesBehind: rows.filter(r => r.behind).length,
    storesOnTrack: rows.filter(r => !r.complete && !r.behind).length,
    visitsDueByNow: rows.reduce((a, r) => a + r.dueByNow, 0)
  };

  return {
    cycle: {
      label: CYCLE_INFO.label,
      start: toLocalISODate(CYCLE_INFO.start),
      end: toLocalISODate(new Date(CYCLE_INFO.end.getTime() - 86400000)),
      phase: timing.phase,
      totalDays: timing.totalDays,
      dayOfCycle: timing.dayOfCycle,
      elapsedPercent: Math.round(timing.elapsed * 1000) / 10,
      asOf: now.toISOString(),
      behindRule: 'Visits are spread evenly across the cycle; visit k of F is due by fraction k/F of the cycle. dueByNow = floor(F * elapsedFraction). A store is behind when visits < dueByNow and it is not complete.'
    },
    summary,
    stores: rows
  };
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const STATUS_LABELS = { complete: 'Complete', 'on-track': 'On track', behind: 'Behind' };

function getCycleCountdown(now = new Date()) {
  const start = CYCLE_INFO.start, end = CYCLE_INFO.end;
  const totalDays = Math.round((end - start) / 86400000);
  const dayMs = 86400000;
  // Compare calendar dates (DST-safe via UTC day numbers).
  const dayNum = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / dayMs;
  const today = dayNum(now);
  if (today < dayNum(start)) {
    const n = dayNum(start) - today;
    return { phase: 'before', days: n, totalDays,
      main: 'Starts in ' + n + ' day' + (n === 1 ? '' : 's') + ' · ' + totalDays + '-day cycle',
      sub: 'Starts ' + toLocalISODate(start) };
  }
  const lastDay = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 1);
  if (today >= dayNum(end)) {
    return { phase: 'after', days: 0, totalDays, main: 'Cycle ended', sub: 'Ended ' + toLocalISODate(lastDay) };
  }
  const left = dayNum(end) - today; // includes today
  const dayOf = today - dayNum(start) + 1;
  return { phase: 'during', days: left, totalDays,
    main: left + ' day' + (left === 1 ? '' : 's') + ' left in cycle',
    sub: 'Day ' + dayOf + ' of ' + totalDays + ' • ends ' + toLocalISODate(lastDay) };
}

function buildCycleVisual(c, s) {
  const pct = Math.min(100, s.percentComplete);
  const pacePct = Math.min(100, Math.max(0, c.elapsedPercent));
  const expectedVisits = Math.round(s.totalRequiredVisits * pacePct / 10) / 10;
  const R = 44, CIRC = 2 * Math.PI * R;
  const dash = (CIRC * pct / 100).toFixed(2);
  const paceAngle = (-90 + 360 * pacePct / 100) * Math.PI / 180;
  const px1 = (52 + (R - 9) * Math.cos(paceAngle)).toFixed(2), py1 = (52 + (R - 9) * Math.sin(paceAngle)).toFixed(2);
  const px2 = (52 + (R + 9) * Math.cos(paceAngle)).toFixed(2), py2 = (52 + (R + 9) * Math.sin(paceAngle)).toFixed(2);

  let paceStatus;
  if (c.phase === 'before') paceStatus = '<div class="pace-status">Cycle has not started yet • pace tracking begins ' + c.start + '</div>';
  else {
    const diff = Math.round((s.completedVisits - expectedVisits) * 10) / 10;
    if (diff >= 0) paceStatus = '<div class="pace-status ahead">On pace or ahead • ' + diff + ' visit' + (diff === 1 ? '' : 's') + ' above expected (' + expectedVisits + ')</div>';
    else paceStatus = '<div class="pace-status behind">Behind overall pace • ' + Math.abs(diff) + ' visit' + (Math.abs(diff) === 1 ? '' : 's') + ' below expected (' + expectedVisits + ')</div>';
  }

  return '<div class="cycle-visual">' +
    '<svg class="progress-ring" viewBox="0 0 104 104" role="img" aria-label="' + pct + '% of required visits completed">' +
      '<circle class="ring-bg" cx="52" cy="52" r="' + R + '" fill="none" stroke-width="10"></circle>' +
      (pct > 0 ? '<circle class="ring-fg" cx="52" cy="52" r="' + R + '" fill="none" stroke-width="10" stroke-linecap="round" ' +
        'stroke-dasharray="' + dash + ' ' + CIRC.toFixed(2) + '" transform="rotate(-90 52 52)"></circle>' : '') +
      (c.phase === 'before' ? '' : '<line class="ring-pace" x1="' + px1 + '" y1="' + py1 + '" x2="' + px2 + '" y2="' + py2 + '" stroke-width="3"></line>') +
      '<text class="ring-pct" x="52" y="50" text-anchor="middle" dominant-baseline="middle">' + pct + '%</text>' +
      '<text class="ring-sub" x="52" y="67" text-anchor="middle">complete</text>' +
    '</svg>' +
    '<div class="cycle-visual-details">' +
      '<div class="cycle-counts"><strong>' + s.completedVisits + '</strong> <span class="counts-muted">/ ' + s.totalRequiredVisits + ' required visits</span></div>' +
      '<div class="progress-caption">' + s.remainingVisits + ' visit' + (s.remainingVisits === 1 ? '' : 's') + ' remaining</div>' +
      '<div class="progress-bar with-pace"><div class="progress-fill" style="width:' + pct + '%"></div>' +
        '<div class="pace-marker" title="Expected pace: ' + pacePct + '% of cycle elapsed" style="left:' + pacePct + '%"></div></div>' +
      '<div class="pace-legend"><span><span class="swatch done"></span>Completed ' + pct + '%</span>' +
        '<span><span class="swatch pace"></span>Expected pace ' + pacePct + '% (' + c.elapsedPercent + '% of cycle elapsed)</span></div>' +
      paceStatus +
    '</div>' +
  '</div>';
}

function renderCycleProgress() {
  const el = document.getElementById('cycleProgress');
  if (!el) return;
  const p = computeCycleProgress();
  const c = p.cycle;
  const s = p.summary;
  const countdown = getCycleCountdown();

  let phaseText;
  if (c.phase === 'before') phaseText = 'Cycle starts ' + c.start + ' • 0% elapsed';
  else if (c.phase === 'after') phaseText = 'Cycle ended ' + c.end + ' • 100% elapsed';
  else phaseText = 'Day ' + c.dayOfCycle + ' of ' + c.totalDays + ' • ' + c.elapsedPercent + '% elapsed';

  const behindRows = p.stores.filter(r => r.behind)
    .sort((a, b) => b.behindBy - a.behindBy || a.city.localeCompare(b.city));

  const order = { behind: 0, 'on-track': 1, complete: 2 };
  const sorted = [...p.stores].sort((a, b) =>
    order[a.status] - order[b.status] || b.behindBy - a.behindBy || b.remaining - a.remaining || a.city.localeCompare(b.city));

  let behindHtml;
  if (behindRows.length) {
    behindHtml = '<ul class="behind-list">' + behindRows.map(r =>
      '<li><span class="behind-flag">Behind:</span> ' + escapeHtml(r.name) + ' (' + escapeHtml(r.city) + ') — ' +
      r.visits + ' / ' + r.required + ', ' + r.dueByNow + ' due by now</li>').join('') + '</ul>';
  } else {
    behindHtml = '<div class="progress-caption">' + (c.phase === 'before'
      ? 'No stores are behind pace yet (the cycle has not started).'
      : 'No stores are behind pace.') + '</div>';
  }

  let tableHtml = '';
  if (cycleProgressOpen) {
    tableHtml = '<div class="progress-table-wrap"><table class="progress-table">' +
      '<thead><tr><th>Store</th><th class="num">Done</th><th class="num">Req.</th><th class="num">Left</th><th class="num">Due now</th><th>Status</th></tr></thead><tbody>' +
      sorted.map(r =>
        '<tr class="' + (r.behind ? 'row-behind' : '') + '">' +
        '<td>' + escapeHtml(r.name) + '<div class="sub">' + escapeHtml(r.city) +
          (r.lastVisit ? ' • Last: ' + escapeHtml(r.lastVisit) : ' • Never visited') + '</div></td>' +
        '<td class="num">' + r.visits + '</td>' +
        '<td class="num">' + r.required + '</td>' +
        '<td class="num">' + r.remaining + '</td>' +
        '<td class="num">' + r.dueByNow + '</td>' +
        '<td><span class="status-badge ' + r.status + '">' + STATUS_LABELS[r.status] + '</span></td>' +
        '</tr>').join('') +
      '</tbody></table></div>';
  }

  el.innerHTML =
    '<div class="cycle-countdown phase-' + countdown.phase + (countdown.phase === 'during' && countdown.days <= 7 ? ' ending-soon' : '') + '">' +
      '<span class="countdown-main">' + escapeHtml(countdown.main) + '</span>' +
      '<span class="countdown-sub">' + escapeHtml(countdown.sub) + '</span>' +
    '</div>' +
    '<div class="cycle-progress-head">' +
      '<div class="route-header">Cycle Progress</div>' +
      '<button class="btn-small" id="toggleProgressBtn">' + (cycleProgressOpen ? 'Hide store breakdown' : 'Show store breakdown') + '</button>' +
    '</div>' +
    '<div class="progress-caption">' + escapeHtml(c.label) + ' (' + c.start + ' to ' + c.end + ') • ' + phaseText + '</div>' +
    buildCycleVisual(c, s) +
    '<div class="cycle-stats">' +
      '<div class="cycle-stat good"><div class="stat-value">' + s.storesComplete + ' / ' + s.totalStores + '</div><div class="stat-label">Stores complete</div></div>' +
      '<div class="cycle-stat ' + (s.storesBehind ? 'behind' : '') + '"><div class="stat-value">' + s.storesBehind + '</div><div class="stat-label">Stores behind pace</div></div>' +
      '<div class="cycle-stat"><div class="stat-value">' + s.storesOnTrack + '</div><div class="stat-label">Stores on track</div></div>' +
      '<div class="cycle-stat"><div class="stat-value">' + s.visitsDueByNow + '</div><div class="stat-label">Visits due by now (pace)</div></div>' +
    '</div>' +
    behindHtml +
    '<div class="behind-note">Behind = fewer visits logged than are due by now, assuming each store’s required visits are spread evenly across the cycle (visit k of F is due by k/F of the cycle).</div>' +
    tableHtml;

  document.getElementById('toggleProgressBtn').addEventListener('click', () => {
    cycleProgressOpen = !cycleProgressOpen;
    renderCycleProgress();
  });
}

function buildExportData(now = new Date()) {
  const progress = computeCycleProgress(now);
  const byName = {};
  progress.stores.forEach(r => { byName[r.name] = r; });
  return {
    app: 'Coverage-and-Frequency (Route Helper)',
    exportedAt: now.toISOString(),
    exportedOn: toLocalISODate(now),
    cycle: progress.cycle,
    progressSummary: progress.summary,
    stores: stores.map(store => {
      const r = byName[store.name];
      const d = getStoreData(store.name);
      return {
        name: store.name,
        city: store.city,
        address: store.address,
        coverage: store.coverage,
        frequency: store.frequency,
        occm: store.occm,
        lat: store.lat,
        lng: store.lng,
        visits: r.visits,
        lastVisit: r.lastVisit,
        visitHistory: Array.isArray(d.visitHistory) ? d.visitHistory : [],
        requiredVisits: r.required,
        remainingFrequency: r.remaining,
        coverageRemaining: r.coverageRemaining,
        dueByNow: r.dueByNow,
        behind: r.behind,
        status: r.status
      };
    }),
    currentPlan: {
      todaysRoute: plannedRoute ? plannedRoute.map(s => s.name) : null,
      selectedDayStores: selectedDayStores ? selectedDayStores.map(s => s.name) : null,
      cyclePlan: cyclePlan ? cyclePlan.map(day => ({ date: toLocalISODate(day.date), stores: day.stores.map(s => s.name) })) : null
    },
    rawStoredData: JSON.parse(localStorage.getItem('routeData') || '{}')
  };
}

function exportCurrentData() {
  const now = new Date();
  const payload = buildExportData(now);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'coverage-frequency-data-' + toLocalISODate(now) + '.json';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function render(selectedIndex = null) {
  const cityFilter = document.getElementById('cityFilter').value;
  const needsOnly = document.getElementById('needsOnly').checked;
  const list = document.getElementById('storeList');
  const visual = document.getElementById('routeVisual');
  const cycleEl = document.getElementById('cycleView');
  destroyRouteMap();
  list.innerHTML = '';
  visual.innerHTML = '';
  visual.style.display = 'none';

  const cities = [...new Set(stores.map(s => s.city))].sort();
  const select = document.getElementById('cityFilter');
  if (select.options.length === 1) {
    cities.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      select.appendChild(opt);
    });
  }

  let needingCount = 0;
  let totalFreqLeft = 0;
  stores.forEach(s => {
    const r = getRemaining(s);
    if (r.totalLeft > 0) needingCount++;
    totalFreqLeft += r.totalLeft;
  });

  let displayStores = [];

  if (selectedDayStores) {
    displayStores = selectedDayStores.map(s => ({ ...s, ...getRemaining(s), data: getStoreData(s.name) }));
    visual.style.display = 'block';
    visual.innerHTML = `<div class="route-header">Selected Day’s Stores (Nearest Neighbor order)</div>`;
    renderRouteMap(selectedDayStores, 'Selected day route map');
  } else if (plannedRoute) {
    displayStores = plannedRoute.map(s => ({ ...s, ...getRemaining(s), data: getStoreData(s.name) }));
    visual.style.display = 'block';
    visual.innerHTML = `
      <div class="route-header">Today’s Optimized Route</div>
      <div>START → ${plannedRoute[0].name}</div>
      ${plannedRoute.map((s, i) => `<div>${i + 1}. ${s.name} (${s.city})</div>`).join('')}
      <div>END → ${plannedRoute[plannedRoute.length - 1].name}</div>
    `;
    renderRouteMap(plannedRoute, 'Today’s route map');
  } else if (!cyclePlan) {
    displayStores = stores
      .map(s => ({ ...s, ...getRemaining(s), data: getStoreData(s.name) }))
      .sort((a, b) => b.totalLeft - a.totalLeft || a.city.localeCompare(b.city));
  }

  if (cyclePlan) {
    cycleEl.style.display = 'block';
    let html = '<div class="route-header">8-Week Optimized Plan (starts Mon Jan 4, 2027)</div><div class="calendar">';
    html += '<div class="cal-header">Mon</div><div class="cal-header">Tue</div><div class="cal-header">Wed</div><div class="cal-header">Thu</div><div class="cal-header">Fri</div><div class="cal-header"></div><div class="cal-header"></div>';

    const start = new Date(2027, 0, 4);
    let planIndex = 0;
    for (let week = 0; week < 8; week++) {
      html += `<div class="week-label">Week ${week + 1}</div>`;
      for (let dow = 1; dow <= 7; dow++) {
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + week * 7 + (dow - 1));
        if (dow > 5) {
          html += `<div class="cal-day empty"></div>`;
        } else if (planIndex < cyclePlan.length && cyclePlan[planIndex].date.toDateString() === dayDate.toDateString()) {
          const isSelected = selectedIndex === planIndex ? 'selected' : '';
          html += `<div class="cal-day has-stores ${isSelected}" onclick="showDayStores(${planIndex})">
            <div class="cal-date">${dayDate.getDate()}</div>
            <div class="cal-count">${cyclePlan[planIndex].stores.length}</div>
          </div>`;
          planIndex++;
        } else {
          html += `<div class="cal-day"><div class="cal-date">${dayDate.getDate()}</div></div>`;
        }
      }
    }
    html += '</div>';
    cycleEl.innerHTML = html;
  } else {
    cycleEl.style.display = 'none';
  }

  if (!cyclePlan || selectedDayStores || plannedRoute) {
    displayStores.forEach(store => {
      if (!plannedRoute && !selectedDayStores) {
        if (cityFilter !== 'all' && store.city !== cityFilter) return;
        if (needsOnly && store.totalLeft === 0) return;
      }
      const div = document.createElement('div');
      div.className = 'store ' + (store.totalLeft > 0 ? 'needs' : 'good');
      const last = store.data.lastVisit ? `Last: ${store.data.lastVisit}` : 'Never visited';
      div.innerHTML = `
        <div class="store-header">
          <div class="store-name">${store.name}</div>
          <button class="btn-visit" onclick="logVisit('${store.name.replace(/'/g, "\\'")}')">Visited</button>
        </div>
        <div class="meta">${store.city} • ${store.address.split(',')[0]}</div>
        <div class="meta">${last}</div>
        <div class="progress">
          Visits: ${store.data.visits} / ${store.frequency}
          ${store.totalLeft > 0 ? `<strong>(${store.totalLeft} left)</strong>` : ' ✓'}
          ${store.covLeft > 0 ? ` • Coverage still needs ${store.covLeft}` : ''}
        </div>
      `;
      list.appendChild(div);
    });
  }

  document.getElementById('summary').textContent =
    `${needingCount} stores still need visits • ${totalFreqLeft} frequency visits remaining`;
  renderCycleProgress();
}

document.getElementById('cityFilter').addEventListener('change', () => { if (!plannedRoute && !cyclePlan && !selectedDayStores) render(); });
document.getElementById('needsOnly').addEventListener('change', () => { if (!plannedRoute && !cyclePlan && !selectedDayStores) render(); });
document.getElementById('planBtn').addEventListener('click', planToday);
document.getElementById('planCycleBtn').addEventListener('click', generateCyclePlan);
document.getElementById('replanBtn').addEventListener('click', generateCyclePlan);
document.getElementById('clearPlanBtn').addEventListener('click', clearPlan);
document.getElementById('routeBtn').addEventListener('click', () => openRoute(selectedDayStores || plannedRoute));
document.getElementById('undoBtn').addEventListener('click', undoLast);
document.getElementById('exportBtn').addEventListener('click', exportCurrentData);

render();