import type { WorkCategory } from './workNavigation'
import design0 from '../assets/images/gallery/white-pillars.webp'
import design1 from '../assets/images/gallery/cream-lounge.webp'
import design2 from '../assets/images/gallery/gold-canopy.webp'
import design3 from '../assets/images/gallery/ruby-arch.webp'
import design4 from '../assets/images/gallery/butterfly-backdrop.webp'
import design5 from '../assets/images/gallery/shell-seat.webp'
import design6 from '../assets/images/gallery/blue-tablescape.webp'
import design7 from '../assets/images/gallery/woven-lanterns.webp'
import weddingImage from '../assets/images/gallery/wedding.webp'
import engagementImage from '../assets/images/gallery/engagement.webp'
import birthdayImage from '../assets/images/gallery/birthday.webp'
import traditionalImage from '../assets/images/gallery/traditional.webp'
import babyShowerImage from '../assets/images/gallery/baby-shower.webp'
import specialEventImage from '../assets/images/gallery/special-event.webp'
import traditionalSwing from '../assets/images/gallery/traditional-swing.webp'
import pastelBalloonBackdrop from '../assets/images/gallery/pastel-balloon-backdrop.webp'
import peacockChairs from '../assets/images/gallery/peacock-chairs.webp'
import illuminatedFloralArch from '../assets/images/gallery/illuminated-floral-arch.webp'
import blushLoveseat from '../assets/images/gallery/blush-loveseat.webp'

export const galleryGroups = ["Weddings & Engagements","Milestones","Traditional Celebrations","Styling Details"] as const

export type GalleryGroup = typeof galleryGroups[number]

export type GalleryItem = {
  id: string
  title: string
  category: GalleryGroup
  service: WorkCategory
  imageUrl: string
  alt: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'traditional-swing',
    service: 'traditional',
    title: 'Traditional Swing Stage',
    category: galleryGroups[2],
    imageUrl: traditionalSwing,
    alt: 'Carved wooden swing between ivory chairs beneath red and gold florals',
  },
  {
    id: 'pastel-balloon-backdrop',
    service: 'birthdays',
    title: 'Pastel Balloon Backdrop',
    category: galleryGroups[1],
    imageUrl: pastelBalloonBackdrop,
    alt: 'Pink and lavender balloons and floral arrangements surrounding gold plinths',
  },
  {
    id: 'peacock-chairs',
    service: 'styling',
    title: 'Woven Peacock Chairs',
    category: galleryGroups[3],
    imageUrl: peacockChairs,
    alt: 'Two woven peacock chairs in front of greenery and warm pendant lights',
  },
  {
    id: 'illuminated-floral-arch',
    service: 'styling',
    title: 'Illuminated Floral Arch',
    category: galleryGroups[3],
    imageUrl: illuminatedFloralArch,
    alt: 'Ivory arch outlined by warm lights and white flowers',
  },
  {
    id: 'blush-loveseat',
    service: 'styling',
    title: 'Blush Loveseat',
    category: galleryGroups[3],
    imageUrl: blushLoveseat,
    alt: 'Blush scalloped loveseat framed by pink draping and florals',
  },
  {
    id: 'wedding-1',
    service: 'weddings',
    title: 'Wedding Celebration',
    category: galleryGroups[0],
    imageUrl: weddingImage,
    alt: 'Wedding decor by Just Peachy Events',
  },
  {
    id: 'engagement-1',
    service: 'receptions',
    title: 'Engagement Celebration',
    category: galleryGroups[0],
    imageUrl: engagementImage,
    alt: 'Engagement decor by Just Peachy Events',
  },
  {
    id: 'birthday-1',
    service: 'birthdays',
    title: 'Birthday Celebration',
    category: galleryGroups[1],
    imageUrl: birthdayImage,
    alt: 'Birthday decor by Just Peachy Events',
  },
  {
    id: 'traditional-1',
    service: 'traditional',
    title: 'Traditional Celebration',
    category: galleryGroups[2],
    imageUrl: traditionalImage,
    alt: 'Traditional event decor by Just Peachy Events',
  },
  {
    id: 'baby-shower-1',
    service: 'baby-showers',
    title: 'Baby Shower',
    category: galleryGroups[1],
    imageUrl: babyShowerImage,
    alt: 'Baby shower decor by Just Peachy Events',
  },
  {
    id: 'special-event-1',
    service: 'special-events',
    title: 'Special Celebration',
    category: galleryGroups[1],
    imageUrl: specialEventImage,
    alt: 'Special event decor by Just Peachy Events',
  },
  {
    id: "white-pillars",
    service: 'weddings',
    title: "White Floral Ceremony Pillars",
    category: galleryGroups[0],
    imageUrl: design0,
    alt: "White floral pillars and low arrangements framing a wooden ceremony platform",
  },
  {
    id: "cream-lounge",
    service: 'receptions',
    title: "Cream Lounge Reception",
    category: galleryGroups[0],
    imageUrl: design1,
    alt: "Ivory loveseat beneath blush draping and white floral arrangements",
  },
  {
    id: "gold-canopy",
    service: 'traditional',
    title: "Gold Ceremony Canopy",
    category: galleryGroups[2],
    imageUrl: design2,
    alt: "Ornate gold canopy with hanging floral strands and red and white arrangements",
  },
  {
    id: "ruby-arch",
    service: 'traditional',
    title: "Ruby & Blush Floral Arch",
    category: galleryGroups[2],
    imageUrl: design3,
    alt: "Round red and blush floral arch with a low bench",
  },
  {
    id: "butterfly-backdrop",
    service: 'birthdays',
    title: "Lavender Butterfly Backdrop",
    category: galleryGroups[1],
    imageUrl: design4,
    alt: "Lavender butterfly backdrop and a purple and ivory floral arch",
  },
  {
    id: "shell-seat",
    service: 'baby-showers',
    title: "Pearl Shell Seating",
    category: galleryGroups[1],
    imageUrl: design5,
    alt: "Pearlescent scalloped shell chair beside pastel balloons",
  },
  {
    id: "blue-tablescape",
    service: 'styling',
    title: "Blue & White Table Florals",
    category: galleryGroups[3],
    imageUrl: design6,
    alt: "Low blue and white floral arrangement along a feature table",
  },
  {
    id: "woven-lanterns",
    service: 'styling',
    title: "Woven Lantern Installation",
    category: galleryGroups[3],
    imageUrl: design7,
    alt: "Lit woven pendant lanterns suspended among greenery",
  },
]
