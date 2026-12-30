import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import { CenaAsciiLoginComponent } from '../cena-ascii-login.component';
import { identificarAmbiente } from '../caju-ambiente';
import { LogosOrgaos } from './logos-orgaos';

declare global {
  interface Window {
    VLibras?: {
      Widget: new (url: string) => unknown;
    };
  }
}

type PosicaoCaju = 'haste' | 'lente';

interface IdiomaDisponivel {
  languageTag: string;
  label?: string;
  url?: string;
}

let vlibrasScriptPromise: Promise<void> | undefined;

function carregarScriptVlibras(): Promise<void> {
  if (window.VLibras) {
    return Promise.resolve();
  }

  if (vlibrasScriptPromise) {
    return vlibrasScriptPromise;
  }

  vlibrasScriptPromise = new Promise<void>((resolve, reject) => {
    let script = document.getElementById(
      'vlibras-plugin-script',
    ) as HTMLScriptElement | null;

    const aoCarregar = (): void => {
      if (window.VLibras) {
        resolve();
      } else {
        vlibrasScriptPromise = undefined;
        reject(new Error('O script do VLibras carregou, mas não inicializou.'));
      }
    };

    const aoFalhar = (): void => {
      vlibrasScriptPromise = undefined;
      reject(new Error('Não foi possível carregar o VLibras.'));
    };

    if (!script) {
      script = document.createElement('script');
      script.id = 'vlibras-plugin-script';
      script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
      script.async = true;
      document.head.appendChild(script);
    }

    script.addEventListener('load', aoCarregar, { once: true });
    script.addEventListener('error', aoFalhar, { once: true });
  });

  return vlibrasScriptPromise;
}

@Component({
  selector: 'app-layout-autenticacao',
  imports: [CenaAsciiLoginComponent, LogosOrgaos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './caju-layout.component.html',
  styleUrl: './caju-layout.component.scss',
})
export class CajuLayoutComponent {
  /** Define se CAJU aparece gravado na haste ou destacado na lente. */
  readonly caju = input<PosicaoCaju>('lente');
  private readonly kcContext = inject(KC_LOGIN_CONTEXT, { optional: true });

  readonly clientIdAmbiente = input<string | null>();

  protected readonly altoContraste = signal(false);
  protected readonly escalaFonte = signal(1);
  protected readonly vlibrasCarregando = signal(false);

  private vlibrasWidgetInicializado = false;

  /** Monta a URL de um arquivo de public/ respeitando a base configurada pelo Vite. */
  protected urlPublica(caminho: string): string {
    const base = import.meta.env.BASE_URL;
    return `${base}${caminho.replace(/^\/+/, '')}`;
  }

  protected ativarVlibras(): void {
    if (this.vlibrasCarregando()) {
      return;
    }

    if (this.vlibrasWidgetInicializado) {
      this.acionarBotaoVlibras();
      return;
    }

    this.vlibrasCarregando.set(true);

    carregarScriptVlibras()
      .then(() => {
        if (!window.VLibras) {
          throw new Error('O script do VLibras não inicializou.');
        }

        new window.VLibras.Widget('https://vlibras.gov.br/app');
        this.vlibrasWidgetInicializado = true;
        this.acionarBotaoVlibras();
      })
      .catch((erro: unknown) => {
        console.error('Falha ao iniciar o VLibras:', erro);
      })
      .finally(() => {
        this.vlibrasCarregando.set(false);
      });
  }

  private acionarBotaoVlibras(tentativas = 30): void {
    const botao = document.querySelector<HTMLElement>('[vw-access-button]');

    if (botao) {
      botao.click();
      return;
    }

    if (tentativas > 0) {
      window.setTimeout(
        () => this.acionarBotaoVlibras(tentativas - 1),
        100,
      );
    }
  }

  protected alternarAltoContraste(): void {
    this.altoContraste.update((valor) => !valor);
  }

  protected aumentarFonte(): void {
    this.escalaFonte.update((valor) => Math.min(1.375, valor + 0.125));
  }

  protected diminuirFonte(): void {
    this.escalaFonte.update((valor) => Math.max(0.875, valor - 0.125));
  }

  protected readonly ambiente = computed(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    return identificarAmbiente(
      window.location.href,
      this.clientIdAmbiente(),
    );
  });

  protected readonly idiomasDisponiveis = computed<IdiomaDisponivel[]>(() => {
    const ctx = this.kcContext as
      | {
          realm?: { internationalizationEnabled?: boolean };
          locale?: {
            currentLanguageTag?: string;
            supported?: IdiomaDisponivel[];
          };
        }
      | null;

    if (!ctx || ctx.realm?.internationalizationEnabled === false) {
      return [];
    }

    const suportados = ctx.locale?.supported ?? [];
    return suportados.length > 1 ? suportados : [];
  });

  private normalizarTag(tag?: string): string {
    return (tag ?? '').trim().toLowerCase().replace('_', '-');
  }

  private extrairLocaleDaUrl(url?: string): string {
    if (!url || typeof window === 'undefined') {
      return '';
    }

    try {
      const parsed = new URL(url, window.location.origin);
      return this.normalizarTag(parsed.searchParams.get('kc_locale') ?? '');
    } catch {
      const match = url.match(/[?&]kc_locale=([^&]+)/i);
      return match ? this.normalizarTag(decodeURIComponent(match[1])) : '';
    }
  }

  protected readonly idiomaAtual = computed(() => {
    const idiomas = this.idiomasDisponiveis();
    if (!idiomas.length) {
      return '';
    }

    const ctxLocale = (
      this.kcContext as { locale?: { currentLanguageTag?: string } } | null
    )?.locale?.currentLanguageTag;

    const hrefAtual = typeof window === 'undefined' ? '' : window.location.href;
    const tagAtual =
      this.normalizarTag(ctxLocale) || this.extrairLocaleDaUrl(hrefAtual);

    const porTag = idiomas.find(
      (item) => this.normalizarTag(item.languageTag) === tagAtual,
    );
    if (porTag?.url) {
      return porTag.url;
    }

    const porUrl = idiomas.find(
      (item) => this.extrairLocaleDaUrl(item.url) === tagAtual,
    );
    return porUrl?.url ?? idiomas[0]?.url ?? '';
  });

  protected trocarIdioma(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    const url = select?.value;
    if (!url) {
      return;
    }

    window.location.assign(url);
  }
}