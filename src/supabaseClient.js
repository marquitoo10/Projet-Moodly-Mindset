import { createClient } from '@supabase/supabase-js'


const supabaseUrl = 'https://aifnpmnwykyjihrplaqt.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpZm5wbW53eWt5amlocnBsYXF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwODQ0MDIsImV4cCI6MjA3NjY2MDQwMn0.IW5o-Rj_xNtLIuJwAwSU3esUl5H1rreo-T40zf3fKZk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)