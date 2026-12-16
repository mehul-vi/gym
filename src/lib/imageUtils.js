/**
 * Image utility — resolves image URLs with fallback to Pexels placeholders.
 * When local images are added to /public/images/, update the manifest
 * and set USE_LOCAL_IMAGES = true to switch automatically.
 */

import { imageManifest } from "../data/imageManifest";

const USE_LOCAL_IMAGES = false; // Set to true when local images are ready

const BASE_URL = typeof window !== "undefined" ? window.location.origin : "";

function resolveLocal(path) {
  if (!path) return "";
  return `${BASE_URL}${path}`;
}

function getManifestImage(key, fallback) {
  if (!USE_LOCAL_IMAGES) return fallback;

  const keys = key.split(".");
  let value = imageManifest;
  for (const k of keys) {
    value = value?.[k];
    if (!value) break;
  }

  if (value?.suggestedPath) {
    return resolveLocal(value.suggestedPath);
  }
  return fallback;
}

export function getHeroImage() {
  return getManifestImage("heroBackground", imageManifest.heroBackground.current);
}

export function getAboutWideImage() {
  return getManifestImage("aboutWideImage", imageManifest.aboutWideImage.current);
}

export function getProgramImage(programId) {
  const program = imageManifest.programs.find((p) => p.id === programId);
  if (!program) return "";
  return getManifestImage(`programs.${programId}`, program.current);
}

export function getTrainerImage(trainerId) {
  const trainer = imageManifest.trainers.find((t) => t.id === trainerId);
  if (!trainer) return "";
  return getManifestImage(`trainers.${trainerId}`, trainer.current);
}

export function getGalleryImage(galleryId) {
  const image = imageManifest.gallery.find((g) => g.id === galleryId);
  if (!image) return "";
  return getManifestImage(`gallery.${galleryId}`, image.current);
}

export function getOGImage() {
  return getManifestImage("ogImage", imageManifest.ogImage.current);
}

export function getAllImagePaths() {
  const paths = [];
  if (USE_LOCAL_IMAGES) {
    paths.push(resolveLocal(imageManifest.heroBackground.suggestedPath));
    paths.push(resolveLocal(imageManifest.aboutWideImage.suggestedPath));
    imageManifest.programs.forEach((p) => paths.push(resolveLocal(p.suggestedPath)));
    imageManifest.trainers.forEach((t) => paths.push(resolveLocal(t.suggestedPath)));
    imageManifest.gallery.forEach((g) => paths.push(resolveLocal(g.suggestedPath)));
    paths.push(resolveLocal(imageManifest.ogImage.suggestedPath));
  }
  return paths.filter(Boolean);
}

export { USE_LOCAL_IMAGES, imageManifest };