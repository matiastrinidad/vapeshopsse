import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Payment } from 'mercadopago'
import { supabaseAdmin } from '@/lib/supabase'
import type { Order, OrderItem, Sale } from '@/lib/supabase'

// Initialize MercadoPago client
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN!,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('MercadoPago Webhook received:', body)

    // Verify if it's a payment notification
    if (body.type === 'payment') {
      const paymentId = body.data.id

      // Get payment details from MercadoPago
      const payment = new Payment(client)
      const paymentInfo = await payment.get({ id: paymentId })

      console.log('Payment info:', paymentInfo)

      if (!supabaseAdmin) {
        console.error('Supabase admin client not configured')
        return NextResponse.json(
          { error: 'Database not configured' },
          { status: 500 }
        )
      }

      // Extract order data from payment metadata
      const externalReference = paymentInfo.external_reference
      if (!externalReference) {
        console.error('No external reference found')
        return NextResponse.json({ received: true }, { status: 200 })
      }

      // Check if order already exists
      const { data: existingOrder } = await supabaseAdmin
        .from('orders')
        .select('*')
        .eq('external_reference', externalReference)
        .single()

      let orderId: string

      if (existingOrder) {
        // Update existing order
        orderId = existingOrder.id

        const { error: updateError } = await supabaseAdmin
          .from('orders')
          .update({
            payment_id: paymentInfo.id?.toString(),
            status: mapPaymentStatus(paymentInfo.status || 'pending'),
            updated_at: new Date().toISOString(),
          })
          .eq('id', orderId)

        if (updateError) {
          console.error('Error updating order:', updateError)
        }
      } else {
        // Create new order from payment metadata
        const orderData = {
          external_reference: externalReference,
          payment_id: paymentInfo.id?.toString(),
          status: mapPaymentStatus(paymentInfo.status || 'pending'),
          amount: paymentInfo.transaction_amount || 0,
          currency: paymentInfo.currency_id || 'ARS',
          customer_name: `${paymentInfo.payer?.first_name || ''} ${paymentInfo.payer?.last_name || ''}`.trim(),
          customer_email: paymentInfo.payer?.email || '',
          customer_dni: paymentInfo.payer?.identification?.number || '',
          customer_phone: paymentInfo.payer?.phone?.number || '',
          customer_message: paymentInfo.metadata?.customer_message || '',
          items: extractOrderItems(paymentInfo),
        }

        const { data: newOrder, error: insertError } = await supabaseAdmin
          .from('orders')
          .insert(orderData)
          .select('id')
          .single()

        if (insertError) {
          console.error('Error creating order:', insertError)
          return NextResponse.json(
            { error: 'Failed to create order' },
            { status: 500 }
          )
        }

        orderId = newOrder.id
      }

      // Handle different payment statuses
      switch (paymentInfo.status) {
        case 'approved':
          await handleApprovedPayment(paymentInfo, orderId)
          break

        case 'rejected':
          console.log('Payment rejected:', paymentId)
          break

        case 'pending':
          console.log('Payment pending:', paymentId)
          break

        case 'cancelled':
          console.log('Payment cancelled:', paymentId)
          break

        default:
          console.log('Unknown payment status:', paymentInfo.status)
      }
    }

    // Always return 200 to acknowledge receipt
    return NextResponse.json({ received: true }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleApprovedPayment(paymentInfo: any, orderId: string) {
  if (!supabaseAdmin) return

  console.log('Processing approved payment:', paymentInfo.id)

  // Calculate commission (MercadoPago typically charges around 3-5%)
  const amount = paymentInfo.transaction_amount || 0
  const commission = amount * 0.035 // 3.5% commission
  const netAmount = amount - commission

  // Create sale record
  const saleData: Omit<Sale, 'id' | 'created_at'> = {
    order_id: orderId,
    payment_id: paymentInfo.id?.toString() || '',
    amount: amount,
    commission: commission,
    net_amount: netAmount,
    payment_method: paymentInfo.payment_method_id || '',
    payment_type: paymentInfo.payment_type_id || '',
    processed_at: new Date().toISOString(),
  }

  const { error: saleError } = await supabaseAdmin
    .from('sales')
    .insert(saleData)

  if (saleError) {
    console.error('Error creating sale record:', saleError)
  }

  // Here you could add additional logic like:
  // - Send confirmation email to customer
  // - Update inventory
  // - Trigger order fulfillment
  // - Send notifications to admin

  console.log('Payment processing completed for order:', orderId)
}

function mapPaymentStatus(mpStatus: string): 'pending' | 'approved' | 'rejected' | 'cancelled' {
  switch (mpStatus) {
    case 'approved':
      return 'approved'
    case 'rejected':
      return 'rejected'
    case 'cancelled':
      return 'cancelled'
    case 'pending':
    case 'in_process':
    default:
      return 'pending'
  }
}

function extractOrderItems(paymentInfo: any): OrderItem[] {
  // Try to extract items from payment data
  if (paymentInfo.additional_info?.items) {
    return paymentInfo.additional_info.items.map((item: any) => ({
      id: item.id || '',
      title: item.title || '',
      unit_price: item.unit_price || 0,
      quantity: item.quantity || 1,
      picture_url: item.picture_url || '',
    }))
  }

  // Fallback: create single item from payment info
  return [{
    id: 'item_1',
    title: paymentInfo.description || 'Producto VapeShop CBA',
    unit_price: paymentInfo.transaction_amount || 0,
    quantity: 1,
    picture_url: '',
  }]
}

// Handle GET requests (for webhook verification)
export async function GET() {
  return NextResponse.json({
    status: 'MercadoPago webhook endpoint active',
    timestamp: new Date().toISOString()
  })
}