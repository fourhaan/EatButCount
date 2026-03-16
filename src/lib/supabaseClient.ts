import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

const authStorage = typeof window !== "undefined" ? window.sessionStorage : undefined;

export const supabase = createClient(supabaseUrl, supabasePublishKey, {
	auth: {
		storage: authStorage,
		persistSession: true,
		autoRefreshToken: true,
		detectSessionInUrl: true,
	},
});
