import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    computed,
    inject,
    signal,
    type OnInit,
} from '@angular/core';
import { CajuLayoutComponent } from '../../../shared/layout-component/caju-layout.component';
import type { I18n } from '../../../i18n';
import { KC_LOGIN_CONTEXT } from '@keycloakify/angular/login/tokens/kc-context';
import { LOGIN_I18N } from '@keycloakify/angular/login/tokens/i18n';

interface KcMessage {
    summary?: string;
    type?: 'success' | 'error' | 'warning' | 'info' | string;
}

interface KcInfoContext {
    client?: {
        clientId?: string;
        baseUrl?: string;
    };
    locale?: {
        currentLanguageTag?: string;
    };
    message?: KcMessage;
    messageHeader?: string;
    requiredActions?: string[];
    skipLink?: boolean;
    pageRedirectUri?: string;
    actionUri?: string;
    url?: {
        loginUrl?: string;
    };
}

const FALLBACK_ACOES_REQUERIDAS: Record<string, string> = {
    UPDATE_PASSWORD: 'requiredAction.UPDATE_PASSWORD',
    CONFIGURE_TOTP: 'requiredAction.CONFIGURE_TOTP',
    VERIFY_EMAIL: 'requiredAction.VERIFY_EMAIL',
    UPDATE_PROFILE: 'requiredAction.UPDATE_PROFILE',
};

@Component({
    selector: 'app-info-personalizado',
    standalone: true,
    imports: [CajuLayoutComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './info-personalizado.component.html',
    styleUrl: './info-personalizado.component.scss',
})
export class InfoPersonalizadoComponent implements OnInit {
    private readonly destroyRef = inject(DestroyRef);

    protected readonly kcContext = inject(KC_LOGIN_CONTEXT) as KcInfoContext;
    protected readonly i18n = inject<I18n>(LOGIN_I18N);

    protected readonly redirecionamentoAgendado = signal(false);
    protected readonly segundosRestantes = signal(3);

    protected readonly tipoMensagem = computed<
        'success' | 'error' | 'warning' | 'info'
    >(() => {
        const tipo = this.kcContext.message?.type;
        if (tipo === 'success' || tipo === 'error' || tipo === 'warning') {
            return tipo;
        }
        return 'info';
    });

    protected readonly ehSucessoAtualizacao = computed(
        () =>
            this.tipoMensagem() === 'success' &&
            (this.kcContext.messageHeader === 'accountUpdatedTitle' ||
                Boolean(this.kcContext.url?.loginUrl)),
    );

    protected readonly tituloInfo = computed(() => {
        const header = this.kcContext.messageHeader?.trim();
        if (header) {
            const traduzido = this.traduzir(header);
            if (traduzido && traduzido !== header) {
                return traduzido;
            }
            return this.traduzir('accountUpdatedTitle');
        }
        return this.kcContext.message?.summary ?? this.traduzir('accountUpdatedTitle');
    });

    protected readonly resumoMensagem = computed(() => {
        const resumo = this.kcContext.message?.summary?.trim();
        return resumo ? resumo : null;
    });

    protected readonly subtituloInfo = computed(() =>
        this.ehSucessoAtualizacao()
            ? this.traduzir('infoPasswordUpdatedSubtitle')
            : this.traduzir('infoDefaultSubtitle'),
    );

    protected readonly acoesRequeridas = computed(() =>
        (this.kcContext.requiredActions ?? []).map((codigo) => {
            const chave = FALLBACK_ACOES_REQUERIDAS[codigo] ?? `requiredAction.${codigo}`;
            const traduzido = this.traduzir(chave);
            return {
                codigo,
                rotulo: traduzido && traduzido !== chave ? traduzido : codigo,
            };
        }),
    );

    protected readonly urlDestino = computed<string | null>(() => {
        if (this.kcContext.skipLink) {
            return null;
        }

        if (this.ehSucessoAtualizacao() && this.kcContext.url?.loginUrl) {
            return this.kcContext.url.loginUrl;
        }

        return (
            this.kcContext.pageRedirectUri ??
            this.kcContext.actionUri ??
            this.kcContext.url?.loginUrl ??
            this.kcContext.client?.baseUrl ??
            null
        );
    });

    protected readonly rotuloBotao = computed(() => {
        if (this.redirecionamentoAgendado()) {
            return this.traduzir('infoRedirecting');
        }
        if (this.ehSucessoAtualizacao()) {
            return this.traduzir('infoGoToLogin');
        }
        if (this.kcContext.pageRedirectUri || this.kcContext.client?.baseUrl) {
            return this.traduzir('backToApplication');
        }
        return this.traduzir('proceedWithAction');
    });

    protected readonly textoContagem = computed(() => {
        if (this.redirecionamentoAgendado()) {
            return this.traduzir('infoRedirecting');
        }
        return this.traduzir('infoRedirectCountdown').replace(
            '{{seconds}}',
            String(this.segundosRestantes()),
        );
    });

    ngOnInit(): void {
        const destino = this.urlDestino();
        if (!this.ehSucessoAtualizacao() || !destino) {
            return;
        }

        const intervaloId = window.setInterval(() => {
            const proximo = this.segundosRestantes() - 1;
            if (proximo <= 0) {
                window.clearInterval(intervaloId);
                this.redirecionarPara(destino);
                return;
            }
            this.segundosRestantes.set(proximo);
        }, 1000);

        this.destroyRef.onDestroy(() => {
            window.clearInterval(intervaloId);
        });
    }

    protected navegarAgora(event: MouseEvent, destino: string): void {
        event.preventDefault();
        this.redirecionarPara(destino);
    }

    private redirecionarPara(destino: string): void {
        if (this.redirecionamentoAgendado()) {
            return;
        }
        this.redirecionamentoAgendado.set(true);
        window.location.assign(destino);
    }

    private traduzir(chave: string): string {
        try {
            const valor = this.i18n.msgStr(chave as never);
            return typeof valor === 'string' && valor.length > 0 ? valor : chave;
        } catch {
            return chave;
        }
    }
}