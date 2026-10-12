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

/* -------------------------------------------- */
/*  Configuração de Fontes de Iluminação        */
/* -------------------------------------------- */

export const LIGHT_PROFILES = {
  "torch": {
    id: "torch",
    label: "Tocha",
    brightMeters: 6,
    dimMeters: 12,
    brightFeet: 20,
    dimFeet: 40,
    angle: 360,
    durationSecs: 3600, // 1 hora
    consumesSelf: true,
    usesOil: false,
    hasHood: false,
    hasAttack: true,
    color: "#e28743",
    alpha: 0.5,
    animation: { type: "torch", speed: 3, intensity: 3, reverse: false }
  },
  "candle": {
    id: "candle",
    label: "Vela",
    brightMeters: 1.5,
    dimMeters: 3,
    brightFeet: 5,
    dimFeet: 10,
    angle: 360,
    durationSecs: 3600, // 1 hora
    consumesSelf: true,
    usesOil: false,
    hasHood: false,
    hasAttack: false,
    color: "#f0c869",
    alpha: 0.45,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  },
  "lamp": {
    id: "lamp",
    label: "Lâmpada",
    brightMeters: 4.5,
    dimMeters: 13.5,
    brightFeet: 15,
    dimFeet: 45,
    angle: 360,
    durationSecs: 21600, // 6 horas
    consumesSelf: false,
    usesOil: true,
    hasHood: false,
    hasAttack: false,
    color: "#e6b35a",
    alpha: 0.5,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  },
  "hooded-lantern": {
    id: "hooded-lantern",
    label: "Lanterna Coberta",
    brightMeters: 9,
    dimMeters: 18,
    brightFeet: 30,
    dimFeet: 60,
    hoodedBrightMeters: 0,
    hoodedDimMeters: 1.5,
    hoodedBrightFeet: 0,
    hoodedDimFeet: 5,
    angle: 360,
    durationSecs: 21600, // 6 horas
    consumesSelf: false,
    usesOil: true,
    hasHood: true,
    hasAttack: false,
    color: "#e6b85c",
    alpha: 0.5,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  },
  "bullseye-lantern": {
    id: "bullseye-lantern",
    label: "Lanterna Foca-facho",
    brightMeters: 18,
    dimMeters: 36,
    brightFeet: 60,
    dimFeet: 120,
    angle: 60, // Cone de 60 graus
    durationSecs: 21600, // 6 horas
    consumesSelf: false,
    usesOil: true,
    hasHood: false,
    hasAttack: false,
    color: "#ebd178",
    alpha: 0.55,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  },
  "lantern-of-revealing": {
    id: "lantern-of-revealing",
    label: "Lanterna de Revelação",
    brightMeters: 9,
    dimMeters: 18,
    brightFeet: 30,
    dimFeet: 60,
    hoodedBrightMeters: 0,
    hoodedDimMeters: 1.5,
    hoodedBrightFeet: 0,
    hoodedDimFeet: 5,
    angle: 360,
    durationSecs: 21600, // 6 horas
    consumesSelf: false,
    usesOil: true,
    hasHood: true,
    hasAttack: false,
    color: "#fff099",
    alpha: 0.55,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  },
  "candle-of-invocation": {
    id: "candle-of-invocation",
    label: "Vela de Invocação",
    brightMeters: 0,
    dimMeters: 9,
    brightFeet: 0,
    dimFeet: 30,
    angle: 360,
    durationSecs: 14400, // 4 horas (240 Min)
    consumesSelf: true,
    usesOil: false,
    hasHood: false,
    hasAttack: false,
    color: "#f5d77f",
    alpha: 0.5,
    animation: { type: "torch", speed: 2, intensity: 2, reverse: false }
  }
};

const LIGHT_NAME_MAP = {
  "tocha": "torch",
  "torch": "torch",
  "vela": "candle",
  "candle": "candle",
  "vela de invocacao": "candle-of-invocation",
  "candle of invocation": "candle-of-invocation",
  "lampada": "lamp",
  "lamp": "lamp",
  "lanterna coberta": "hooded-lantern",
  "hooded lantern": "hooded-lantern",
  "lanterna foca-facho": "bullseye-lantern",
  "lanterna de mira": "bullseye-lantern",
  "bullseye lantern": "bullseye-lantern",
  "lanterna de revelacao": "lantern-of-revealing",
  "lantern of revealing": "lantern-of-revealing"
};

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export function getLightProfile(item) {
  if (!item) return null;
  const ident = item.system?.identifier;
  if (ident && LIGHT_PROFILES[ident]) return LIGHT_PROFILES[ident];
  const normName = normalizeText(item.name);
  const mappedId = LIGHT_NAME_MAP[normName];
  if (mappedId && LIGHT_PROFILES[mappedId]) return LIGHT_PROFILES[mappedId];
  return null;
}

function isImperialScene(scene = canvas?.scene) {
  const units = normalizeText(scene?.grid?.units || "");
  const distance = Number(scene?.grid?.distance) || 0;
  if (["ft", "feet", "foot", "pe", "pes"].includes(units)) return true;
  if (["m", "mt", "metro", "metros"].includes(units)) return false;
  if (distance === 5) return true;
  return false;
}

export function formatRemainingTime(seconds) {
  const secs = Math.max(0, Math.round(Number(seconds) || 0));
  if (secs <= 0) return "0 Min";
  const totalMins = Math.ceil(secs / 60);
  return `${totalMins} Min`;
}

