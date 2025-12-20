// Required for Static Export Mode (output: "export")
export async function generateStaticParams() {
  // We return an empty list so Next.js exports the dynamic route placeholder
  return [];
}

import GalleryDetailPage from "./galleryDetails";

export default function Page({ params }: { params: { id: string } }) {
  return <GalleryDetailPage id={params.id} />;
}
