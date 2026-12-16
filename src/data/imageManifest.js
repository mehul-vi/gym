/**
 * IMAGE MANIFEST — ROCK XTREME FITNESS 2.0
 *
 * All Pexels placeholder images used in the project.
 * Replace each with actual gym photos before launch.
 *
 * Naming convention for local assets:
 *   /public/images/{category}/{kebab-case-name}.{jpg|webp}
 *
 * Recommended sizes:
 *   - Hero background: 1920x1080 (min), 2560x1440 (preferred)
 *   - Section images: 1200x800 (4:3) or 1600x900 (16:9)
 *   - Gallery thumbnails: 800x600 (4:3)
 *   - Trainer portraits: 900x1200 (3:4 portrait)
 *   - Program cards: 1200x800 (3:2)
 */

export const imageManifest = {
  // HERO
  heroBackground: {
    current: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Training floor at ROCK XTREME FITNESS 2.0",
    suggestedPath: "/images/hero/training-floor.jpg",
    category: "hero",
    dimensions: "1920x1080+",
    description: "Wide shot of the main training floor showing barbells, racks, and open space",
  },

  // ABOUT SECTION
  aboutWideImage: {
    current: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Main barbell and strength training floor at ROCK XTREME FITNESS 2.0",
    suggestedPath: "/images/about/strength-floor-wide.jpg",
    category: "about",
    dimensions: "1600x900",
    description: "Wide editorial photo of barbell area and free-weight racks",
  },

  // PROGRAMS (5 images)
  programs: [
    {
      id: "strength-training",
      current: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Strength training with barbells and squat racks",
      suggestedPath: "/images/programs/strength-training.jpg",
      category: "programs",
      dimensions: "1200x800",
    },
    {
      id: "weight-training",
      current: "https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Weight training with dumbbells and cable machines",
      suggestedPath: "/images/programs/weight-training.jpg",
      category: "programs",
      dimensions: "1200x800",
    },
    {
      id: "cardio",
      current: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Cardio area with treadmills and cycles",
      suggestedPath: "/images/programs/cardio.jpg",
      category: "programs",
      dimensions: "1200x800",
    },
    {
      id: "personal-training",
      current: "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Personal training session on gym floor",
      suggestedPath: "/images/programs/personal-training.jpg",
      category: "programs",
      dimensions: "1200x800",
    },
    {
      id: "fitness-programs",
      current: "https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Group fitness class or beginner onboarding",
      suggestedPath: "/images/programs/fitness-programs.jpg",
      category: "programs",
      dimensions: "1200x800",
    },
  ],

  // TRAINERS (4 placeholder portraits)
  trainers: [
    {
      id: "trainer-slot-1",
      current: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Lead Strength Coach portrait",
      suggestedPath: "/images/trainers/coach-1.jpg",
      category: "trainers",
      dimensions: "900x1200",
      notes: "Replace with actual Lead Strength Coach photo, name, and credentials",
    },
    {
      id: "trainer-slot-2",
      current: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Conditioning & Fat-Loss Coach portrait",
      suggestedPath: "/images/trainers/coach-2.jpg",
      category: "trainers",
      dimensions: "900x1200",
      notes: "Replace with actual Conditioning Coach photo and credentials",
    },
    {
      id: "trainer-slot-3",
      current: "https://images.pexels.com/photos/6550838/pexels-photo-6550838.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Personal Trainer portrait",
      suggestedPath: "/images/trainers/coach-3.jpg",
      category: "trainers",
      dimensions: "900x1200",
      notes: "Replace with actual 1-on-1 Personal Trainer photo and specialization",
    },
    {
      id: "trainer-slot-4",
      current: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Beginner Onboarding & Mobility Coach portrait",
      suggestedPath: "/images/trainers/coach-4.jpg",
      category: "trainers",
      dimensions: "900x1200",
      notes: "Replace with actual Mobility Coach photo and details",
    },
  ],

  // GALLERY (7 images)
  gallery: [
    {
      id: "gallery-1",
      current: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1400",
      title: "Strength & Barbell Floor",
      category: "training",
      suggestedPath: "/images/gallery/strength-barbell-floor.jpg",
      dimensions: "1400x1050",
    },
    {
      id: "gallery-2",
      current: "https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Free Weights & Dumbbell Rack",
      category: "equipment",
      suggestedPath: "/images/gallery/free-weights-dumbbells.jpg",
      dimensions: "1200x900",
    },
    {
      id: "gallery-3",
      current: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Cardio & Treadmill Zone",
      category: "cardio",
      suggestedPath: "/images/gallery/cardio-treadmill-zone.jpg",
      dimensions: "1200x900",
    },
    {
      id: "gallery-4",
      current: "https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Plate-Loaded & Cable Area",
      category: "equipment",
      suggestedPath: "/images/gallery/plate-loaded-cable-area.jpg",
      dimensions: "1200x900",
    },
    {
      id: "gallery-5",
      current: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Heavy Compound Training",
      category: "equipment",
      suggestedPath: "/images/gallery/heavy-compound-training.jpg",
      dimensions: "1200x900",
    },
    {
      id: "gallery-6",
      current: "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "1-on-1 Floor Coaching",
      category: "training",
      suggestedPath: "/images/gallery/one-on-one-coaching.jpg",
      dimensions: "1200x900",
    },
    {
      id: "gallery-7",
      current: "https://images.pexels.com/photos/3838389/pexels-photo-3838389.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Functional Conditioning",
      category: "cardio",
      suggestedPath: "/images/gallery/functional-conditioning.jpg",
      dimensions: "1200x900",
    },
  ],

  // OPEN GRAPH / SOCIAL SHARE
  ogImage: {
    current: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200",
    suggestedPath: "/images/og/og-default.jpg",
    dimensions: "1200x630",
    description: "Default social share image - gym exterior or branded hero shot",
  },
};

export const imageCategories = [
  "hero",
  "about",
  "programs",
  "trainers",
  "gallery",
  "og",
];

export const totalImages = 1 + 1 + 5 + 4 + 7 + 1; // 19 images total

export const getImagesByCategory = (category) => {
  const manifest = imageManifest;
  if (category === "hero") return [manifest.heroBackground];
  if (category === "about") return [manifest.aboutWideImage];
  if (category === "programs") return manifest.programs;
  if (category === "trainers") return manifest.trainers;
  if (category === "gallery") return manifest.gallery;
  if (category === "og") return [manifest.ogImage];
  return [];
};