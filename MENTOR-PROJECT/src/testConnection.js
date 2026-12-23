import { supabase } from "./supabaseClient";

async function testConnection() {
  const { data, error } = await supabase.from("profiles").select("*").limit(1);

  if (error) {
    console.log("Connection Error:", error.message);
  } else {
    console.log("Supabase Connected Successfully!", data);
  }
}

testConnection();
