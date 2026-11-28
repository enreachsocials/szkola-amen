import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
  )
}

// Przelewy24 wysyła POST na ten endpoint po zrealizowaniu płatności
export async function POST(req: NextRequest) {
  const body = await req.json()

  // TODO: weryfikacja podpisu CRC z Przelewy24
  // const isValid = verifyP24Signature(body, process.env.P24_CRC_KEY!)
  // if (!isValid) return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })

  const { merchantOrderId, amount, currency, sign } = body
  void sign // used for signature verification

  if (currency !== 'PLN') {
    return NextResponse.json({ error: 'Unexpected currency' }, { status: 400 })
  }

  const supabase = getSupabase()
  await supabase
    .from('orders')
    .update({ status: 'paid', p24_token: merchantOrderId })
    .eq('id', merchantOrderId)
    .eq('amount', amount / 100) // P24 wysyła grosze

  return NextResponse.json({ status: 'OK' })
}
