import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * True after hydration, false during SSR and the first client render.
 *
 * Implemented with useSyncExternalStore instead of the classic
 * useState+useEffect pair: identical behaviour, but no synchronous
 * setState inside an effect (which triggers a cascading second render
 * and is flagged by react-hooks/set-state-in-effect).
 *
 * Use for UI that depends on client-only state the server can't know,
 * e.g. the persisted theme.
 */
export function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true, // client snapshot
    () => false // server snapshot
  );
}
