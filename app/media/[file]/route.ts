// Public demos and documents stay on the portfolio host so a source checkout
// can display them without redistributing the underlying reports and videos.
const portfolioOrigin = "https://ask-omar-portfolio.omar-alouche-ai.workers.dev";

export async function GET(request: Request, context: { params: Promise<{ file: string }> }) {
  const { file } = await context.params;
  if (new URL(request.url).origin === portfolioOrigin || !/^[a-z0-9-]+\.(pdf|docx|pptx|png|jpg|webp|mp4)$/.test(file)) {
    return new Response(null, { status: 404 });
  }
  return Response.redirect(new URL("/media/" + file, portfolioOrigin), 307);
}
