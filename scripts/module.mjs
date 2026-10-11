const MODULE_ID = "dnd-compendium-pt-br";
const PACKS = ["cenas", "atores", "itens", "personagens-e-monstros", "tabelas"];

export const PTBR_WEAPON_IDS = {
  battleaxe: "Compendium.dnd-compendium-pt-br.itens.Item.3tuQa9Nnupnz0aMy", // Machado de Batalha
  blowgun: "Compendium.dnd-compendium-pt-br.itens.Item.ED7YCDvSzM9bkexy", // Zarabatana
  club: "Compendium.dnd-compendium-pt-br.itens.Item.I9zCBjb2Tp0x4sPL", // Clava
  dagger: "Compendium.dnd-compendium-pt-br.itens.Item.U5pjmTpmXhtbgoJI", // Adaga
  dart: "Compendium.dnd-compendium-pt-br.itens.Item.hvsHS2bv8mEqkP1w", // Dardo
  flail: "Compendium.dnd-compendium-pt-br.itens.Item.Ki4XFWAOSnmMvg65", // Mangual
  glaive: "Compendium.dnd-compendium-pt-br.itens.Item.5kDP3HZNdGYK0TnE", // Glaive
  greataxe: "Compendium.dnd-compendium-pt-br.itens.Item.SnIIQGWNlsTtuqlc", // Machado Grande
  greatclub: "Compendium.dnd-compendium-pt-br.itens.Item.YlZds3lDUEf8Wtf6", // Clava Grande
  greatsword: "Compendium.dnd-compendium-pt-br.itens.Item.eFsDIIH7cTnuSCZR", // Espada Grande
  halberd: "Compendium.dnd-compendium-pt-br.itens.Item.SNZHoUrC9WFhiYPe", // Alabarda
  handaxe: "Compendium.dnd-compendium-pt-br.itens.Item.um7AzEHotKICC560", // Machadinha
  handcrossbow: "Compendium.dnd-compendium-pt-br.itens.Item.ZO5eSpF4i667ImU3", // Besta de Mão
  heavycrossbow: "Compendium.dnd-compendium-pt-br.itens.Item.QuRW8Q2YK4ZCKUQ2", // Besta Pesada
  javelin: "Compendium.dnd-compendium-pt-br.itens.Item.RmVNoCHY0i5CLuFR", // Azagaia
  lance: "Compendium.dnd-compendium-pt-br.itens.Item.aqNFpK7eKJeTPmsz", // Lança de Montaria
  lightcrossbow: "Compendium.dnd-compendium-pt-br.itens.Item.hePwYbkZ7jyIg9MT", // Besta Leve
  lighthammer: "Compendium.dnd-compendium-pt-br.itens.Item.nNyh8x7K0g44or5T", // Martelo Leve
  longbow: "Compendium.dnd-compendium-pt-br.itens.Item.gW8ZUiKmwtDfZrAD", // Arco Longo
  longsword: "Compendium.dnd-compendium-pt-br.itens.Item.TfniNO4NOiaLECuo", // Espada Longa
  mace: "Compendium.dnd-compendium-pt-br.itens.Item.Kt5wv9xILxV099s2", // Maça
  maul: "Compendium.dnd-compendium-pt-br.itens.Item.ZolzL51U2DMChSVV", // Malho
  morningstar: "Compendium.dnd-compendium-pt-br.itens.Item.yUJRse32wzaTXFg4", // Maça Estrela
  musket: "Compendium.dnd-compendium-pt-br.itens.Item.Gw66h1AeS6Ak05Rd", // Mosquete
  pike: "Compendium.dnd-compendium-pt-br.itens.Item.SkVclAxOwYvvIFGc", // Lança Longa
  pistol: "Compendium.dnd-compendium-pt-br.itens.Item.A2Z9SiTObgCkfSBn", // Pistola
  quarterstaff: "Compendium.dnd-compendium-pt-br.itens.Item.KwVrez2RhMmTPWmb", // Cajado
  rapier: "Compendium.dnd-compendium-pt-br.itens.Item.JNVVGBuOAxudM0Qb", // Rapieira
  scimitar: "Compendium.dnd-compendium-pt-br.itens.Item.EuNf516oSiCJQysR", // Cimitarra
  shortbow: "Compendium.dnd-compendium-pt-br.itens.Item.7o0UXXwiZTVglbWq", // Arco Curto
  shortsword: "Compendium.dnd-compendium-pt-br.itens.Item.MCr2IftGqqmHCset", // Espada Curta
  sickle: "Compendium.dnd-compendium-pt-br.itens.Item.C5vNMEvkntHgXXYE", // Foice
  sling: "Compendium.dnd-compendium-pt-br.itens.Item.w7ajtBKsbMqgKmZ7", // Funda
  spear: "Compendium.dnd-compendium-pt-br.itens.Item.mSAkGxAFJQQCC5uK", // Lança
  trident: "Compendium.dnd-compendium-pt-br.itens.Item.TArlI9OltAcy0Htj", // Tridente
  warhammer: "Compendium.dnd-compendium-pt-br.itens.Item.n6CZJi2xMAcKMDHm", // Martelo de Guerra
  warpick: "Compendium.dnd-compendium-pt-br.itens.Item.a35AR87J5HHAgzyM", // Picareta de Guerra
  whip: "Compendium.dnd-compendium-pt-br.itens.Item.iq0kK5FJASq5ShOK" // Chicote
};

function applyWeaponMappings() {
  try {
    if (CONFIG?.DND5E?.weaponIds) {
      Object.assign(CONFIG.DND5E.weaponIds, PTBR_WEAPON_IDS);
    }
  } catch (err) {
    console.warn("dnd-compendium-pt-br | Erro ao aplicar mapeamento de armas:", err);
  }
}

