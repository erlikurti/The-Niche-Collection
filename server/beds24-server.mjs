import http from "node:http";
import { existsSync, readFileSync } from "node:fs";

const loadEnv = () => {
  const envPath = new URL("../.env", import.meta.url);
  if (!existsSync(envPath)) {
    return;
  }

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separator = trimmed.indexOf("=");
    if (separator === -1) {
      continue;
    }

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
};

loadEnv();

const port = Number(process.env.PORT || 3001);
const beds24Token = process.env.BEDS24_TOKEN;
const beds24RefreshToken = process.env.BEDS24_REFRESH_TOKEN;

let cachedAccessToken = {
  token: beds24Token || "",
  expiresAt: beds24Token ? Date.now() + 23 * 60 * 60 * 1000 : 0,
};

const propertyMap = {
  "niche-boutique-hotel": {
    propId: process.env.BEDS24_NICHE_BOUTIQUE_PROP_ID || "232595",
  },
  "villa-niche": {
    propId: process.env.BEDS24_VILLA_NICHE_PROP_ID || "",
  },
  "unique-traditional-house": {
    propId: process.env.BEDS24_TRADITIONAL_HOUSE_PROP_ID || "",
  },
};

const roomMap = {
  "01 Double Room with Garden View": process.env.BEDS24_ROOM_01_ID || "",
  "02 Triple Room with Garden View": process.env.BEDS24_ROOM_02_ID || "",
  "03 Double Room with Balcony": process.env.BEDS24_ROOM_03_ID || "",
  "04 Triple Room with Balcony": process.env.BEDS24_ROOM_04_ID || "",
  "05 Suite with Balcony": process.env.BEDS24_ROOM_05_ID || "",
  "06 Triple Room with City View": process.env.BEDS24_ROOM_06_ID || "",
  "07 Apartment with Terrace": process.env.BEDS24_ROOM_07_ID || "",
  "Double Room": process.env.BEDS24_VILLA_DOUBLE_ROOM_ID || "",
  "Suite": process.env.BEDS24_VILLA_SUITE_ID || "",
  "Entire traditional house": process.env.BEDS24_TRADITIONAL_HOUSE_ROOM_ID || "",
};

const demoRoomRates = {
  "01 Double Room with Garden View": 95,
  "02 Triple Room with Garden View": 120,
  "03 Double Room with Balcony": 110,
  "04 Triple Room with Balcony": 135,
  "05 Suite with Balcony": 175,
  "06 Triple Room with City View": 130,
  "07 Apartment with Terrace": 190,
  "Double Room": 105,
  "Suite": 155,
  "Entire traditional house": 180,
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "http://127.0.0.1:5173",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify(payload));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body ? JSON.parse(body) : {}));
    req.on("error", reject);
  });

const required = ["propertyId", "checkIn", "checkOut", "firstName", "lastName", "email", "phone"];

