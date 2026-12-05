import { useEffect } from 'react';
import { getBackend } from '@/lib/cloud';
import { initialSync, startAutoBackup } from '@/lib/cloud/sync';
import { useAuth } from '@/store/useAuth';
import { startPro } from '@/store/usePro';
import { identify } from '@/lib/purchases';
import { clearCache } from '@/lib/communityCache';

/** Acompanha o login e mantém o backup em dia. Sem servidor configurado, não faz nada. */
export function CloudSync() {
  useEffect(() => {
    startPro();
    const backend = getBackend();
    if (!backend) {
      useAuth.setState({ status: 'signedOut' });
      return;
    }
    let lastUid: string | null = null;
    const stopAuth = backend.onChange((user) => {
      if (!user) {
        lastUid = null;
        void identify(null);
        clearCache();
        useAuth.setState({ status: 'signedOut', user: null, role: null, sync: 'idle', ready: false, choice: null, lastBackupAt: null });
        return;
      }
      useAuth.setState({ status: 'signedIn', user });
      if (lastUid !== user.uid) {
        lastUid = user.uid;
        void identify(user.uid);
        useAuth.setState({ role: null });
        // O papel (administrador ou não) é decisão do servidor; falha ou demora deixa a pessoa como usuária comum.
        void backend.getRole?.().then((role) => lastUid === user.uid && useAuth.setState({ role })).catch(() => {});
        void initialSync(user.uid);
      }
    });
    const stopBackup = startAutoBackup();
    return () => {
      stopAuth();
      stopBackup();
    };
  }, []);

  return null;
}
