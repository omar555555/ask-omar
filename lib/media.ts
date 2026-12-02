export type PortfolioMedia = { kind: 'video' | 'image' | 'pdf' | 'link'; title: string; url: string };

// Only assets selected for the public portfolio are listed here.
const mediaBySource: Record<string, PortfolioMedia> = {
  cv: { kind: 'pdf', title: 'Omar Alouche · Curriculum vitae', url: '/media/omar-alouche-cv-ai-portfolio.pdf' },
  certificates: { kind: 'pdf', title: 'Omar Alouche · Certificate bundle', url: '/media/omar-alouche-certificates.pdf' },
  'aviation-stack': { kind: 'image', title: 'Airline BI · Presentation slide 2', url: '/media/airline-stack.png' },
  'pfe-aviation-schema': { kind: 'image', title: 'Airline BI · Warehouse schema', url: '/media/airline-schema.png' },
  'pfe-vision-annotations': { kind: 'link', title: 'Computer vision · View dataset on Roboflow', url: 'https://app.roboflow.com/omar55/ai-for-dermatology/browse?queryText=&pageSize=100&startingIndex=0&browseQuery=true' },
  aviation: { kind: 'video', title: 'Airline BI · Project walkthrough', url: '/media/airline-bi.mp4' },
  'pfe-mercedes-report': { kind: 'pdf', title: 'Mercedes-Benz · Project summary', url: '/media/mercedes-project-summary.pdf' },
  'mercedes-ai-analysis': { kind: 'image', title: 'Mercedes-Benz · Analyse IA (Power BI)', url: '/media/mercedes-ai-analysis.png' },
  animation: { kind: 'video', title: 'Mystical Knights · 3D animated short', url: '/media/mystical-knights.mp4' },
  defenses: { kind: 'video', title: 'Academic defense scheduling · Demo', url: '/media/defense-scheduling.mp4' },
  'pfe-defenses-demo': { kind: 'video', title: 'Academic defense scheduling · Demo', url: '/media/defense-scheduling.mp4' },
  'pfe-defenses-services': { kind: 'image', title: 'Academic defense scheduling · Five microservices (slide 6)', url: '/media/defense-services.png' },
  'pfe-defenses-stack': { kind: 'image', title: 'Academic defense scheduling · Technology stack (slide 9)', url: '/media/defense-stack.png' },
  'defenses-presentation': { kind: 'link', title: 'Academic defense scheduling · Presentation (PPTX)', url: '/media/defense-scheduling.pptx' },
  mercedes: { kind: 'pdf', title: 'Mercedes-Benz · Project summary', url: '/media/mercedes-project-summary.pdf' },
  'mercedes-walkthrough': { kind: 'video', title: 'Mercedes-Benz · Power BI walkthrough', url: '/media/mercedes-bi-walkthrough.mp4' },
  'last-day': { kind: 'video', title: 'Last Day · Android app demo', url: '/media/last-day-demo.mp4' },
  'last-day-video': { kind: 'video', title: 'Last Day · Android app demo', url: '/media/last-day-demo.mp4' },
  'last-day-report': { kind: 'link', title: 'Last Day · Project and troubleshooting report (DOCX)', url: '/media/last-day-project-report.docx' },
  'oracle-genai': { kind: 'pdf', title: 'Oracle · Generative AI Professional certificate', url: '/media/oracle-generative-ai-professional.pdf' },
  'oracle-foundations': { kind: 'pdf', title: 'Oracle · AI Foundations Associate certificate', url: '/media/oracle-ai-foundations-associate.pdf' },
  'nvidia-deep-learning': { kind: 'pdf', title: 'NVIDIA · Fundamentals of Deep Learning certificate', url: '/media/nvidia-fundamentals-deep-learning.pdf' },
  'nvidia-prompt': { kind: 'pdf', title: 'NVIDIA · Building LLM Applications With Prompt Engineering certificate', url: '/media/nvidia-llm-prompt-engineering.pdf' },
  'microsoft-ai-skills-fest': { kind: 'pdf', title: 'Microsoft · AI Skills Fest 2026 badge', url: '/media/microsoft-ai-skills-fest.pdf' },
  'flutter-training': { kind: 'pdf', title: '4C ISIMS / Orange Digital Center · Flutter training record', url: '/media/flutter-training.pdf' },
  'daad-ai-iot': { kind: 'pdf', title: 'Germenaiot / DAAD · AI & IoT workshop attendance certificate', url: '/media/daad-ai-iot-workshop.pdf' },
  'ieee-membership': { kind: 'pdf', title: 'IEEE · Student membership recognition', url: '/media/ieee-student-membership.pdf' },
  profile: { kind: 'image', title: 'Omar Alouche', url: '/omar.png' },
};

export function mediaForSource(id: string): PortfolioMedia | undefined {
  if (id === "software" || id.startsWith("municipal-")) return { kind: "pdf", title: "SGII · Municipal intervention report", url: "/media/municipal-intervention-report.pdf" };
  if (id === 'animation-video') return mediaBySource.animation;
  if (id === 'aviation-video') return mediaBySource.aviation;
  if (/^last-day-(workflow|storage|architecture|debugging)$/.test(id)) return mediaBySource['last-day-report'];
  return Object.hasOwn(mediaBySource, id) ? mediaBySource[id] : undefined;
}
