import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qfvxfakfgjtbfvwasstj.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmdnhmYWtmZ2p0YmZ2d2Fzc3RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2Njg1NTcsImV4cCI6MjA3MTI0NDU1N30.43AEQvX9iSNBZU2KvlB96AzXHvt32JlXowRO1Tw1KJM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)