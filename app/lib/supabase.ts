import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ehymhaprnyvcfhmxvih.supabase.co'
const supabaseAnonKey = 'sb_publishable_XcVbIe5xgSRVIT0XLfqB2w_jhMVXrRg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)