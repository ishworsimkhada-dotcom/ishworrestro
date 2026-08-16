import {
  Utensils,
  Croissant,
  Beef,
  Fish,
  Drumstick,
  Milk,
  GlassWater,
} from 'lucide-react'

export const menuData = {
  mains: [
    {
      name: 'Dal Bhat Tarkari',
      price: 350,
      description: 'Traditional Nepali platter with rice, lentil soup, and seasonal vegetable curry.',
      icon: Utensils,
    },
    {
      name: 'Roti',
      price: 200,
      description: 'Freshly baked flatbread served warm.',
      icon: Croissant,
    },
    {
      name: 'Veg Momo',
      price: 150,
      description: 'Steamed vegetable dumplings served with spicy tomato chutney.',
      icon: Fish,
    },
    {
      name: 'Chicken Momo',
      price: 200,
      description: 'Juicy minced chicken dumplings served with signature dip.',
      icon: Drumstick,
    },
    {
      name: 'Biryani',
      price: 550,
      description: 'Aromatic basmati rice cooked with rich spices and herbs.',
      icon: Beef,
    },
  ],
  beverages: [
    {
      name: 'Lassi',
      price: 120,
      description: 'Refreshing traditional yogurt-based sweet drink.',
      icon: Milk,
    },
    {
      name: 'Cold Drinks',
      price: 50,
      description: 'Assorted soft drinks.',
      icon: GlassWater,
    },
  ],
}
