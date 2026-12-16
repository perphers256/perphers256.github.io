import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://nnqkaajaapsalytfjmry.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_BFJgX84zbrHG5gwFl9B4yQ_m3_3GRQs";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
