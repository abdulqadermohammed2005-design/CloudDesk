import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://dqeaphpxjpbrvihehewe.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_7DL5hGCHzhrWlYyeDIm6gQ_NdNl8yff";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);