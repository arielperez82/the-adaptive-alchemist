import { serve } from 'std/http/server'

import { handler } from './handler.ts'

serve(handler)
