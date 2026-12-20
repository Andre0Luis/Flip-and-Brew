// Roda no EAS depois do `npm install` (gancho `eas-build-post-install` do package.json), antes de o app ser empacotado.
// O build das lojas (perfil `store`) precisa das três variáveis do backend próprio: sem elas o app sai sem login e com a
// Comunidade em "Em breve", e nada avisa. Aqui o build falha logo, com a explicação (ADR-0034).
import { apiConfig, isApiConfigured } from '../src/lib/cloud/config';

const profile = process.env.EAS_BUILD_PROFILE ?? '';
const needsBackend = new Set(['store']);

if (needsBackend.has(profile) && !isApiConfigured()) {
  const missing = [
    !apiConfig.apiUrl && 'EXPO_PUBLIC_API_URL',
    !apiConfig.supabaseUrl && 'EXPO_PUBLIC_SUPABASE_URL',
    !isApiConfigured({ ...apiConfig, apiUrl: 'x', supabaseUrl: 'x' }) && 'EXPO_PUBLIC_SUPABASE_ANON_KEY (vazia ou sem cara de chave do Supabase)',
  ].filter(Boolean);
  console.error(`O perfil "${profile}" precisa do backend próprio, mas faltam no ambiente do EAS: ${missing.join(', ')}.`);
  console.error('Cadastre as variáveis no ambiente que o perfil usa (eas.json) com `eas env:create` ou no painel do EAS.');
  process.exit(1);
}
console.log(`Variáveis do build conferidas (perfil "${profile || 'local'}", backend próprio ${isApiConfigured() ? 'ligado' : 'desligado'}).`);
