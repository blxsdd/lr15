import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { readDb, remote } from "./data-service";
import { remoteGuestBySession } from "./remote-store";
export const cookieName="wild_oasis_session";
export const tokenHash=t=>createHash("sha256").update(t).digest("hex");
export function passwordHash(password){const salt=randomBytes(16).toString("hex");return `${salt}:${scryptSync(password,salt,64).toString("hex")}`;}
export function verifyPassword(password,stored){if(typeof stored!=="string")return false;const [salt,hash]=stored.split(":");if(!salt||!hash||!/^[a-f0-9]{128}$/.test(hash))return false;return timingSafeEqual(Buffer.from(hash,"hex"),scryptSync(password,salt,64));}
export async function getGuest(){const token=(await cookies()).get(cookieName)?.value;if(!token)return null;if(remote)return remoteGuestBySession(tokenHash(token));const db=await readDb();const session=db.sessions.find(s=>s.hash===tokenHash(token)&&s.expires>Date.now());if(!session)return null;const guest=db.guests.find(g=>g.id===session.guestId);if(!guest)return null;const {passwordHash:unused,...safe}=guest;return safe;}
export async function requireGuest(next="/account"){const guest=await getGuest();if(!guest)redirect(`/login?next=${encodeURIComponent(next)}`);return guest;}
