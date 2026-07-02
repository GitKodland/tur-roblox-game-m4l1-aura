export const defaults = {
    auraName: "Menekşe dürtüsü",
    auraType: "orbit",
    color: "#8b5cf6",
    count: 260,
    speed: 4,
    size: 5,
    glow: 25,
    shape: "cube",
    direction: "up",
    fxMode: "smooth",
    outfit: "default",
    hat: "none",
    weapon: "staff",
    pose: "wizard",
    pet: "wisp",
    biome: "space",
    cameraZoom: 10,
    lightPower: 7,
    magicType: "shockwave",
    spell: ""
};

export const presets = {
    void: {
        auraName: "Boşluk Kralı", auraType: "rings", color: "#8b5cf6", count: 280,
        speed: 4, size: 5, glow: 28, shape: "star", direction: "inward", fxMode: "pulse",
        outfit: "void", hat: "horns", weapon: "staff", pose: "float", pet: "wisp", biome: "space"
    },
    admin: {
        auraName: "YÖNETİM AŞIRI HIZ MODU", auraType: "storm", color: "#ff3b30", count: 420,
        speed: 8, size: 4, glow: 32, shape: "cube", direction: "up", fxMode: "chaos",
        outfit: "noob", hat: "none", weapon: "lightsaber", pose: "combat", pet: "cubeSp", biome: "neon"
    },
    galaxy: {
        auraName: "Galaktik Acemi", auraType: "halo", color: "#22d3ee", count: 340,
        speed: 3, size: 7, glow: 38, shape: "sphere", direction: "up", fxMode: "pulse",
        outfit: "noob", hat: "wizardHat", weapon: "staff", pose: "float", pet: "wisp", biome: "space"
    },
    toxic: {
        auraName: "Zehirli Atmosfer", auraType: "orbit", color: "#84cc16", count: 360,
        speed: 6, size: 6, glow: 24, shape: "fire", direction: "down", fxMode: "chaos",
        outfit: "knight", hat: "horns", weapon: "sword", pose: "ninja", pet: "cubeSp", biome: "dark"
    },
    solar: {
        auraName: "Güneş Titanı", auraType: "rings", color: "#f59e0b", count: 310,
        speed: 5, size: 8, glow: 34, shape: "fire", direction: "up", fxMode: "pulse",
        outfit: "knight", hat: "none", weapon: "sword", pose: "hero", pet: "none", biome: "space"
    },
    frost: {
        auraName: "Buzlu Sessizlik", auraType: "halo", color: "#bfdbfe", count: 240,
        speed: 2, size: 5, glow: 40, shape: "star", direction: "down", fxMode: "smooth",
        outfit: "default", hat: "wizardHat", weapon: "staff", pose: "meditate", pet: "wisp", biome: "dark"
    }
};

export const randomOptions = {
    auraType: ["orbit", "rings", "storm", "halo"],
    shape: ["cube", "sphere", "fire", "star"],
    direction: ["up", "down", "inward"],
    fxMode: ["smooth", "pulse", "chaos"],
    outfit: ["default", "noob", "knight", "void", "cyber", "royal", "ninja", "casual"],
    hat: ["none", "wizardHat", "horns"],
    weapon: ["none", "staff", "lightsaber", "sword"],
    pose: ["wizard", "float", "combat", "hero", "ninja", "victory", "meditate", "dance"],
    pet: ["none", "cubeSp", "wisp"],
    biome: ["space", "neon", "dark"],
    magicType: ["shockwave", "lightning", "portal", "meteor"]
};

export const funnyNames = [
    "Vergi Büyücüsü", "Son Cuma'nın Aurası", "Mantı Efendisi",
    "Kuantum Acemisi", "Sigma Boşluk", "Neon Patates Kızartması", "Fakir Adamın Yönetimi"
];

export const controlIds = Object.keys(defaults);
