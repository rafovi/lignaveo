"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** true лише в браузері після гідратації (дата, localStorage) — без розбіжностей зі статичним HTML. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);
