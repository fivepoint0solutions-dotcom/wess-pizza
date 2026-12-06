export const PHONE = '780-661-2088'
export const TEL = 'tel:+17806612088'
export type Item = { slug: string; name: string; price: number; desc: string; tag?: string; note?: string }
export const MENU: Item[] = [
  { slug: 'garlic-bread', name: 'Garlic Cheese Bread', price: 24, tag: 'Starter', desc: 'Garlic butter, oregano, Parmesan and mozzarella. Served with marinara sauce.', note: 'Comes with marinara sauce, sweet Donair sauce, or garlic Donair sauce' },
  { slug: 'cheese', name: 'Cheese Pizza', price: 24, desc: 'Sauce, mozzarella cheese' },
  { slug: 'pepperoni', name: 'Pepperoni', price: 26, desc: 'Sauce, pepperoni, mozzarella cheese' },
  { slug: 'canadien', name: 'Canadien', price: 28, desc: 'Sauce, mushrooms, pepperoni, bacon, mozzarella cheese' },
  { slug: 'hawaiian', name: 'Hawaiian', price: 30, desc: 'Sauce, ham, mozzarella cheese, pineapple' },
  { slug: 'donair', name: 'Donair', price: 34, desc: 'Sweet sauce, donair meat, onion, fresh tomato' },
  { slug: 'bbq-chicken', name: 'BBQ Chicken', price: 36, desc: 'BBQ sauce, mozzarella cheese, chicken, onion' },
  { slug: 'bacon-chicken-ranch', name: 'Bacon Chicken Ranch', price: 36, desc: 'Ranch, mozzarella cheese, chicken, onion, bacon' },
  { slug: 'cheeseburger', name: 'Cheeseburger', price: 38, desc: 'Light sauce, mozzarella cheese, beef, bacon, onion, cheddar cheese' },
  { slug: 'vegetarian', name: 'Vegetarian', price: 40, tag: 'Veggie', desc: 'Sauce, mushrooms, mozzarella cheese, onions, green pepper, cooked or fresh tomato' },
  { slug: 'wes-special', name: "Wes's Special", price: 42, tag: 'House Special', desc: 'Sauce, pepperoni, mushrooms, mozzarella cheese, onions, green pepper, bacon' },
  { slug: 'all-meat', name: 'All Meat', price: 42, desc: 'Sauce, ham, pepperoni, bacon, beef, mozzarella cheese' },
  { slug: 'loaded', name: 'Loaded', price: 45, tag: 'Everything On It', desc: 'Sauce, mushrooms, ham, pepperoni, beef, bacon, onion, green pepper, pineapple, chicken, fresh tomato' },
]
// Gallery: Wes's Special leads, then grouped by backdrop so the grid reads as one set
export const GALLERY = ['wes-special','cheese','hawaiian','bbq-chicken','vegetarian','pepperoni','canadien','all-meat','donair','garlic-bread','cheeseburger','bacon-chicken-ranch','loaded']
export const bySlug = Object.fromEntries(MENU.map(m => [m.slug, m])) as Record<string, Item>
export const altText = (m: Item) => `${m.name} pizza on a round board — ${m.desc.toLowerCase()}`
// Cold Lake opening hours, Mountain time. 0 = Sunday.
export const HOURS: Record<number, [number, number]> = { 0: [14, 20], 1: [14, 21], 2: [14, 21], 3: [14, 21], 4: [14, 21], 5: [14, 21], 6: [14, 22] }
export const IMG = import.meta.env.BASE_URL + 'img/'
