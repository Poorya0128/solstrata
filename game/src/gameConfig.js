// SOLSTRATA global config (offline ES module): bounds, palette, presets, tuning, upgrades, liveries.
// +X East,-Z North,+Y Up; yaw=0 faces North(-Z); sunDir points world->sun.
export const WORLD_BOUNDS = {minX:-1100,maxX:1100,minZ:-1200,maxZ:1000,cloudY:0,baseFloorY:-36};
export const STEP_DT = 1/60;
export const PALETTE = {
  strata:['#D4693F','#EEA56A','#B44B34','#F5D7AA','#DE894D','#C26044'],cliffMist:'#8C6278',
  grass:['#A2BE68','#789C52','#D2C87E'],wildflowerGold:'#F6D265',wildflowerCoral:'#EA7B66',
  saltFlat:'#E8E2CE',rampRoad:'#DCBA8E',cloudLit:'#FFF8F0',cloudShade:'#F0D5D9',cloudDeep:'#BCABC9',
  jetstream:'#FFCF5A',thermal:'#8BE8FF',prismGold:'#FFE07A',accentVermilion:'#E04E37',
  cloakTeal:'#286B76',brass:'#DAA348',ivory:'#F4E7CF',
};
export const TIME_PRESETS = {
  morning:{label:'Golden Dawn',horizon:'#F7CCA2',midSky:'#C4CEE0',zenith:'#5488C4',sun:'#FFD8A8',sunIntensity:2.7,hemiSky:'#C8E0FF',hemiGround:'#E8A87E',hemiIntensity:1.25,sunDir:[-0.72,0.24,-0.65],fogNear:260,fogFar:2200,stars:0,glowBoost:1},
  noon:{label:'Azure Noon',horizon:'#F0DABF',midSky:'#9AC2E4',zenith:'#4483C4',sun:'#FFF1D0',sunIntensity:2.85,hemiSky:'#D4EAFF',hemiGround:'#E0B68A',hemiIntensity:1.35,sunDir:[0.44,0.72,-0.53],fogNear:320,fogFar:2350,stars:0,glowBoost:1},
  sunset:{label:'Coral Sunset',horizon:'#F09472',midSky:'#A96E8E',zenith:'#36467A',sun:'#FFA86A',sunIntensity:2.35,hemiSky:'#DFACC8',hemiGround:'#CC7B64',hemiIntensity:1.15,sunDir:[-0.82,0.13,-0.55],fogNear:230,fogFar:2000,stars:0.35,glowBoost:1},
  twilight:{label:'Starlit Twilight',horizon:'#E58D78',midSky:'#7F5B8C',zenith:'#1E2852',sun:'#FF9E6A',sunIntensity:1.85,hemiSky:'#96A4DE',hemiGround:'#9E6670',hemiIntensity:1.1,sunDir:[-0.8,0.08,-0.58],fogNear:220,fogFar:1950,stars:0.85,glowBoost:1.45},
};
// windMult scales wind/jetstreams; fogScale scales fog; particleKind drives ambient particles; cloudSpeed scales drift.
export const WEATHER_PRESETS = {
  clear:{label:'Clear Sun',windMult:1,fogScale:1,particleKind:'motes',cloudSpeed:1},
  petals:{label:'Petal Breeze',windMult:1.18,fogScale:1.06,particleKind:'petals',cloudSpeed:1.12},
  mist:{label:'Luminous Mist',windMult:0.9,fogScale:1.35,particleKind:'mist',cloudSpeed:0.72},
  gale:{label:'Starfall Gale',windMult:1.45,fogScale:0.92,particleKind:'gale',cloudSpeed:1.7},
};
export const SKIFF_TUNING = {cruiseSpeed:28,maxSpeed:34,reverseSpeed:7.5,acceleration:15,drag:1.1,turnRate:1.35,bankMax:0.34,
  boostSpeed:48,boostAccel:26,boostMax:100,boostDrain:34,boostRegen:13,boostMin:12,
  jetstreamBonus:24,windAlignGain:7,rideY:0.55,radius:5.2,wakeInterval:0.07,catchY:1.2,hullLength:10.4,hullWidth:5.2};
export const FOOT_TUNING = {walkSpeed:7.2,sprintSpeed:12.5,acceleration:44,deceleration:36,jumpSpeed:10.5,gravity:24,
  coyoteTime:0.14,climbMinNormalY:0.54,pierDeckY:2.2,glideOpenClearance:2.4,height:2.7,radius:0.9,stepUpMax:1.6,interactRange:14};
export const GLIDER_TUNING = {airSpeed:31,sinkRate:2.6,turnRate:1.15,bankMax:0.5,flapLift:12,flapCooldown:4.5,flapBoost:3.2,
  thermalLift:19.5,thermalRadius:26,thermalTopMargin:2,openClearance:2.4,catchY:1.2,anchorY:2.65,wingspan:6.8};
// 3 upgrade trees x 3 tiers; grants are machine-readable modifiers.
export const UPGRADE_DEFS = {
  skiff:{key:'skiff',label:'Wing-Skiff Rigging',tiers:[
    {name:'Copper Jet-Fins',cost:90,grants:{skiffSpeed:3,jetstreamBonus:2}},
    {name:'Venturi Turbines',cost:170,grants:{boostPower:0.25,boostRegen:0.4}},
    {name:'Solar-Silk Upwind Sail',cost:280,grants:{skiffSpeed:5,windAlign:0.35}}]},
  kite:{key:'kite',label:'Sun-Kite Aerodynamics',tiers:[
    {name:'Bamboo Wing-Spars',cost:90,grants:{glideSinkMult:-0.18}},
    {name:'Thermal Vents + Mid-Air Flap',cost:170,grants:{canKiteFlap:true,thermalLiftMult:0.2}},
    {name:'Star-Silk Canopy',cost:280,grants:{glideSpeed:4,glideSinkMult:-0.14}}]},
  instruments:{key:'instruments',label:'Cartographer Instruments',tiers:[
    {name:'Acoustic Wind-Radar',cost:80,grants:{revealsCollectibles:true}},
    {name:'Barometric Compass',cost:150,grants:{compassPrecision:1,showsRouteEta:true}},
    {name:'Prism Spyglass Lens',cost:240,grants:{spyglassFov:14,spyglassZoom:1.5}}]},
};
// Livery ids match proceduralTextures sailLiveries/kiteLiveries keys.
export const LIVERY_DEFS = [
  {id:'dawn',name:'Dawn Compass',cost:0,swatch:['#F4E7CF','#D4693F','#DAA348']},
  {id:'saltglass',name:'Saltglass Azure',cost:60,swatch:['#CFE9EC','#286B76','#8BE8FF']},
  {id:'blossom',name:'Blossom Lacquer',cost:80,swatch:['#F6D7C8','#EA7B66','#F6D265']},
  {id:'astrolabe',name:'Obsidian Astrolabe',cost:120,swatch:['#2B2F3A','#DAA348','#FFE07A']},
];
