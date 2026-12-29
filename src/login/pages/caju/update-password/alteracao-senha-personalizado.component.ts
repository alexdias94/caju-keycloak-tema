import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import { LOGIN_I18N } from '@keycloakify/angular/login/tokens/i18n';
import type { KcContext } from '../../../KcContext';
import type { I18n } from '../../../i18n';
import { CajuLayoutComponent } from '../../../shared/layout-component/caju-layout.component';

@Component({
  selector: 'app-alteracao-senha',
  imports: [CajuLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './alteracao-senha-personalizado.component.html',
  styleUrl: './alteracao-senha-personalizado.component.scss',
})
export class AlteracaoSenhaComponent {
  readonly kcContext = inject<
    Extract<KcContext, { pageId: 'login-update-password.ftl' }>
  >(KC_LOGIN_CONTEXT);

  protected readonly i18n = inject(LOGIN_I18N) as unknown as I18n;

  protected readonly senhaNova = signal('');
  protected readonly mostrarSenha = signal(false);
  protected readonly mostrarConfirmacao = signal(false);
  protected readonly envioIniciado = signal(false);
  protected readonly erroRequisitos = signal(false);
  protected readonly altoContraste = signal(false);
  protected readonly escalaFonte = signal(1);

  protected readonly temErroSenha = computed(() =>
    this.kcContext.messagesPerField?.existsError?.('password') ?? false,
  );

  protected readonly temErroConfirmacao = computed(() =>
    this.kcContext.messagesPerField?.existsError?.('password-confirm') ?? false,
  );

  readonly mostrarMensagemGlobal = computed(() => {
    const resumo = this.kcContext.message?.summary?.trim();
    if (!resumo) {
      return false;
    }

    const texto = this.normalizarTexto(resumo);
    const chaveIgnorada = this.normalizarTexto('updatePasswordMessage');
    const traducaoIgnorada = this.normalizarTexto(
      this.i18n.msgStr('updatePasswordMessage') ?? '',
    );

    const ehObrigatoriedade =
      texto === chaveIgnorada ||
      (Boolean(traducaoIgnorada) && texto === traducaoIgnorada);

    return !ehObrigatoriedade;
  });

  private normalizarTexto(valor: string): string {
    return valor
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  protected readonly senhaTemOitoCaracteres = computed(
    () => [...this.senhaNova()].length >= 8,
  );

  protected readonly senhaTemNumero = computed(() =>
    /\p{N}/u.test(this.senhaNova()),
  );

  protected readonly senhaTemMaiuscula = computed(() =>
    /\p{Lu}/u.test(this.senhaNova()),
  );

  protected readonly senhaTemMinuscula = computed(() =>
    /\p{Ll}/u.test(this.senhaNova()),
  );

  protected readonly senhaTemEspecial = computed(() =>
    /[\p{P}\p{S}]/u.test(this.senhaNova()),
  );

  protected aumentarFonte(): void {
    this.escalaFonte.update((valor) => Math.min(1.3, valor + 0.1));
  }

  protected diminuirFonte(): void {
    this.escalaFonte.update((valor) => Math.max(0.8, valor - 0.1));
  }

  protected atualizarSenha(evento: Event): void {
    this.senhaNova.set((evento.target as HTMLInputElement).value);

    if (this.requisitosSenhaAtendidos()) {
      this.erroRequisitos.set(false);
    }
  }

  protected aoEnviar(evento: SubmitEvent): void {
    if (!this.requisitosSenhaAtendidos()) {
      evento.preventDefault();
      this.erroRequisitos.set(true);
      return;
    }

    this.erroRequisitos.set(false);
    this.envioIniciado.set(true);
  }

  private requisitosSenhaAtendidos(): boolean {
    return (
      this.senhaTemOitoCaracteres() &&
      this.senhaTemNumero() &&
      this.senhaTemMaiuscula() &&
      this.senhaTemMinuscula() &&
      this.senhaTemEspecial()
    );
  }
}