const ITEM_USES_BY_IDENTIFIER = {
  "torch": { max: "1", autoDestroy: true },
  "hooded-lantern": { max: "1", autoDestroy: false },
  "bullseye-lantern": { max: "1", autoDestroy: false },
  "rope": { max: "1", autoDestroy: false },
  "manacles": { max: "1", autoDestroy: false },
  "potion-of-mind-reading": { max: "1", autoDestroy: true },
  "dust-of-sneezing-and-choking": { max: "1", autoDestroy: true },
  "dust-of-disappearance": { max: "1", autoDestroy: true },
  "bead-of-nourishment": { max: "1", autoDestroy: true },
  "bead-of-refreshment": { max: "1", autoDestroy: true },
  "bead-of-force": { max: "1", autoDestroy: true },
  "perfume-of-bewitching": { max: "1", autoDestroy: true },
  "quaals-feather-token-swan-boat": { max: "1", autoDestroy: true },
  "quaals-feather-token-fan": { max: "1", autoDestroy: true },
  "quaals-feather-token-bird": { max: "1", autoDestroy: true },
  "quaals-feather-token-tree": { max: "1", autoDestroy: true },
  "quaals-feather-token-anchor": { max: "1", autoDestroy: true },
  "efreeti-bottle": { max: "4", autoDestroy: true },
  "nolzurs-marvelous-pigments": { max: "4", autoDestroy: true },
  "keoghtoms-ointment": { max: "5", autoDestroy: true },
  "dust-of-dryness": { max: "10", autoDestroy: true },
  "deck-of-many-things": { max: "22", autoDestroy: true },
  "candle-of-invocation": { max: "240", autoDestroy: true },
  "horn-of-valhalla-silver": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "horn-of-valhalla-bronze": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "horn-of-valhalla-iron": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "horn-of-valhalla-brass": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-ebony-fly": { max: "2", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-silver-raven": { max: "2", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-serpentine-owl": { max: "2", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-obsidian-steed": { max: "5", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-bronze-griffon": { max: "5", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-onyx-dog": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "figurine-of-wondrous-power-marble-elephant": { max: "7", recovery: [{ period: "day", type: "formula", formula: "1" }] },
  "bag-of-tricks-gray": { max: "3", recovery: [{ period: "dawn", type: "recoverAll" }] },
  "horn-of-silent-alarm": { max: "4", recovery: [{ period: "dawn", type: "formula", formula: "1d4" }] },
  "dragon-orb": { max: "7", recovery: [{ period: "dawn", type: "formula", formula: "1d4 + 3" }] },
  "cauldron-of-rebirth": { max: "1", recovery: [{ period: "lr", type: "recoverAll" }] },
  "hat-of-wizardry": { max: "1", recovery: [{ period: "lr", type: "recoverAll" }] },
  "dark-shard-amulet": { max: "1", recovery: [{ period: "lr", type: "recoverAll" }] },
  "tome-of-the-stilled-tongue": { max: "1", recovery: [{ period: "dawn", type: "recoverAll" }] },
  "cube-of-summoning": { max: "1", recovery: [{ period: "dawn", type: "recoverAll" }] },
  "whelm": { max: "1", recovery: [{ period: "dawn", type: "recoverAll" }] },
  "ioun-stone-absorption": { max: "20" },
  "ioun-stone-greater-absorption": { max: "20" },
  "staff-of-the-adder": { max: "20" },
  "ioun-stone-reserve": { max: "4" },
  "iron-flask": { max: "1" },
  "power-word-fortify": { max: "120" },
  "tashas-bubbling-cauldron": { max: "max(1, @attributes.spell.mod)" },
  "cordon-of-arrows": { max: "18" },
  "otilukes-freezing-sphere": { max: "1" },
  "drawmijs-instant-summons": { max: "1" }
};

function buildItemUsesFix(item) {
  if (item.system?.uses?.max) return null;
  const activities = item.system?.activities ? Array.from(item.system.activities.values?.() ?? Object.values(item.system.activities)) : [];
  const consumesSelfUses = activities.some(act =>
    (act.consumption?.targets ?? []).some(t => t.type === "itemUses" && !t.target)
  );
  if (!consumesSelfUses) return null;

  const ident = item.system?.identifier;
  const cfg = (ident && ITEM_USES_BY_IDENTIFIER[ident]) || (item.name === "Tocha" ? ITEM_USES_BY_IDENTIFIER.torch : null);
  if (!cfg) return null;

  const update = { _id: item.id, "system.uses.max": cfg.max };
  if (cfg.autoDestroy !== undefined && "autoDestroy" in (item.system?.uses ?? {})) {
    update["system.uses.autoDestroy"] = cfg.autoDestroy;
  }
  if (cfg.recovery) {
    update["system.uses.recovery"] = cfg.recovery;
  }
  return update;
}

async function migrateWorldItems() {
  if (!game.user?.isGM) return;
  try {
    for (const item of game.items ?? []) {
      const fix = buildItemUsesFix(item);
      if (fix) {
        const { _id, ...data } = fix;
        await item.update(data);
      }
    }

    for (const actor of game.actors ?? []) {
      const updates = [];
      for (const item of actor.items ?? []) {
        const fix = buildItemUsesFix(item);
        if (fix) updates.push(fix);
      }
      if (updates.length > 0) {
        await actor.updateEmbeddedDocuments("Item", updates);
      }
    }
  } catch (err) {
    console.warn("dnd-compendium-pt-br | Erro ao migrar usos de itens:", err);
  }
}

Hooks.once("setup", applyWeaponMappings);
Hooks.once("ready", () => {
  applyWeaponMappings();
  migrateWorldItems();
});
