import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { ALL_PRODUCTS } from '@/lib/products'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
  )
}

export async function POST(req: NextRequest) {
  const { productId, name, email } = await req.json()

  const product = ALL_PRODUCTS.find(p => p.id === productId)
  if (!product) {
    return NextResponse.json({ error: 'Nieznany produkt.' }, { status: 400 })
  }

  // Zapis zamówienia w Supabase
  const supabase = getSupabase()
  const { data: order, error } = await supabase
    .from('orders')
    .insert({
      customer_name: name,
      customer_email: email,
      product_id: product.id,
      product_name: product.name,
      amount: product.price,
      status: 'pending',
    })
    .select()
    .single()

  if (error) {
    console.error('Supabase insert error:', error)
    return NextResponse.json({ error: 'Błąd zapisu zamówienia.' }, { status: 500 })
  }

  // TODO: Przelewy24 — gdy będą klucze, tu tworzymy transakcję i zwracamy redirectUrl
  // Na razie zwracamy potwierdzenie z danymi do przelewu
  const merchantId = process.env.P24_MERCHANT_ID
  if (!merchantId) {
    return NextResponse.json({
      orderId: order.id,
      message: 'Płatności online wkrótce. Przelej na konto Mateusz Zapart.',
      bankTransfer: true,
    })
  }

  // Przelewy24 integration (aktywna gdy P24_MERCHANT_ID jest ustawiony)
  // const p24 = new Przelewy24(merchantId, process.env.P24_CRC_KEY!, process.env.P24_API_KEY!, { sandbox: false })
  // const transaction = await p24.registerTransaction({ ... })
  // return NextResponse.json({ redirectUrl: transaction.url })

  return NextResponse.json({ orderId: order.id, bankTransfer: true })
}