export function getLightState(item, profile = getLightProfile(item)) {
  if (!item || !profile) return null;
  const raw = item.flags?.[MODULE_ID]?.light ?? {};
  const active = Boolean(raw.active);
  const hooded = Boolean(raw.hooded && profile.hasHood);
  const longevitySecs = Number(raw.longevitySecs) || profile.durationSecs;
  const worldTime = Number(game.time?.worldTime ?? 0);
  const realNow = Math.floor(Date.now() / 1000);

  let remainingSecs;
  if (active) {
    const baseRemaining = raw.initialRemainingSecs !== undefined
      ? Number(raw.initialRemainingSecs)
      : (raw.remainingSecs !== undefined ? Number(raw.remainingSecs) : longevitySecs);
    const elapsedWorld = raw.startedAtWorldTime != null
      ? Math.max(0, worldTime - Number(raw.startedAtWorldTime))
      : 0;
    const elapsedReal = Number(raw.accumulatedRealSecs) || 0;
    remainingSecs = Math.max(0, baseRemaining - elapsedWorld - elapsedReal);
  } else {
    remainingSecs = raw.remainingSecs !== undefined ? Number(raw.remainingSecs) : longevitySecs;
  }

  return {
    active,
    hooded,
    remainingSecs,
    longevitySecs,
    initialRemainingSecs: raw.initialRemainingSecs ?? remainingSecs,
    startedAtWorldTime: raw.startedAtWorldTime ?? (active ? worldTime : null),
    accumulatedRealSecs: Number(raw.accumulatedRealSecs) || 0,
    lastRealTick: raw.lastRealTick ?? realNow
  };
}

function getEffectiveRadii(profile, hooded = false, scene = canvas?.scene) {
  const imperial = isImperialScene(scene);
  if (profile.hasHood && hooded) {
    return {
      bright: imperial ? profile.hoodedBrightFeet : profile.hoodedBrightMeters,
      dim: imperial ? profile.hoodedDimFeet : profile.hoodedDimMeters,
      unitLabel: imperial ? "pés" : "m"
    };
  }
  return {
    bright: imperial ? profile.brightFeet : profile.brightMeters,
    dim: imperial ? profile.dimFeet : profile.dimMeters,
    unitLabel: imperial ? "pés" : "m"
  };
}

function formatNumberPTBR(num) {
  return String(num).replace(".", ",");
}

function getIlluminationSummary(profile, hooded = false) {
  if (profile.hasHood && hooded) {
    return `Meia-luz: 1,5 m (5 pés) • Capuz Abaixado`;
  }
  const shapePrefix = profile.angle === 60 ? "Cone de 60° • " : "";
  const bM = formatNumberPTBR(profile.brightMeters);
  const dM = formatNumberPTBR(profile.dimMeters);
  return `${shapePrefix}Luz Plena: ${bM} m (${profile.brightFeet} pés) • Meia-luz: ${dM} m (${profile.dimFeet} pés)`;
}

function getActorTokens(actor) {
  if (!actor) return [];
  const tokenDocs = new Map();
  if (actor.isToken && actor.token) {
    tokenDocs.set(actor.token.uuid ?? actor.token.id, actor.token);
  }
  if (typeof actor.getActiveTokens === "function") {
    for (const t of actor.getActiveTokens(false, true)) {
      if (t) tokenDocs.set(t.uuid ?? t.id, t);
    }
  }
  if (canvas?.scene?.tokens && !actor.isToken) {
    for (const t of canvas.scene.tokens) {
      if (t.actorId === actor.id) tokenDocs.set(t.uuid ?? t.id, t);
    }
  }
  return Array.from(tokenDocs.values());
}

export async function applyActorLight(actor, item, profile, state) {
  if (!actor || !profile || !state) return;

  const tokens = getActorTokens(actor);

  for (const tokenDoc of tokens) {
    const scene = tokenDoc.parent ?? canvas?.scene;
    const { bright, dim } = state.active
      ? getEffectiveRadii(profile, state.hooded, scene)
      : { bright: 0, dim: 0 };

    const lightData = state.active
      ? {
          bright,
          dim,
          angle: profile.angle ?? 360,
          color: profile.color ?? "#e28743",
          alpha: profile.alpha ?? 0.5,
          animation: profile.animation ?? { type: "torch", speed: 2, intensity: 2, reverse: false },
          attenuation: 0.5,
          luminosity: 0.5,
          coloration: 1
        }
      : {
          bright: 0,
          dim: 0,
          angle: 360,
          animation: { type: null }
        };

    try {
      await tokenDoc.update({ light: lightData });
    } catch (err) {
      console.warn(`${MODULE_ID} | Não foi possível atualizar luz do token:`, err);
    }
  }

  // Atualiza também o prototypeToken para atores vinculados
  if (!actor.isToken && actor.isOwner) {
    const { bright, dim } = state.active
      ? getEffectiveRadii(profile, state.hooded, canvas?.scene)
      : { bright: 0, dim: 0 };

    const protoLight = state.active
      ? {
          bright,
          dim,
          angle: profile.angle ?? 360,
          color: profile.color ?? "#e28743",
          alpha: profile.alpha ?? 0.5,
          animation: profile.animation ?? { type: "torch", speed: 2, intensity: 2, reverse: false },
          attenuation: 0.5,
          luminosity: 0.5,
          coloration: 1
        }
      : {
          bright: 0,
          dim: 0,
          angle: 360,
          animation: { type: null }
        };

    try {
      await actor.update({ "prototypeToken.light": protoLight });
    } catch (err) {
      console.warn(`${MODULE_ID} | Não foi possível atualizar prototypeToken.light:`, err);
    }
  }
}

async function syncLightActiveEffect(actor, item, profile, state) {
  if (!actor || !item || !profile) return;

  const existingEffects = actor.effects.filter(
    e => e.flags?.[MODULE_ID]?.isLightEffect && e.flags?.[MODULE_ID]?.lightItemId === item.id
  );

  if (!state.active) {
    if (existingEffects.length > 0) {
      const ids = existingEffects.map(e => e.id);
      await actor.deleteEmbeddedDocuments("ActiveEffect", ids, { ptbrInternalLightSync: true });
    }
    return;
  }

  const effectName = state.hooded
    ? `🔉 ${item.name} (Capuz Baixo)`
    : `🔥 ${item.name} (Acesa)`;

  const summary = getIlluminationSummary(profile, state.hooded);
  const effectData = {
    name: effectName,
    img: item.img || "icons/sundries/lights/torch-brown-lit.webp",
    origin: item.uuid,
    description: `<p><strong>${item.name}</strong> está iluminando o personagem.</p><p>${summary}</p>`,
    duration: {
      seconds: Math.max(1, Math.ceil(state.remainingSecs)),
      startTime: Number(game.time?.worldTime ?? 0)
    },
    flags: {
      [MODULE_ID]: {
        isLightEffect: true,
        lightItemId: item.id
      }
    }
  };

  if (existingEffects.length > 0) {
    const primary = existingEffects[0];
    await primary.update(effectData, { ptbrInternalLightSync: true });
    if (existingEffects.length > 1) {
      const extraIds = existingEffects.slice(1).map(e => e.id);
      await actor.deleteEmbeddedDocuments("ActiveEffect", extraIds, { ptbrInternalLightSync: true });
    }
  } else {
    await actor.createEmbeddedDocuments("ActiveEffect", [effectData], { ptbrInternalLightSync: true });
  }
}

