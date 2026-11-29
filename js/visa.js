// Curated government entry points, not a visa eligibility database.
// Links require manual availability and content verification before release.
export const authorities=Object.freeze({
 US:["United States Department of State","https://travel.state.gov/"],
 GB:["UK Visas and Immigration","https://www.gov.uk/check-uk-visa"],
 CA:["Immigration, Refugees and Citizenship Canada","https://www.canada.ca/en/immigration-refugees-citizenship.html"],
 AU:["Australian Department of Home Affairs","https://immi.homeaffairs.gov.au/"],
 FR:["France-Visas","https://france-visas.gouv.fr/"],
 JP:["Japan Ministry of Foreign Affairs","https://www.mofa.go.jp/"],
 GH:["Ghana Immigration Service","https://gis.gov.gh/"],
 KE:["Kenya electronic travel authorisation","https://www.etakenya.go.ke/"],
 DE:["German Federal Foreign Office","https://www.auswaertiges-amt.de/"],
 NZ:["Immigration New Zealand","https://www.immigration.govt.nz/"]
});
export function validateTrip(trip){
 const country=v=>typeof v==="string"&&v.trim().length>=2&&v.trim().length<=100;
 if(!country(trip.nationality)||!country(trip.destination)||!["ordinary","official","diplomatic","other"].includes(trip.passport)||!["tourism","business","study","work","transit","family","other"].includes(trip.purpose)||!Number.isInteger(trip.days)||trip.days<1||trip.days>3650)throw new Error("Invalid travel details");
 return {...trip,nationality:trip.nationality.trim(),destination:trip.destination.trim()};
}
export function authorityFor(code){return Object.hasOwn(authorities,code)?authorities[code]:null;}
const countryNames={US:["united states","united states of america","usa","us"],GB:["united kingdom","uk","great britain"],CA:["canada"],AU:["australia"],FR:["france"],JP:["japan"],GH:["ghana"],KE:["kenya"],DE:["germany"],NZ:["new zealand"]};
export function matchingAuthority(code,destination){
 return typeof destination==="string" && Object.hasOwn(countryNames,code) && countryNames[code].includes(destination.trim().toLowerCase()) ? authorityFor(code):null;
}
export function setupVisa(){
 const form=document.getElementById("visaForm"),output=document.getElementById("visaChecklist"),select=document.getElementById("visaAuthority");
 form.addEventListener("input",()=>output.replaceChildren());
 form.addEventListener("submit",event=>{
 event.preventDefault();output.replaceChildren();
 const value=id=>document.getElementById(id).value;
 try{
 const trip=validateTrip({nationality:value("visaNationality"),destination:value("visaDestination"),passport:value("visaPassport"),purpose:value("visaPurpose"),days:Number(value("visaDays"))});
 const heading=document.createElement("h3");heading.textContent="Verification required — no eligibility decision";output.append(heading);
 const list=document.createElement("ul");
 for(const line of ["Passport nationality: "+trip.nationality,"Destination: "+trip.destination,"Passport type: "+trip.passport,"Purpose: "+trip.purpose,"Duration: "+trip.days+" days","Confirm visa or electronic authorisation requirements with the destination authority.","Check passport validity, transit rules, permitted activities, entry count, supporting documents and processing times.","Confirm requirements again before departure."]){const li=document.createElement("li");li.textContent=line;list.append(li);}
 output.append(list);
 const authority=matchingAuthority(select.value,trip.destination);
 if(authority){const a=document.createElement("a");a.href=authority[1];a.textContent=authority[0]+" — official resource (confirm country matches your destination)";a.target="_blank";a.rel="noopener noreferrer";output.append(a);}
 else{const p=document.createElement("p");p.textContent="No matching curated destination link selected. Contact the destination country's embassy or immigration authority directly.";output.append(p);}
 const note=document.createElement("p");note.textContent="Checklist generated "+new Date().toISOString().slice(0,10)+". This is not a source verification date. WorldNav has not verified current entry rules.";output.append(note);
 }catch{output.textContent="Enter valid travel details and a duration of 1–3650 days.";}
 });
 document.getElementById("visaFields").disabled=false;
}
