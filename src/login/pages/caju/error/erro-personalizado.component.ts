import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import { LOGIN_I18N } from '@keycloakify/angular/login/tokens/i18n';
import { CajuLayoutComponent } from '../../../shared/layout-component/caju-layout.component';
import type { KcContext } from '../../../KcContext';
import type { I18n } from '../../../i18n';

type ErroKcContext = Extract<KcContext, { pageId: 'error.ftl' }>;

@Component({
  selector: 'app-erro-personalizado',
  standalone: true,
  imports: [CajuLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './erro-personalizado.component.html',
  styleUrl: './erro-personalizado.component.scss',
})
export class ErroPersonalizadoComponent {
  readonly kcContext = inject<ErroKcContext>(KC_LOGIN_CONTEXT);
  protected readonly i18n = inject<I18n>(LOGIN_I18N);

  readonly tituloErro = computed(() => {
    const rawHeader = (this.kcContext as Record<string, unknown>)['messageHeader'];
    if (typeof rawHeader === 'string' && rawHeader.trim()) {
      return this.traduzirChave(rawHeader.trim()) || rawHeader.trim();
    }

    return this.traduzirChave('errorTitle');
  });

  readonly resumoErro = computed(
    () =>
      this.kcContext.message?.summary?.trim() ||
      this.traduzirChave('errorDefaultMessage'),
  );

  readonly podeExibirBotaoAplicacao = computed(
    () =>
      !this.kcContext.skipLink &&
      Boolean(this.kcContext.client?.baseUrl?.trim()),
  );

  readonly urlRetornoLimpa = computed(() => {
    const contextoComUrl = this.kcContext as ErroKcContext & {
      url?: { loginUrl?: string };
      client?: { baseUrl?: string; clientId?: string };
    };

    const origemHref =
      contextoComUrl.url?.loginUrl ||
      (typeof window !== 'undefined' ? window.location.href : '');

    try {
      const parsed = new URL(origemHref);
      const matchRealm = parsed.pathname.match(/\/realms\/([^/]+)/);

      if (matchRealm?.[1]) {
        const realm = matchRealm[1];
        const authUrl = new URL(
          `/realms/${realm}/protocol/openid-connect/auth`,
          parsed.origin,
        );

        const clientId =
          contextoComUrl.client?.clientId || parsed.searchParams.get('client_id');
        if (clientId) {
          authUrl.searchParams.set('client_id', clientId);
        }

        const redirectUri = contextoComUrl.client?.baseUrl;
        if (redirectUri) {
          authUrl.searchParams.set('redirect_uri', redirectUri);
        }

        authUrl.searchParams.set('response_type', 'code');
        return authUrl.toString();
      }
    } catch {
      // Fallback seguro caso a URL não seja parseável
    }

    return contextoComUrl.client?.baseUrl || contextoComUrl.url?.loginUrl || null;
  });

  readonly clientIdAmbiente = computed(() => {
    const client = this.kcContext.client as { clientId?: string } | undefined;
    return client?.clientId;
  });

  private traduzirChave(key: string): string {
    const msgStr = this.i18n.msgStr as (k: string, ...args: string[]) => string;
    return msgStr(key);
  }
}