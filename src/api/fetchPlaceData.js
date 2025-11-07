
export async function fetchPlaceData() {
  await new Promise((r) => setTimeout(r, 800));

  return [
    { id: 101, name: "The Ancient Library", description: "A vast repository of historical manuscripts rumored to hold secrets to a lost civilization.", image: "https://placehold.co/600x400/0f0f0f/e0e0e0?text=Ancient+Library", location: "Athens, Greece" },
    { id: 102, name: "The Silent Citadel", description: "A fortress carved into a mountain, famed for ingenious defenses and eerie silence.", image: "https://placehold.co/600x400/333333/ffffff?text=Silent+Citadel", location: "Kyoto, Japan" },
    { id: 103, name: "Floating Gardens of Eldoria", description: "Gardens suspended over water, an engineering marvel from centuries past.", image: "https://placehold.co/600x400/1e293b/a5b4fc?text=Floating+Gardens", location: "Giza, Egypt" },
    { id: 104, name: "The Sunken Cathedral", description: "A cathedral largely underwater; spires break the surface at low tide.", image: "https://placehold.co/600x400/545454/c9e4ca?text=Sunken+Cathedral", location: "Patagonia, Chile" },

    { id: 105, name: "Whispering Amphitheater", description: "Ancient acoustics carry whispers from stage to distant seats.", image: "https://placehold.co/600x400/0a0a0a/cccccc?text=Whispering+Amphitheater", location: "Epidaurus, Greece" },
    { id: 106, name: "Crimson Sand Fortress", description: "Red-stone walls that glow at sunset, guarding caravan routes.", image: "https://placehold.co/600x400/7f1d1d/f5e7e7?text=Crimson+Fortress", location: "Petra, Jordan" },
    { id: 107, name: "Starlight Observatory", description: "Prehistoric star-tracking monoliths aligned with solstices.", image: "https://placehold.co/600x400/111827/e5e7eb?text=Starlight+Observatory", location: "Salisbury Plain, UK" },
    { id: 108, name: "Azure Cliff Monastery", description: "A cliffside retreat accessible by narrow stairways.", image: "https://placehold.co/600x400/1e3a8a/e0e7ff?text=Cliff+Monastery", location: "Paro, Bhutan" },
    { id: 109, name: "Ivory Gate Bazaar", description: "Ruins of a once-bustling trade gate linking empires.", image: "https://placehold.co/600x400/f5f5f5/222222?text=Ivory+Gate", location: "Samarkand, Uzbekistan" },
    { id: 110, name: "Echoing Stepwell", description: "A geometric stepwell where every footfall echoes.", image: "https://placehold.co/600x400/0f172a/cbd5e1?text=Echoing+Stepwell", location: "Abhaneri, India" },

    { id: 111, name: "Verdant Aqueduct", description: "Moss-covered arches that once carried mountain water.", image: "https://placehold.co/600x400/14532d/d1fae5?text=Verdant+Aqueduct", location: "Segovia, Spain" },
    { id: 112, name: "Bronze Sentinel Tower", description: "Watchtower with patinated statues of ancient guardians.", image: "https://placehold.co/600x400/3f3f46/e4e4e7?text=Sentinel+Tower", location: "Xi'an, China" },
    { id: 113, name: "Pearl Dune Necropolis", description: "Tombs half-buried by shifting desert dunes.", image: "https://placehold.co/600x400/3b0764/f3e8ff?text=Pearl+Necropolis", location: "Merzouga, Morocco" },
    { id: 114, name: "Moonlit Causeway", description: "Stone path across a tidal bay visible at low tide.", image: "https://placehold.co/600x400/0b132b/e0fbfc?text=Moonlit+Causeway", location: "Normandy, France" },
    { id: 115, name: "Golden Pagoda Ridge", description: "Hilltop pagodas that shimmer at dawn.", image: "https://placehold.co/600x400/78350f/fde68a?text=Golden+Pagodas", location: "Bagan, Myanmar" },
    { id: 116, name: "Cedar Archive Halls", description: "Timber halls storing chronicles of mountain clans.", image: "https://placehold.co/600x400/1f2937/e5e7eb?text=Cedar+Halls", location: "Shirakawa-go, Japan" },
    { id: 117, name: "Onyx Harbor Walls", description: "Dark stone seawalls that calmed ancient trade harbors.", image: "https://placehold.co/600x400/0b0f14/c7d2fe?text=Onyx+Harbor", location: "Tyre, Lebanon" },
    { id: 118, name: "Glacier Watch Post", description: "A lonely turret facing a receding glacier.", image: "https://placehold.co/600x400/164e63/cffafe?text=Glacier+Post", location: "Vatnajökull, Iceland" },
    { id: 119, name: "Sapphire Step Citadel", description: "Blue-tiled steps leading to a hilltop keep.", image: "https://placehold.co/600x400/1d4ed8/eff6ff?text=Sapphire+Citadel", location: "Chefchaouen, Morocco" },
    { id: 120, name: "Tea Route Caravanserai", description: "Courtyard inn that hosted merchants and camels.", image: "https://placehold.co/600x400/4d7c0f/ecfccb?text=Caravanserai", location: "Kashgar, China" },

    { id: 121, name: "Obsidian Lighthouse", description: "A beacon tower clad in volcanic glass.", image: "https://placehold.co/600x400/0b0b0b/f5f5f5?text=Obsidian+Lighthouse", location: "Santorini, Greece" },
    { id: 122, name: "Cobalt Forum", description: "Ruins of a civic square painted in deep blues.", image: "https://placehold.co/600x400/1e40af/dbeafe?text=Cobalt+Forum", location: "Pula, Croatia" },
    { id: 123, name: "Rose Quartz Baths", description: "Thermal baths with pink-veined stone.", image: "https://placehold.co/600x400/be185d/fce7f3?text=Quartz+Baths", location: "Pamukkale, Türkiye" },
    { id: 124, name: "Wind-Song Dolmens", description: "Ancient dolmens that hum on breezy days.", image: "https://placehold.co/600x400/334155/e2e8f0?text=Wind-Song+Dolmens", location: "Jeju, South Korea" },
    { id: 125, name: "Silver Reed Palace", description: "A lakeside pavilion ringed by reeds.", image: "https://placehold.co/600x400/525252/f5f5f5?text=Reed+Palace", location: "Hangzhou, China" },
    { id: 126, name: "Amber Spire Temple", description: "A towering spire glowing in evening light.", image: "https://placehold.co/600x400/92400e/fef3c7?text=Amber+Spire", location: "Luang Prabang, Laos" },
    { id: 127, name: "Emerald Ramparts", description: "Fort walls overgrown with lush greenery.", image: "https://placehold.co/600x400/065f46/d1fae5?text=Emerald+Ramparts", location: "Kandy, Sri Lanka" },
    { id: 128, name: "Tideworn Pier", description: "Ancient pier timbers weathered by centuries.", image: "https://placehold.co/600x400/0c4a6e/bae6fd?text=Tideworn+Pier", location: "Lisbon, Portugal" },
    { id: 129, name: "Basalt Column Hall", description: "Natural hexagonal columns adapted as a hall.", image: "https://placehold.co/600x400/111827/cbd5e1?text=Basalt+Hall", location: "Giant’s Causeway, N. Ireland" },
    { id: 130, name: "Jade Canal Quarter", description: "Waterways winding through stone houses.", image: "https://placehold.co/600x400/064e3b/a7f3d0?text=Jade+Canal", location: "Suzhou, China" },

    { id: 131, name: "Sun-Scar Gate", description: "Gate stones blackened by a legendary fire.", image: "https://placehold.co/600x400/7c2d12/fde68a?text=Sun-Scar+Gate", location: "Cusco, Peru" },
    { id: 132, name: "Snow Lantern Shrine", description: "Lanterns line a path that glows after snowfall.", image: "https://placehold.co/600x400/0ea5e9/e0f2fe?text=Snow+Lanterns", location: "Sapporo, Japan" },
    { id: 133, name: "Coral Bastion", description: "Fortified walls reinforced with coral stone.", image: "https://placehold.co/600x400/1f2937/e5e7eb?text=Coral+Bastion", location: "Zanzibar, Tanzania" },
    { id: 134, name: "Thunder Drum Plaza", description: "Square where ritual drums once echoed.", image: "https://placehold.co/600x400/0f172a/cbd5e1?text=Drum+Plaza", location: "Hanoi, Vietnam" },
    { id: 135, name: "Cinder Watch Ridge", description: "Fire lookout over ancient lava fields.", image: "https://placehold.co/600x400/171717/ededed?text=Cinder+Ridge", location: "Atacama, Chile" },
    { id: 136, name: "River Mirror Arch", description: "An arch reflected perfectly in calm waters.", image: "https://placehold.co/600x400/0e7490/cffafe?text=Mirror+Arch", location: "Mostar, Bosnia & Herzegovina" },
    { id: 137, name: "Saffron Court", description: "Inner courtyards painted in warm hues.", image: "https://placehold.co/600x400/a16207/fef3c7?text=Saffron+Court", location: "Jaipur, India" },
    { id: 138, name: "Pine Needle Hermitage", description: "A hermitage hidden in mountain pines.", image: "https://placehold.co/600x400/14532d/d1fae5?text=Hermitage", location: "Seoraksan, South Korea" },
    { id: 139, name: "Glass Tide Bridge", description: "Bridge foundations visible at low tide.", image: "https://placehold.co/600x400/1d4ed8/eff6ff?text=Glass+Tide+Bridge", location: "Venice, Italy" },
    { id: 140, name: "Marble Lyre Theater", description: "Amphitheater famed for music recitals.", image: "https://placehold.co/600x400/f1f5f9/111827?text=Lyre+Theater", location: "Antalya, Türkiye" },

    { id: 141, name: "Copper Bell Cloister", description: "Monastery where bells mark the seasons.", image: "https://placehold.co/600x400/0e7490/cffafe?text=Bell+Cloister", location: "Lhasa, Tibet" },
    { id: 142, name: "Fjord Sentinel Stones", description: "Standing stones overlooking icy fjords.", image: "https://placehold.co/600x400/0b132b/c2e9f2?text=Fjord+Stones", location: "Bergen, Norway" },
    { id: 143, name: "Sandstone Script Grotto", description: "Caves etched with ancient scripts.", image: "https://placehold.co/600x400/78350f/fde68a?text=Script+Grotto", location: "Mada'in Saleh, Saudi Arabia" },
    { id: 144, name: "Lilac Terrace Baths", description: "Tiered pools with lilac-hued stone.", image: "https://placehold.co/600x400/6b21a8/ede9fe?text=Lilac+Terraces", location: "Hierapolis, Türkiye" },
    { id: 145, name: "Crescent Dune Pavilion", description: "Pavilion nestled beside a crescent dune lake.", image: "https://placehold.co/600x400/1f2937/e5e7eb?text=Crescent+Pavilion", location: "Dunhuang, China" },
    { id: 146, name: "Granite Harbor Fort", description: "Granite ramparts guarding a fishing cove.", image: "https://placehold.co/600x400/0f172a/cbd5e1?text=Granite+Fort", location: "La Rochelle, France" },
    { id: 147, name: "Cypress Shadow Villa", description: "Estate shaded by tall cypress rows.", image: "https://placehold.co/600x400/14532d/d1fae5?text=Cypress+Villa", location: "Tuscany, Italy" },
    { id: 148, name: "Star Map Courtyard", description: "Courtyard mosaic mapping constellations.", image: "https://placehold.co/600x400/1e293b/e2e8f0?text=Star+Map", location: "Isfahan, Iran" },
    { id: 149, name: "Terracotta Sentinel Row", description: "Row of weathered terracotta guardians.", image: "https://placehold.co/600x400/7c2d12/fde68a?text=Terracotta+Row", location: "Xi'an, China" },
    { id: 150, name: "Windmill Stone Keep", description: "A keep repurposed with windmill sails.", image: "https://placehold.co/600x400/334155/e2e8f0?text=Stone+Keep", location: "Kinderdijk, Netherlands" }
  ];
}