async function pauseOtherActorLightSources(actor, exceptItemId) {
  if (!actor) return;
  for (const otherItem of actor.items) {
    if (otherItem.id === exceptItemId) continue;
    const otherProfile = getLightProfile(otherItem);
    if (!otherProfile) continue;
    const otherState = getLightState(otherItem, otherProfile);
    if (otherState?.active) {
      const pausedState = {
        active: false,
        hooded: false,
        remainingSecs: otherState.remainingSecs,
        initialRemainingSecs: otherState.remainingSecs,
        startedAtWorldTime: null,
        accumulatedRealSecs: 0,
        longevitySecs: otherProfile.durationSecs
      };
      await otherItem.update({ [`flags.${MODULE_ID}.light`]: pausedState });
      await syncLightActiveEffect(actor, otherItem, otherProfile, pausedState);
    }
  }
}

function findActorOilItem(actor) {
  if (!actor) return null;
  return actor.items.find(i => {
    const qty = Number(i.system?.quantity ?? 0);
    if (qty <= 0) return false;
    if (i.system?.identifier === "oil") return true;
    const n = normalizeText(i.name);
    return n === "oleo" || n === "frasco de oleo" || n === "oil";
  }) ?? null;
}

async function consumeOneOil(oilItem) {
  if (!oilItem) return false;
  const qty = Number(oilItem.system?.quantity ?? 1);
  if (qty > 1) {
    await oilItem.update({ "system.quantity": qty - 1 });
  } else {
    await oilItem.delete();
  }
  return true;
}

export async function postLightChatCard(actor, item, profile, state, eventType = "lit", extraNote = "") {
  if (!actor || !item || !profile || !state) return;

  const pct = Math.clamp(Math.round((state.remainingSecs / profile.durationSecs) * 100), 0, 100);
  const timeFormatted = formatRemainingTime(state.remainingSecs);
  const totalFormatted = formatRemainingTime(profile.durationSecs);
  const illuminationText = getIlluminationSummary(profile, state.hooded);

  let statusBadge = "";
  let headerColor = "#d97706";
  let statusText = "";

  if (eventType === "expired") {
    statusBadge = `<span class="ptbr-light-pill expired" title="Tempo Esgotado"><i class="fa-solid fa-wind"></i></span>`;
    headerColor = "#6b7280";
    statusText = `A luz de <strong>${item.name}</strong> se apagou após consumir todo o seu combustível.`;
  } else if (!state.active) {
    statusBadge = `<span class="ptbr-light-pill doused" title="Apagada"><i class="fa-solid fa-moon"></i></span>`;
    headerColor = "#4b5563";
    statusText = `<strong>${actor.name}</strong> apagou <strong>${item.name}</strong>.`;
  } else if (state.hooded) {
    statusBadge = `<span class="ptbr-light-pill hooded" title="Capuz Abaixado"><i class="fa-solid fa-eye-low-vision"></i></span>`;
    headerColor = "#b45309";
    statusText = `<strong>${actor.name}</strong> ajustou o capuz de <strong>${item.name}</strong> para luz reduzida.`;
  } else {
    statusBadge = `<span class="ptbr-light-pill lit" title="Acesa"><i class="fa-solid fa-fire-flame-curved"></i></span>`;
    headerColor = "#d97706";
    statusText = `<strong>${actor.name}</strong> acendeu <strong>${item.name}</strong>.`;
  }

  const itemStillExists = Boolean(actor.items.get(item.id));
  const currentQty = Number(item.system?.quantity ?? 0);
  const hasOil = profile.usesOil ? Boolean(findActorOilItem(actor)) : false;

  const buttons = [];
  if (itemStillExists && currentQty > 0) {
    if (state.active) {
      buttons.push(`
        <button type="button" class="ptbr-light-action-btn" data-ptbr-light-action="toggle" data-actor-uuid="${actor.uuid}" data-item-id="${item.id}">
          <i class="fa-solid fa-moon"></i> Apagar
        </button>
      `);
      if (profile.hasHood) {
        buttons.push(`
          <button type="button" class="ptbr-light-action-btn secondary" data-ptbr-light-action="hood" data-actor-uuid="${actor.uuid}" data-item-id="${item.id}">
            <i class="fa-solid ${state.hooded ? "fa-sun" : "fa-eye-low-vision"}"></i>
            ${state.hooded ? "Levantar Capuz" : "Abaixar Capuz"}
          </button>
        `);
      }
    } else {
      const labelAcender = eventType === "expired" && profile.consumesSelf
        ? `Acender Outra (${currentQty} rest.)`
        : "Acender";
      buttons.push(`
        <button type="button" class="ptbr-light-action-btn primary" data-ptbr-light-action="toggle" data-actor-uuid="${actor.uuid}" data-item-id="${item.id}">
          <i class="fa-solid fa-fire-flame-curved"></i> ${labelAcender}
        </button>
      `);
      if (profile.usesOil && state.remainingSecs < profile.durationSecs && hasOil) {
        buttons.push(`
          <button type="button" class="ptbr-light-action-btn secondary" data-ptbr-light-action="refill" data-actor-uuid="${actor.uuid}" data-item-id="${item.id}">
            <i class="fa-solid fa-flask"></i> Reabastecer Óleo
          </button>
        `);
      }
    }
  }

  const content = `
    <div class="dnd5e2 chat-card item-card ptbr-light-card" data-actor-id="${actor.id}" data-item-id="${item.id}">
      <section class="card-header description" style="border-left: 3px solid ${headerColor};">
        <header class="summary">
          <img class="gold-icon" src="${item.img || "icons/sundries/lights/torch-brown-lit.webp"}" alt="${item.name}">
          <div class="name-stacked border">
            <span class="title ptbr-light-header-title">
              <span>${item.name}</span>
              ${statusBadge}
            </span>
          </div>
        </header>
        <section class="details">
          <p class="ptbr-light-status-line">${statusText}</p>
          ${extraNote ? `<p class="ptbr-light-extra-note">${extraNote}</p>` : ""}
          <div class="ptbr-light-info-row">
            <i class="fa-solid fa-hourglass-half"></i>
            <span><strong>Tempo Restante:</strong> ${timeFormatted}</span>
          </div>
          <div class="ptbr-light-progress-track" title="${pct}% restante">
            <div class="ptbr-light-progress-bar ${state.active ? "active" : "paused"}" style="width: ${pct}%;"></div>
          </div>
        </section>
      </section>
      ${buttons.length ? `<div class="card-buttons ptbr-light-card-buttons">${buttons.join("")}</div>` : ""}
    </div>
  `;

  await ChatMessage.create({
    user: game.user.id,
    speaker: ChatMessage.getSpeaker({ actor, token: actor.token }),
    content,
    flags: {
      [MODULE_ID]: {
        lightCard: true,
        actorUuid: actor.uuid,
        itemId: item.id
      }
    }
  });
}

