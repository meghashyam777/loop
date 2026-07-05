const SUPABASE_URL = 'https://jgjpyskesqtfluyaiqot.supabase.co'
const SUPABASE_KEY = 'sb_publishable_0wuGyGc-_OLfjgY6XpYKEA_jxYYMepM'

const { createClient } = supabase
const db = createClient(SUPABASE_URL, SUPABASE_KEY)