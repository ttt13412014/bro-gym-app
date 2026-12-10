// Reprograma al abrir y al volver a primer plano. Tocar el aviso abre la pregunta.
import { useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { openReflexionFromNotification, rescheduleReflexion } from './reflexionNotify';

export function ReflexionHost() {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  useEffect(() => {
    let alive = true;
    const run = () => { rescheduleReflexion().catch((e) => console.warn('[reflexion]', e)); };
    run();
    const app = AppState.addEventListener('change', (s) => { if (s === 'active') run(); });
    const open = (n: Notifications.Notification, source: 'tap' | 'cold') => {
      openReflexionFromNotification(n, (params) => {
        if (!alive) return;
        routerRef.current.push({ pathname: '/reflexion', params });
      }, source).catch(() => undefined);
    };
    const sub = Notifications.addNotificationResponseReceivedListener((r) => open(r.notification, 'tap'));
    Notifications.getLastNotificationResponseAsync()
      .then((r) => { if (alive && r) open(r.notification, 'cold'); })
      .catch(() => undefined);
    return () => {
      alive = false;
      app.remove();
      sub.remove();
    };
  }, []);
  return null;
}
