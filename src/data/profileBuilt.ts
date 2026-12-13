// The profile as one JSON Resume document per build, shared by /profile/, /profile.json, /profile.md and /llms.txt.
import { profileDocument } from '../lib/profile';
import { demos } from './automatic';
import { buildDate } from './built';
import { profile } from './profile';

export const profileDocumentNow = profileDocument(profile, demos, buildDate.toISOString().slice(0, 10));
