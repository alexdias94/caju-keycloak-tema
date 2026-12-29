import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import { LOGIN_I18N } from '@keycloakify/angular/login/tokens/i18n';
import { CajuLayoutComponent } from '../../../shared/layout-component/caju-layout.component';
import type { KcContext } from '../../../KcContext';
import type { I18n } from '../../../i18n';

type InfoKcContext = Extract<KcContext, { pageId: 'info.ftl' }>;
type TipoMensagemInfo = 'success' | 'warning' | 'error' | 'info';

export interface AcaoRequeridaItem {
  codigo: string;
  rotulo: string;
}

@Component({
  selector: 'app-info-personalizado',
  standalone: true,
  imports: [CajuLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './info-personalizado.component.html',
  styleUrl: './info-personalizado.component.scss',
})
export class InfoPersonalizadoComponent {
  readonly kcContext = inject<InfoKcContext>(KC_LOGIN_CONTEXT);
  protected readonly i18n = inject<I18n>(LOGIN_I18N);
  private readonly destroyRef = inject(DestroyRef);

  readonly redirecionamentoAgendado = signal(false);
  readonly segundosRestantes = signal(0);

  readonly clientIdAmbiente = computed(() => {
    const client = this.kcContext.client as { clientId?: string } | undefined;
    return client?.clientId;
  });

  readonly tipoMensagem = computed<TipoMensagemInfo>(() => {
    const tipo = this.kcContext.message?.type;
    if (
      tipo === 'success' ||
      tipo === 'warning' ||
      tipo === 'error' ||
      tipo === 'info'
    ) {
      return tipo;
    }
    return 'info';
  });

  readonly resumoMensagem = computed(
    () => this.kcContext.message?.summary?.trim() || '',
  );

  readonly ehErroOuExpiracao = computed(() => {
    const tipo = this.tipoMensagem();
    if (tipo === 'error' || tipo === 'warning') {
      return true;
    }

    const texto =
      `${this.kcContext.messageHeader ?? ''} ${this.resumoMensagem()}`.toLowerCase();

    return (
      texto.includes('expir') ||
      texto.includes('expired') ||
      texto.includes('cookie') ||
      texto.includes('restart')
    );
  });

  readonly fluxoSenhaOuRequiredAction = computed(() => {
    const href = typeof window !== 'undefined' ? window.location.href : '';
    const loginAction = this.kcContext.url?.loginAction ?? '';
    const combined = `${href} ${loginAction}`.toLowerCase();

    const porUrl =
      combined.includes('required-action') ||
      combined.includes('execution=update_password') ||
      combined.includes('action-token');

    const summary = this.resumoMensagem().toLowerCase();
    const header = (this.kcContext.messageHeader ?? '').toLowerCase();

    const porMensagem =
      summary.includes('senha atualizada') ||
      summary.includes('password has been updated') ||
      summary.includes('contraseña se ha actualizado') ||
      header.includes('accountupdated');

    return (
      porUrl ||
      porMensagem ||
      Boolean(this.kcContext.requiredActions?.length)
    );
  });

  readonly ehSucessoAtualizacao = computed(
    () =>
      !this.ehErroOuExpiracao() &&
      this.tipoMensagem() === 'success' &&
      !this.fluxoSenhaOuRequiredAction(),
  );

  readonly acoesRequeridas = computed<AcaoRequeridaItem[]>(() => {
    const acoes = this.kcContext.requiredActions ?? [];
    return acoes.map((codigo) => {
      const chave = `requiredAction.${codigo}`;
      const traduzido = this.traduzirChave(chave);
      return {
        codigo,
        rotulo: traduzido && traduzido !== chave ? traduzido : codigo,
      };
    });
  });

  readonly tituloInfo = computed(() => {
    if (this.ehSucessoAtualizacao()) {
      return this.traduzirChave('accountUpdatedTitle');
    }

    const header = this.kcContext.messageHeader?.trim();
    if (header) {
      return this.traduzirChave(header);
    }

    return this.resumoMensagem() || this.traduzirChave('infoDefaultSubtitle');
  });

  readonly urlDestino = computed<string | null>(() => {
    if (this.kcContext.skipLink) {
      return null;
    }

    if (this.kcContext.pageRedirectUri?.trim()) {
      return this.sanitizarUrl(this.kcContext.pageRedirectUri.trim());
    }

    if (this.kcContext.actionUri?.trim()) {
      return this.sanitizarUrl(this.kcContext.actionUri.trim());
    }

    if (this.ehErroOuExpiracao() || this.fluxoSenhaOuRequiredAction()) {
      const loginLimpa = this.urlLoginLimpa();
      if (loginLimpa) {
        return this.sanitizarUrl(loginLimpa);
      }
    }

    const clientBaseUrl = (
      this.kcContext.client as { baseUrl?: string } | undefined
    )?.baseUrl?.trim();
    if (clientBaseUrl) {
      return this.sanitizarUrl(clientBaseUrl);
    }

    return null;
  });

  readonly rotuloBotao = computed(() => {
    if (this.kcContext.pageRedirectUri?.trim()) {
      return this.traduzirChave('backToApplication');
    }

    if (this.kcContext.actionUri?.trim()) {
      return this.traduzirChaveSafe('proceedWithAction', 'doContinue');
    }

    if (this.ehErroOuExpiracao() || this.fluxoSenhaOuRequiredAction()) {
      return this.traduzirChave('infoGoToLogin');
    }

    return this.traduzirChave('backToApplication');
  });

  readonly textoContagem = computed(() =>
    this.traduzirChave('infoRedirectCountdown').replace(
      '{{seconds}}',
      String(this.segundosRestantes()),
    ),
  );

  private readonly urlLoginLimpa = computed<string | null>(() => {
    const origemHref =
      this.kcContext.url?.loginUrl ||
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

        const client = this.kcContext.client as
          | { clientId?: string; baseUrl?: string }
          | undefined;
        const clientId =
          client?.clientId || parsed.searchParams.get('client_id');
        if (clientId) {
          authUrl.searchParams.set('client_id', clientId);
        }

        const redirectUri =
          this.kcContext.pageRedirectUri ||
          client?.baseUrl ||
          parsed.searchParams.get('redirect_uri');
        if (redirectUri) {
          authUrl.searchParams.set('redirect_uri', redirectUri);
        }

        authUrl.searchParams.set('response_type', 'code');
        return authUrl.toString();
      }
    } catch {
      // Fallback seguro caso a URL não seja analisável
    }

    const client = this.kcContext.client as
      | { baseUrl?: string }
      | undefined;
    return client?.baseUrl || this.kcContext.url?.loginUrl || null;
  });

  constructor() {
    effect((onCleanup) => {
      const destino = this.urlDestino();
      const podeRedirecionar = this.ehSucessoAtualizacao() && Boolean(destino);

      this.redirecionamentoAgendado.set(false);
      this.segundosRestantes.set(0);

      if (!podeRedirecionar || !destino) {
        return;
      }

      let restante = 3;
      this.redirecionamentoAgendado.set(true);
      this.segundosRestantes.set(restante);

      const intervalId = setInterval(() => {
        restante -= 1;
        if (restante <= 0) {
          clearInterval(intervalId);
          this.segundosRestantes.set(0);
          window.location.assign(destino);
          return;
        }
        this.segundosRestantes.set(restante);
      }, 1000);

      onCleanup(() => {
        clearInterval(intervalId);
        this.redirecionamentoAgendado.set(false);
      });
    });

    this.destroyRef.onDestroy(() => {
      this.redirecionamentoAgendado.set(false);
    });
  }

  navegarAgora(event: MouseEvent, destino: string): void {
    const urlSegura = this.sanitizarUrl(destino);
    if (!urlSegura) {
      event.preventDefault();
      return;
    }

    if (this.redirecionamentoAgendado()) {
      event.preventDefault();
      window.location.assign(urlSegura);
    }
  }

  private sanitizarUrl(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) {
      return null;
    }

    if (trimmed.startsWith('/')) {
      return trimmed;
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      return null;
    }

    return null;
  }

  private traduzirChaveSafe(primaryKey: string, fallbackKey: string): string {
    const resolvido = this.traduzirChave(primaryKey);
    return resolvido && resolvido !== primaryKey
      ? resolvido
      : this.traduzirChave(fallbackKey);
  }

  private traduzirChave(key: string): string {
    const normalizedKey = key.trim();
    if (!normalizedKey) {
      return '';
    }

    const messages = (
      this.kcContext as {
        'x-keycloakify'?: { messages?: Record<string, string> };
      }
    )['x-keycloakify']?.messages;

    if (messages && normalizedKey in messages) {
      return messages[normalizedKey];
    }

    if (!/^[a-zA-Z0-9_.-]+$/.test(normalizedKey)) {
      return normalizedKey;
    }

    try {
      const msgStr = this.i18n.msgStr as (k: string, ...args: string[]) => string;
      return msgStr(normalizedKey);
    } catch {
      return normalizedKey;
    }
  }
}