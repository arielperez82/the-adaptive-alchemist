import { assertEquals } from 'std/assert'

import { handler } from './handler.ts'

const SECRET_ENV = 'RESEND_CONTACT_UPDATE_WEBHOOK_SECRET'

const webhookRequest = () =>
  new Request('http://localhost/unsubscribe', {
    method: 'POST',
    body: JSON.stringify({ type: 'contact.updated', data: {} })
  })

Deno.test(
  'responds 500 server misconfiguration when the webhook secret is not set',
  async () => {
    Deno.env.delete(SECRET_ENV)

    const response = await handler(webhookRequest())

    assertEquals(response.status, 500)
    assertEquals(await response.json(), {
      error: 'Server misconfigured: missing webhook secret'
    })
  }
)

Deno.test('responds 401 when the webhook signature is invalid', async () => {
  Deno.env.set(SECRET_ENV, 'whsec_' + btoa('test-secret-test-secret-1234'))

  const response = await handler(webhookRequest())

  assertEquals(response.status, 401)
  assertEquals(await response.json(), { error: 'Invalid webhook signature' })
})
