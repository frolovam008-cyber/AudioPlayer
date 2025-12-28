type Listener = () => void;

class FavoritesStore {
  private favorites = new Set<number>();
  private listeners: Listener[] = [];

  add(id: number) {
    this.favorites.add(id);
    this.notify();
  }

  remove(id: number) {
    this.favorites.delete(id);
    this.notify();
  }

  has(id: number) {
    return this.favorites.has(id);
  }

  subscribe(listener: Listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }
}

export const favoritesStore = new FavoritesStore();
