import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
    __navLock?: boolean;
    __ir?: (href: string) => void;
  }
}

export { };
