import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import type { I18n } from '@keycloakify/angular/login/i18n';
import { LOGIN_I18N } from '@keycloakify/angular/login/tokens/i18n';
import type { KcContext } from 'keycloakify/login/KcContext';
import { CajuLayoutComponent } from '../../../shared/layout-component/caju-layout.component';

@Component({
  selector: 'app-login-personalizado',
  imports: [CajuLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login-personalizado.component.html',
  styleUrl: './login-personalizado.component.scss',
})
export class LoginPersonalizadoComponent {
  readonly kcContext = inject<Extract<KcContext, { pageId: 'login.ftl' }>>(
    KC_LOGIN_CONTEXT,
  );
  protected readonly i18n = inject<I18n>(LOGIN_I18N);

  protected readonly mostrarSenha = signal(false);
  protected readonly loginEnviado = signal(false);

  private readonly origemFrontend = computed(() => {
    if (typeof window === 'undefined') {
      return '';
    }

    try {
      const fontes = [
        (this.kcContext.url as { loginUrl?: string } | undefined)?.loginUrl,
        window.location.href,
      ].filter((valor): valor is string => Boolean(valor));

      for (const fonte of fontes) {
        const url = new URL(fonte);
        const redirectUri = url.searchParams.get('redirect_uri');

        if (redirectUri) {
          return new URL(redirectUri).origin;
        }
      }
    } catch {
      // Segue para os fallbacks se a URL não puder ser parseada
    }

    const clientUrl =
      (
        this.kcContext.client as
          | { baseUrl?: string; rootUrl?: string }
          | undefined
      )?.baseUrl ||
      (
        this.kcContext.client as
          | { baseUrl?: string; rootUrl?: string }
          | undefined
      )?.rootUrl;

    if (clientUrl) {
      try {
        return new URL(clientUrl).origin;
      } catch {
        return clientUrl.replace(/\/+$/, '');
      }
    }

    return '';
  });

  /** Retorna para a raiz do sistema CAJU. */
  protected readonly urlVoltarInicio = computed(() => {
    const origem = this.origemFrontend();
    return origem ? `${origem}/` : null;
  });

  /** Envia um parâmetro para o frontend identificar e redirecionar para /solicitar-cadastro. */
  protected readonly urlPecaSeuCadastro = computed(() => {
    const origem = this.origemFrontend();
    return origem ? `${origem}/?acao=solicitar-cadastro` : null;
  });

  readonly lembrarMePadrao = computed(() => {
    const valor = this.kcContext.login?.rememberMe;
    if (typeof valor === 'boolean') {
      return valor;
    }
    if (valor === 'on' || valor === 'true') {
      return true;
    }
    if (valor === 'off' || valor === 'false') {
      return false;
    }
    return true;
  });

  constructor() {
    effect(() => {
      const temErro = this.temErroDeCampo();
      const mensagem = this.kcContext.message;

      if (temErro || mensagem) {
        this.loginEnviado.set(false);
      }
    });
  }

  protected temErroDeCampo(): boolean {
    return !!this.kcContext.messagesPerField?.existsError('username', 'password');
  }
}