import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vofesuaymfljplgruaea.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvZmVzdWF5bWZsanBsZ3J1YWVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Nzk1MzksImV4cCI6MjA3NzU1NTUzOX0.5CJGov9Kolm4b1G-Hn7Kxm9SzU911yu1Cl8Ph4k5F-M";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
