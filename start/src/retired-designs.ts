export default function retiredDesigns() {
  return new Response(null, { status: 308, headers: { Location: '/' } })
}