export async function toggleLightSource(item, { forceState } = {}) {
  const profile = getLightProfile(item);
  if (!profile) return;
  const actor = item.actor;
  if (!actor) return;

  const currentState = getLightState(item, profile);
  const targetActive = forceState !== undefined ? Boolean(forceState) : !currentState.active;
  const worldTime = Number(game.time?.worldTime ?? 0);
  const realNow = Math.floor(Date.now() / 1000);

  let extraNote = "";

  if (targetActive) {
    const qty = Number(item.system?.quantity ?? 1);
    if (qty <= 0) {
      ui.notifications.warn(`Você não possui mais unidades de ${item.name}.`);
      return;
    }

    let remSecs = currentState.remainingSecs;
    if (remSecs <= 0) {
      if (profile.usesOil) {
        const oilItem = findActorOilItem(actor);
        if (oilItem) {
          await consumeOneOil(oilItem);
          extraNote = `1 frasco de <strong>${oilItem.name}</strong> foi consumido para reabastecer.`;
        }
      }
      remSecs = profile.durationSecs;
    }

    await pauseOtherActorLightSources(actor, item.id);

    const newState = {
      active: true,
      hooded: false,
      remainingSecs: remSecs,
      initialRemainingSecs: remSecs,
      startedAtWorldTime: worldTime,
      accumulatedRealSecs: 0,
      lastRealTick: realNow,
      longevitySecs: profile.durationSecs
    };

    await item.update({ [`flags.${MODULE_ID}.light`]: newState });
    await applyActorLight(actor, item, profile, newState);
    await syncLightActiveEffect(actor, item, profile, newState);
    await postLightChatCard(actor, item, profile, newState, "lit", extraNote);
  } else {
    const remSecs = currentState.remainingSecs;
    const newState = {
      active: false,
      hooded: false,
      remainingSecs: remSecs,
      initialRemainingSecs: remSecs,
      startedAtWorldTime: null,
      accumulatedRealSecs: 0,
      lastRealTick: realNow,
      longevitySecs: profile.durationSecs
    };

    await item.update({ [`flags.${MODULE_ID}.light`]: newState });
    await applyActorLight(actor, item, profile, newState);
    await syncLightActiveEffect(actor, item, profile, newState);
    await postLightChatCard(actor, item, profile, newState, "doused");
  }
}

export async function toggleLightHood(item) {
  const profile = getLightProfile(item);
  if (!profile || !profile.hasHood) return;
  const actor = item.actor;
  if (!actor) return;

  const currentState = getLightState(item, profile);
  if (!currentState.active) {
    // Se estiver apagada, acende já com o capuz abaixado
    await toggleLightSource(item, { forceState: true });
    return;
  }

  const worldTime = Number(game.time?.worldTime ?? 0);
  const realNow = Math.floor(Date.now() / 1000);
  const newHooded = !currentState.hooded;

  const newState = {
    active: true,
    hooded: newHooded,
    remainingSecs: currentState.remainingSecs,
    initialRemainingSecs: currentState.remainingSecs,
    startedAtWorldTime: worldTime,
    accumulatedRealSecs: 0,
    lastRealTick: realNow,
    longevitySecs: profile.durationSecs
  };

  await item.update({ [`flags.${MODULE_ID}.light`]: newState });
  await applyActorLight(actor, item, profile, newState);
  await syncLightActiveEffect(actor, item, profile, newState);
  await postLightChatCard(actor, item, profile, newState, "hood");
}

export async function refillLanternOil(item) {
  const profile = getLightProfile(item);
  if (!profile || !profile.usesOil) return;
  const actor = item.actor;
  if (!actor) return;

  const oilItem = findActorOilItem(actor);
  if (!oilItem) {
    ui.notifications.warn(`${actor.name} não possui Óleo no inventário para reabastecer ${item.name}.`);
    return;
  }

  await consumeOneOil(oilItem);
  const currentState = getLightState(item, profile);
  const worldTime = Number(game.time?.worldTime ?? 0);
  const realNow = Math.floor(Date.now() / 1000);

  const newState = {
    active: currentState.active,
    hooded: currentState.hooded,
    remainingSecs: profile.durationSecs,
    initialRemainingSecs: profile.durationSecs,
    startedAtWorldTime: currentState.active ? worldTime : null,
    accumulatedRealSecs: 0,
    lastRealTick: realNow,
    longevitySecs: profile.durationSecs
  };

  await item.update({ [`flags.${MODULE_ID}.light`]: newState });
  if (currentState.active) {
    await syncLightActiveEffect(actor, item, profile, newState);
  }
  ui.notifications.info(`${item.name} foi reabastecida com 1 frasco de ${oilItem.name} (6h).`);
}

