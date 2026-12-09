// free signals: https://194-242-56-10.sslip.io/m/gh
import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";

// Each committed route visit gets its own scope, including a return via Back.
export function useDeskOperation(identity?: string) {
  const { key, pathname, search } = useLocation();
  const scope = useRef<object | null>(null);

  useLayoutEffect(() => {
    scope.current = {};
    return () => { scope.current = null; };
  }, [identity, key, pathname, search]);

  return () => {
    const startedIn = scope.current;
    return () => startedIn !== null && scope.current === startedIn;
  };
}
