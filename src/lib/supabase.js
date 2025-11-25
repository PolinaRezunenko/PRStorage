import { createClient } from '@supabase/supabase-js'
// URL и ключ берём из Supabase Dashboard → Project Settings → API
const supabaseUrl = 'https://kqcytkiszniugqatjawo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxY3l0a2lzem5pdWdxYXRqYXdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNTA4MTAsImV4cCI6MjA3OTYyNjgxMH0.grt9INe3FvLCQUPCE0aJ_jL4SssC9FieD9Ot-ueNRGg'
export const supabase = createClient(supabaseUrl, supabaseKey)