"use client";

import { usePolling } from "./usePolling";

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

interface GalleryResponse {
  query: string;
  items: GalleryItem[];
}

export function useNasaGallery() {
  const result = usePolling<GalleryResponse>("/api/nasa-gallery", 3600000);
  return {
    ...result,
    data: result.data?.items ?? null,
    query: result.data?.query ?? null,
  };
}
