// type Listener = (state: Set<number>) => void;

// export class FavoritesStore {
//   private favorites = new Set<number>();
//   private listeners = new Set<Listener>();

//   add(id: number) {
//     this.favorites.add(id);
//     this.emit();
//   }

//   remove(id: number) {
//     this.favorites.delete(id);
//     this.emit();
//   }

//   toggle(id: number) {
//   if (this.favorites.has(id)) {
//     this.favorites.delete(id);
//   } else {
//     this.favorites.add(id);
//   }
//   this.emit();
// }

//   has(id: number) {
//     return this.favorites.has(id);
//   }

//   subscribe(cb: Listener) {
//     this.listeners.add(cb);
//     cb(this.favorites);

//     return () => this.listeners.delete(cb);
//   }

//   private emit() {
//     this.listeners.forEach(l => l(this.favorites));
//   }
// }

// export const favoritesStore = new FavoritesStore();