const getBeds24Token = async () => {
  if (cachedAccessToken.token && cachedAccessToken.expiresAt > Date.now() + 60_000) {
    return cachedAccessToken.token;
  }

  if (!beds24RefreshToken) {
    return "";
  }

  const response = await fetch("https://api.beds24.com/v2/authentication/token", {
    headers: {
      accept: "application/json",
      refreshToken: beds24RefreshToken,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.token) {
    throw new Error(data.error || "Beds24 token refresh failed.");
  }

  cachedAccessToken = {
    token: data.token,
    expiresAt: Date.now() + Number(data.expiresIn || 86400) * 1000,
  };

  return cachedAccessToken.token;
};

const beds24Request = async (path, options = {}) => {
  const token = await getBeds24Token();
  if (!token) {
    return null;
  }

  const response = await fetch(`https://api.beds24.com/v2${path}`, {
    ...options,
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      token,
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify(data) || `Beds24 returned ${response.status}`);
  }

  return data;
};

const buildDemoAvailability = ({ propertyId, checkIn, checkOut }) => {
  const nights = Math.max(
    1,
    Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000)
  );
  const roomNames = Object.entries(roomMap)
    .filter(([, roomId]) => roomId || !beds24Token)
    .map(([name]) => name);
  const filteredRoomNames =
    propertyId === "niche-boutique-hotel"
      ? roomNames.filter((name) => name.match(/^\d{2}/))
      : propertyId === "villa-niche"
        ? roomNames.filter((name) => ["Double Room", "Suite"].includes(name))
        : ["Entire traditional house"];

  return filteredRoomNames.map((roomType) => {
    const nightlyRate = demoRoomRates[roomType] || 120;
    return {
      roomType,
      roomId: roomMap[roomType] || "",
      available: true,
      currency: "EUR",
      nightlyRate,
      totalRate: nightlyRate * nights,
      source: "demo",
    };
  });
};

const normalizeOffer = (room, offer) => {
  const roomId = String(room.roomId || offer.roomId || offer.roomid || offer.roomTypeId || "");
  const roomType =
    Object.entries(roomMap).find(([, id]) => String(id) === roomId)?.[0] ||
    room.roomName ||
    offer.roomName ||
    offer.name ||
    roomId;
  const totalRate = Number(offer.price || offer.totalPrice || offer.total || offer.amount || 0);

  return {
    roomType,
    roomId,
    available: offer.available !== false && Number(offer.unitsAvailable ?? 1) > 0,
    currency: offer.currency || "EUR",
    nightlyRate: Number(offer.pricePerNight || offer.nightlyRate || 0),
    totalRate,
    offerId: offer.offerId || offer.id || "",
    unitsAvailable: offer.unitsAvailable,
    offerName: offer.offerName,
    source: "beds24",
  };
};

const getBeds24Availability = async ({ propertyId, checkIn, checkOut, adults, children }) => {
  const property = propertyMap[propertyId];
  if (!property?.propId) {
    throw new Error("Beds24 property id is missing for this property.");
  }

  const search = new URLSearchParams({
    propertyId: property.propId,
    arrival: checkIn,
    departure: checkOut,
    numAdults: String(adults || 2),
    numChildren: String(children || 0),
  });

  const mappedRoomIds = Object.values(roomMap).filter(Boolean);
  mappedRoomIds.forEach((roomId) => search.append("roomId", roomId));

  const data = await beds24Request(`/inventory/rooms/offers?${search.toString()}`);
  if (!data) {
    return buildDemoAvailability({ propertyId, checkIn, checkOut });
  }

  const rooms = Array.isArray(data) ? data : data.data || data.rooms || [];
  return rooms
    .flatMap((room) => {
      const offers = room.offers || [];
      return offers.map((offer) => normalizeOffer(room, offer));
    })
    .filter((offer) => offer.roomType);
};

const createBeds24Booking = async (booking) => {
  const token = await getBeds24Token();

  if (!token) {
    return {
      demo: true,
      bookingId: `DEMO-${Date.now()}`,
      message: "Beds24 credentials are not configured. Booking was validated but not sent to Beds24.",
    };
  }

  const property = propertyMap[booking.propertyId];
  if (!property?.propId) {
    throw new Error("Beds24 property id is missing for this property.");
  }

  const roomId = roomMap[booking.roomType] || undefined;
  const payload = {
    propId: Number(property.propId),
    roomId: roomId ? Number(roomId) : undefined,
    arrival: booking.checkIn,
    departure: booking.checkOut,
    firstName: booking.firstName,
    lastName: booking.lastName,
    email: booking.email,
    phone: booking.phone,
    numAdult: booking.adults,
    numChild: booking.children,
    notes: booking.note,
  };

  const response = await fetch("https://api.beds24.com/v2/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    body: JSON.stringify([payload]),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify(data) || `Beds24 returned ${response.status}`);
  }

  return data;
};

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);

  if (url.pathname === "/api/availability" && req.method === "GET") {
    try {
      const params = Object.fromEntries(url.searchParams.entries());
      if (!params.propertyId || !params.checkIn || !params.checkOut) {
        sendJson(res, 400, { success: false, error: "propertyId, checkIn and checkOut are required." });
        return;
      }

      const offers = await getBeds24Availability({
        propertyId: params.propertyId,
        checkIn: params.checkIn,
        checkOut: params.checkOut,
        adults: Number(params.adults || 2),
        children: Number(params.children || 0),
      });

      sendJson(res, 200, { success: true, offers });
    } catch (error) {
      sendJson(res, 500, { success: false, error: error.message });
    }
    return;
  }

  if (url.pathname !== "/api/bookings" || req.method !== "POST") {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  try {
    const booking = await readBody(req);
    const missing = required.filter((field) => !booking[field]);

    if (missing.length) {
      sendJson(res, 400, { error: `Missing required fields: ${missing.join(", ")}` });
      return;
    }

    const result = await createBeds24Booking(booking);
    sendJson(res, 200, { success: true, result });
  } catch (error) {
    sendJson(res, 500, { success: false, error: error.message });
  }
});

server.listen(port, () => {
  console.log(`Beds24 booking server running on http://127.0.0.1:${port}`);
});
