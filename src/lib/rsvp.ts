// Demo only: this public card keeps RSVP answers on the guest's device and sends nothing anywhere.
export const isRsvpConfigured = false

export interface RsvpData {
  name: string
  attending: boolean
  guest_count: number
  message: string
}

export async function submitRsvp(_data: RsvpData) {
  await new Promise((r) => setTimeout(r, 600))
  return true
}