export async function expireLightSource(actor, item, profile = getLightProfile(item)) {
  if (!actor || !item || !profile) return;

  const currentQty = Number(item.system?.quantity ?? 1);
  let extraNote = "";
  let itemDeleted = false;

  const expiredState = {
    active: false,
    hooded: false,
    remainingSecs: profile.consumesSelf ? profile.durationSecs : 0,
    initialRemainingSecs: profile.consumesSelf ? profile.durationSecs : 0,
    startedAtWorldTime: null,
    accumulatedRealSecs: 0,
    longevitySecs: profile.durationSecs
  };

  await applyActorLight(actor, item, profile, { ...expiredState, active: false });
  await syncLightActiveEffect(actor, item, profile, { ...expiredState, active: false });

  if (profile.consumesSelf) {
    if (currentQty > 1) {
      const nextQty = currentQty - 1;
      await item.update({
        "system.quantity": nextQty,
        [`flags.${MODULE_ID}.light`]: expiredState
      });
      extraNote = `1 unidade de <strong>${item.name}</strong> foi consumida. Restam <strong>${nextQty}</strong> no inventário.`;
    } else {
      const autoDestroy = item.system?.uses?.autoDestroy !== false;
      if (autoDestroy) {
        itemDeleted = true;
        extraNote = `A última unidade de <strong>${item.name}</strong> queimou completamente e foi consumida.`;
        await item.delete({ ptbrInternalLightExpire: true });
      } else {
        await item.update({
          "system.quantity": 0,
          [`flags.${MODULE_ID}.light`]: { ...expiredState, remainingSecs: 0 }
        });
        extraNote = `A última unidade de <strong>${item.name}</strong> foi consumida.`;
      }
    }
  } else {
    await item.update({
      [`flags.${MODULE_ID}.light`]: { ...expiredState, remainingSecs: 0 }
    });
    extraNote = `O óleo de <strong>${item.name}</strong> acabou.`;
  }

  await postLightChatCard(
    actor,
    item,
    profile,
    { ...expiredState, remainingSecs: 0, active: false },
    "expired",
    extraNote
  );

  if (!itemDeleted && actor.sheet?.rendered) {
    actor.sheet.render();
  }
}

/* -------------------------------------------- */
/*  Monitoramento de Tempo (WorldTime & Real)   */
/* -------------------------------------------- */

function getAllTrackedActors() {
  const map = new Map();
  for (const a of game.actors ?? []) {
    map.set(a.uuid, a);
  }
  for (const t of canvas?.scene?.tokens ?? []) {
    if (t.actor && !map.has(t.actor.uuid)) {
      map.set(t.actor.uuid, t.actor);
    }
  }
  return Array.from(map.values());
}

function isPrimaryLightManager(actor) {
  const activeGM = game.users?.activeGM;
  if (activeGM) return game.user.id === activeGM.id;
  return Boolean(actor?.isOwner);
}

let _checkingLightExpirations = false;

async function checkAllLightSources() {
  if (_checkingLightExpirations) return;
  _checkingLightExpirations = true;
  try {
    for (const actor of getAllTrackedActors()) {
      if (!isPrimaryLightManager(actor)) continue;
      for (const item of actor.items) {
        const profile = getLightProfile(item);
        if (!profile) continue;
        const state = getLightState(item, profile);
        if (!state?.active) continue;
        if (state.remainingSecs <= 0) {
          await expireLightSource(actor, item, profile);
        }
      }
    }

    // Re-renderiza fichas abertas que possuam luz ativa para atualizar os minutos
    for (const actor of getAllTrackedActors()) {
      if (!actor.sheet?.rendered) continue;
      const hasActiveLight = actor.items.some(i => {
        const p = getLightProfile(i);
        return p && Boolean(i.flags?.[MODULE_ID]?.light?.active);
      });
      if (hasActiveLight) {
        updateSheetLightBadgesInPlace(actor.sheet.element, actor);
      }
    }
  } finally {
    _checkingLightExpirations = false;
  }
}

async function tickRealTimeLightSources(secondsElapsed = 15) {
  if (!game.settings.get(MODULE_ID, "realTimeLight")) return;
  if (game.paused || game.combat?.started) return;

  for (const actor of getAllTrackedActors()) {
    if (!isPrimaryLightManager(actor)) continue;
    for (const item of actor.items) {
      const profile = getLightProfile(item);
      if (!profile) continue;
      const raw = item.flags?.[MODULE_ID]?.light;
      if (!raw?.active) continue;

      const newAccumulated = (Number(raw.accumulatedRealSecs) || 0) + secondsElapsed;
      await item.update(
        { [`flags.${MODULE_ID}.light.accumulatedRealSecs`]: newAccumulated },
        { render: false }
      );
    }
  }
  await checkAllLightSources();
}

/* -------------------------------------------- */
/*  Estilos e Interface na Ficha e no Chat      */
/* -------------------------------------------- */

