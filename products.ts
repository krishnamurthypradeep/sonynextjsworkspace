export type Product = {
  id: number; name: string; code: string; availableOn: string;
  price: number; rating: number; image: string;
};

export const products: Product[] = [
  { id: 1, name: "Leaf Rake", code: "GDN-0011", availableOn: "Mar 19, 2026", price: 19.95, rating: 3.5, image: "🪴" },
  { id: 2, name: "Garden Cart", code: "GDN-0023", availableOn: "Mar 18, 2026", price: 32.99, rating: 4, image: "🛒" },
  { id: 3, name: "Hammer", code: "TBX-0048", availableOn: "May 21, 2026", price: 8.99, rating: 5, image: "🔨" },
  { id: 4, name: "Saw", code: "TBX-0022", availableOn: "May 15, 2026", price: 11.55, rating: 4, image: "🪚" },
  { id: 5, name: "Video Game Controller", code: "GMG-0042", availableOn: "Oct 15, 2026", price: 35.95, rating: 4.5, image: "🎮" },
];

export function getProductByCode(code: string) {
  return products.find((product) => product.code === code);
}