function injectLightStyles() {
  if (document.getElementById("ptbr-light-styles")) return;
  const style = document.createElement("style");
  style.id = "ptbr-light-styles";
  style.textContent = `
    .ptbr-light-toggle {
      color: var(--color-text-light-6, #7a7971);
      transition: color 0.2s ease, filter 0.2s ease, transform 0.15s ease;
      cursor: pointer;
    }
    .ptbr-light-toggle:hover {
      color: #f59e0b;
      transform: scale(1.12);
    }
    .ptbr-light-toggle.active {
      color: #ff9800 !important;
      filter: drop-shadow(0 0 5px rgba(255, 152, 0, 0.85));
    }
    .ptbr-light-toggle.hooded {
      color: #eab308 !important;
      filter: drop-shadow(0 0 3px rgba(234, 179, 8, 0.6));
    }
    .ptbr-light-card .summary {
      align-items: center;
    }
    .ptbr-light-card .ptbr-light-header-title {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .ptbr-light-card .ptbr-light-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
    }
    .ptbr-light-card .ptbr-light-pill.lit {
      color: #f59e0b;
      filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.5));
    }
    .ptbr-light-card .ptbr-light-pill.hooded {
      color: #b45309;
    }
    .ptbr-light-card .ptbr-light-pill.doused,
    .ptbr-light-card .ptbr-light-pill.expired {
      color: #6b7280;
    }
    .ptbr-light-card .ptbr-light-status-line {
      margin: 4px 0 6px;
      font-size: 0.85rem;
    }
    .ptbr-light-card .ptbr-light-extra-note {
      margin: 2px 0 6px;
      font-size: 0.8rem;
      color: #b45309;
    }
    .ptbr-light-card .ptbr-light-info-row {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      margin: 3px 0;
    }
    .ptbr-light-card .ptbr-light-info-row i {
      width: 14px;
      text-align: center;
      color: #d97706;
    }
    .ptbr-light-card .ptbr-light-progress-track {
      width: 100%;
      height: 6px;
      background: rgba(0, 0, 0, 0.2);
      border-radius: 999px;
      overflow: hidden;
      margin: 6px 0 4px;
    }
    .ptbr-light-card .ptbr-light-progress-bar {
      height: 100%;
      border-radius: 999px;
      transition: width 0.3s ease;
    }
    .ptbr-light-card .ptbr-light-progress-bar.active {
      background: linear-gradient(90deg, #f59e0b, #fbbf24);
    }
    .ptbr-light-card .ptbr-light-progress-bar.paused {
      background: #9ca3af;
    }
    .ptbr-light-card .ptbr-light-magic-note {
      font-size: 0.76rem;
      font-style: italic;
      margin-top: 4px;
      opacity: 0.9;
    }
    .ptbr-light-card-buttons {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 6px;
    }
    .ptbr-light-action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      padding: 4px 8px;
      font-size: 0.8rem;
      font-weight: 600;
      border-radius: 4px;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);
}

function updateSheetLightBadgesInPlace(rootEl, actor) {
  if (!rootEl || !actor) return;
  const el = rootEl instanceof HTMLElement ? rootEl : rootEl[0];
  if (!el?.querySelectorAll) return;

  const itemRows = el.querySelectorAll(".item[data-item-id]");
  for (const row of itemRows) {
    const itemId = row.dataset.itemId;
    const item = actor.items.get(itemId);
    const profile = getLightProfile(item);
    if (!profile) continue;

    const state = getLightState(item, profile);

    // Desativa o uso direto com clique esquerdo no nome do item (passa a expandir/recolher a descrição; o uso fica no clique direito)
    const itemNameEl = row.querySelector('.item-row .item-name[data-action="use"]');
    if (itemNameEl) {
      itemNameEl.dataset.action = "toggleExpand";
    }

    // Atualiza ou insere o botão de chama na coluna de controles da linha
    const controlsCol = row.querySelector(".item-row .item-controls");
    if (controlsCol && actor.isOwner) {
      let btn = controlsCol.querySelector(".ptbr-light-toggle");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "unbutton config-button item-control ptbr-light-toggle always-interactive";
        btn.innerHTML = `<i class="fa-solid fa-fire-flame-curved" inert></i>`;
        btn.addEventListener("click", async ev => {
          ev.preventDefault();
          ev.stopPropagation();
          await toggleLightSource(item);
        });
        btn.addEventListener("contextmenu", async ev => {
          if (!profile.hasHood) return;
          ev.preventDefault();
          ev.stopPropagation();
          await toggleLightHood(item);
        });
        controlsCol.prepend(btn);
      }

      btn.classList.toggle("active", state.active && !state.hooded);
      btn.classList.toggle("hooded", state.active && state.hooded);

      const tooltipText = state.active
        ? `${item.name}: Acesa (${formatRemainingTime(state.remainingSecs)}). Clique para apagar${profile.hasHood ? " | Botão direito: Capuz" : ""}`
        : `${item.name}: Apagada (${formatRemainingTime(state.remainingSecs)}). Clique para acender`;
      btn.dataset.tooltip = tooltipText;
      btn.setAttribute("aria-label", tooltipText);
    }
  }
}

/* -------------------------------------------- */
/*  Migração e Padronização de Itens do Mundo   */
/* -------------------------------------------- */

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

function makeUtilityActivityData({ id, name, img, sort = 0, activationType = "action", durationValue = "1", durationUnits = "hour" }) {
  return {
    _id: id,
    type: "utility",
    name,
    img,
    sort,
    activation: { type: activationType, value: 1, condition: "", override: false },
    consumption: { targets: [], scaling: { allowed: false, max: "" }, spellSlot: true },
    description: { chatFlavor: "" },
    duration: { concentration: false, value: durationValue, units: durationUnits, special: "", override: false },
    effects: [],
    range: { units: "self", special: "", override: false },
    target: {
      template: { count: "", contiguous: false, type: "", size: "", width: "", height: "", units: "ft", stationary: false },
      affects: { count: "", type: "self", choice: false, special: "" },
      prompt: false,
      override: false
    },
    roll: { formula: "", name: "", prompt: false, visible: false },
    uses: { spent: 0, recovery: [], max: "" }
  };
}

function buildItemUsesFix(item) {
  let update = null;

  // 1. Correção de uses.max para itens legados
  if (!item.system?.uses?.max) {
    const activities = item.system?.activities ? Array.from(item.system.activities.values?.() ?? Object.values(item.system.activities)) : [];
    const consumesSelfUses = activities.some(act =>
      (act.consumption?.targets ?? []).some(t => t.type === "itemUses" && !t.target)
    );
    if (consumesSelfUses) {
      const ident = item.system?.identifier;
      const cfg = (ident && ITEM_USES_BY_IDENTIFIER[ident]) || (item.name === "Tocha" ? ITEM_USES_BY_IDENTIFIER.torch : null);
      if (cfg) {
        update = { _id: item.id, "system.uses.max": cfg.max };
        if (cfg.autoDestroy !== undefined && "autoDestroy" in (item.system?.uses ?? {})) {
          update["system.uses.autoDestroy"] = cfg.autoDestroy;
        }
        if (cfg.recovery) {
          update["system.uses.recovery"] = cfg.recovery;
        }
      }
    }
  }

  // 2. Padronização das atividades de itens de iluminação no mundo
  const profile = getLightProfile(item);
  if (profile && item.system?.activities) {
    const acts = item.system.activities;
    const getAct = id => (typeof acts.get === "function" ? acts.get(id) : acts[id]);
    const allActs = Array.from(acts.values?.() ?? Object.values(acts));

    if (profile.id === "torch") {
      const lightAct = getAct("ptbrLightTorch00");
      if (!lightAct) {
        update ??= { _id: item.id };
        update["system.activities.ptbrLightTorch00"] = makeUtilityActivityData({
          id: "ptbrLightTorch00",
          name: "Usar",
          img: item.img || "icons/sundries/lights/torch-brown-lit.webp",
          sort: 0,
          durationValue: "1",
          durationUnits: "hour"
        });
      } else if (lightAct.name !== "Usar") {
        update ??= { _id: item.id };
        update["system.activities.ptbrLightTorch00.name"] = "Usar";
      }
      for (const act of allActs) {
        if (act.type === "attack" && (act.name !== "Atacar" || act.target?.template?.type || act.consumption?.targets?.length)) {
          update ??= { _id: item.id };
          update[`system.activities.${act._id}.name`] = "Atacar";
          update[`system.activities.${act._id}.sort`] = 100;
          update[`system.activities.${act._id}.consumption.targets`] = [];
          update[`system.activities.${act._id}.target.template.type`] = "";
          update[`system.activities.${act._id}.target.template.size`] = "";
        }
      }
    } else if (profile.id !== "torch") {
      for (const act of allActs) {
        if (act.type === "utility" && act._id !== "ptbrHoodToggle00" && (act.target?.template?.type || act.name === "Acender / Apagar" || !act.name)) {
          update ??= { _id: item.id };
          update[`system.activities.${act._id}.name`] = "Usar";
          update[`system.activities.${act._id}.target.template.type`] = "";
          update[`system.activities.${act._id}.target.template.size`] = "";
          update[`system.activities.${act._id}.target.prompt`] = false;
          update[`system.activities.${act._id}.consumption.targets`] = [];
        }
      }
      if (profile.hasHood && !getAct("ptbrHoodToggle00")) {
        update ??= { _id: item.id };
        update["system.activities.ptbrHoodToggle00"] = makeUtilityActivityData({
          id: "ptbrHoodToggle00",
          name: "Abaixar / Levantar Capuz",
          img: "icons/sundries/lights/lantern-steel.webp",
          sort: 100,
          activationType: "bonus",
          durationValue: "",
          durationUnits: "inst"
        });
      }
    }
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
    console.warn("dnd-compendium-pt-br | Erro ao migrar itens do mundo:", err);
  }
}

/* -------------------------------------------- */
/*  Hooks e Inicialização                       */
/* -------------------------------------------- */

function registerLightSystemSettings() {
  game.settings.register(MODULE_ID, "realTimeLight", {
    name: "Iluminação em Tempo Real (Estilo Shadowdark)",
    hint: "Se ativado, tochas, velas e lanternas acesas também consomem tempo em tempo real quando o jogo não está pausado e fora de combate.",
    scope: "world",
    config: true,
    type: Boolean,
    default: false
  });
}

function wrapItemUseForLighting() {
  const ItemClass = CONFIG.Item?.documentClass;
  if (!ItemClass || ItemClass.prototype._ptbrLightWrapped) return;

  const originalUse = ItemClass.prototype.use;
  ItemClass.prototype.use = async function (config = {}, dialog = {}, message = {}) {
    if (!this.pack && this.actor && !config?.chooseActivity && !config?.forceAttack && !config?.skipLightToggle) {
      const profile = getLightProfile(this);
      if (profile) {
        await toggleLightSource(this);
        return;
      }
    }
    return originalUse.call(this, config, dialog, message);
  };
  ItemClass.prototype._ptbrLightWrapped = true;
}

export async function triggerLightItemAttack(item, event = null) {
  if (!item || !item.actor) return;
  const activities = item.system?.activities;
  const allActs = activities
    ? Array.from(activities.values?.() ?? Object.values(activities))
    : [];
  const attackAct = allActs.find(a => a.type === "attack");
  if (attackAct && typeof attackAct.use === "function") {
    return attackAct.use({ event });
  }
  return item.use({ event, forceAttack: true, skipLightToggle: true });
}

function setupLightHooks() {
  // Adiciona as opções "Usar" e "Atacar" no menu de contexto (botão direito) dos itens de iluminação
  Hooks.on("dnd5e.getItemContextOptions", (item, options) => {
    if (!item || item.pack || !item.actor || !item.isOwner) return;
    const profile = getLightProfile(item);
    if (!profile) return;

    const customOptions = [
      {
        name: "Usar",
        icon: '<i class="fa-solid fa-fire-flame-curved fa-fw"></i>',
        group: "ptbr-light",
        callback: () => toggleLightSource(item)
      }
    ];

    if (profile.hasAttack) {
      customOptions.push({
        name: "Atacar",
        icon: '<i class="fa-solid fa-gavel fa-fw"></i>',
        group: "ptbr-light",
        callback: () => triggerLightItemAttack(item)
      });
    }

    if (profile.hasHood) {
      const state = getLightState(item, profile);
      if (state?.active) {
        customOptions.push({
          name: state.hooded ? "Levantar Capuz" : "Abaixar Capuz",
          icon: `<i class="fa-solid ${state.hooded ? "fa-sun" : "fa-eye-low-vision"} fa-fw"></i>`,
          group: "ptbr-light",
          callback: () => toggleLightHood(item)
        });
      }
    }

    options.unshift(...customOptions);
  });

  // Intercepta uso direto de atividades em itens de iluminação
  Hooks.on("dnd5e.preUseActivity", (activity, usageConfig, dialogConfig, messageConfig) => {
    const item = activity?.item;
    if (!item || item.pack || !item.actor) return;
    const profile = getLightProfile(item);
    if (!profile) return;

    const actId = activity.id || activity._id;
    const actName = normalizeText(activity.name);

    // Atividade de alternar capuz (Lanterna Coberta / Lanterna de Revelação)
    if (actId === "ptbrHoodToggle00" || actName.includes("capuz")) {
      toggleLightHood(item);
      return false;
    }

    // Atividade de ataque (ex: Atacar com a Tocha) -> permite rolar o ataque sem template e sem destruir a tocha
    if (activity.type === "attack") {
      if (usageConfig.create) usageConfig.create.measuredTemplate = false;
      usageConfig.consume = false;
      usageConfig.hasConsumption = false;
      return;
    }

    // Qualquer atividade utilitária de acender/apagar/luz
    if (activity.type === "utility") {
      toggleLightSource(item);
      return false;
    }
  });

  // Garante que itens de iluminação nunca criem MeasuredTemplate por engano
  Hooks.on("dnd5e.preCreateActivityTemplate", activity => {
    if (getLightProfile(activity?.item)) return false;
  });

  // Renderização da ficha do personagem (injeta botão de chama e ajusta clique na linha)
  const onRenderSheet = (app, html) => {
    const actor = app?.actor ?? app?.document;
    if (!actor || !actor.items) return;
    const rootEl = html instanceof HTMLElement ? html : html?.[0] ?? app.element;
    updateSheetLightBadgesInPlace(rootEl, actor);
  };

  Hooks.on("renderActorSheetV2", onRenderSheet);
  Hooks.on("renderCharacterActorSheet", onRenderSheet);
  Hooks.on("renderNPCActorSheet", onRenderSheet);
  Hooks.on("renderActorSheet", onRenderSheet);

  // Sincroniza quando o efeito ativo de luz é removido manualmente pelo jogador/mestre no HUD
  Hooks.on("deleteActiveEffect", async (effect, options) => {
    if (options?.ptbrInternalLightSync) return;
    const lightItemId = effect.flags?.[MODULE_ID]?.lightItemId;
    if (!lightItemId || !effect.parent) return;
    const actor = effect.parent;
    if (!isPrimaryLightManager(actor)) return;
    const item = actor.items?.get(lightItemId);
    if (!item) return;
    const profile = getLightProfile(item);
    const state = getLightState(item, profile);
    if (state?.active) {
      await toggleLightSource(item, { forceState: false });
    }
  });

  // Desliga a luz no token se o item aceso for excluído do inventário
  Hooks.on("deleteItem", async (item, options) => {
    if (options?.ptbrInternalLightExpire) return;
    const actor = item.actor;
    if (!actor || !isPrimaryLightManager(actor)) return;
    const profile = getLightProfile(item);
    if (!profile) return;
    if (item.flags?.[MODULE_ID]?.light?.active) {
      await applyActorLight(actor, item, profile, { active: false, hooded: false });
      await syncLightActiveEffect(actor, item, profile, { active: false, hooded: false });
    }
  });

  // Quando um token é criado na cena ou o canvas carrega, garante que a distância da luz respeite a unidade da cena
  Hooks.on("createToken", async tokenDoc => {
    const actor = tokenDoc?.actor;
    if (!actor || !isPrimaryLightManager(actor)) return;
    for (const item of actor.items) {
      const profile = getLightProfile(item);
      if (!profile) continue;
      const state = getLightState(item, profile);
      if (state?.active) {
        await applyActorLight(actor, item, profile, state);
        break;
      }
    }
  });

  // Atualização do tempo do mundo (combate, descanso curto/longo, relógio do mestre)
  Hooks.on("updateWorldTime", () => {
    checkAllLightSources();
  });

  // Listener global para botões interativos nos cards de iluminação do Chat
  document.addEventListener("click", async ev => {
    const btn = ev.target.closest?.(".ptbr-light-action-btn[data-ptbr-light-action]");
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const action = btn.dataset.ptbrLightAction;
    const actorUuid = btn.dataset.actorUuid;
    const itemId = btn.dataset.itemId;
    if (!actorUuid || !itemId) return;

    const actor = await fromUuid(actorUuid);
    if (!actor) return;
    if (!actor.isOwner && !game.user.isGM) {
      ui.notifications.warn("Você não tem permissão para controlar os itens deste personagem.");
      return;
    }

    const item = actor.items.get(itemId);
    if (!item) {
      ui.notifications.warn("Este item não está mais no inventário.");
      return;
    }

    if (action === "toggle") {
      await toggleLightSource(item);
    } else if (action === "hood") {
      await toggleLightHood(item);
    } else if (action === "refill") {
      await refillLanternOil(item);
    } else if (action === "attack") {
      const attackAct = item.system?.activities?.find?.(a => a.type === "attack")
        ?? Array.from(item.system?.activities?.values?.() ?? Object.values(item.system?.activities ?? {})).find(a => a.type === "attack");
      if (attackAct && typeof attackAct.use === "function") {
        await attackAct.use({ event: ev });
      } else {
        await item.use({ event: ev, forceAttack: true, skipLightToggle: true });
      }
    }
  });
}

Hooks.once("init", () => {
  registerLightSystemSettings();
});

Hooks.once("setup", () => {
  applyWeaponMappings();
  wrapItemUseForLighting();
  setupLightHooks();
});

Hooks.once("ready", () => {
  injectLightStyles();
  applyWeaponMappings();
  wrapItemUseForLighting();
  migrateWorldItems();

  // Intervalo de 15s para verificar tempo real (quando habilitado nas configurações)
  setInterval(() => {
    tickRealTimeLightSources(15);
  }, 15000);
});
