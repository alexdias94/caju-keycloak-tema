import type { Meta, StoryObj } from '@storybook/angular';
import { decorators, KcPageStory } from '../../KcPageStory';

const meta: Meta<KcPageStory> = {
  title: 'login/info.ftl',
  component: KcPageStory,
  decorators: decorators,
  globals: {
    pageId: 'info.ftl',
  },
};

export default meta;
type Story = StoryObj<KcPageStory>;

export const Default: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'info',
        summary: 'Server info message',
      },
    },
  },
};

export const PortuguesBr: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'pt-BR' },
      messageHeader: 'infoDefaultSubtitle',
      message: {
        type: 'info',
        summary: 'Confira as informações da sua conta antes de continuar.',
      },
    },
  },
};

export const WithLinkBack: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'info',
        summary: 'Server message',
      },
      actionUri: undefined,
    },
  },
};

export const WithRequiredActions: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'warning',
        summary: 'Required actions:',
      },
      requiredActions: [
        'CONFIGURE_TOTP',
        'UPDATE_PROFILE',
        'VERIFY_EMAIL',
        'CUSTOM_ACTION',
      ],
      'x-keycloakify': {
        messages: {
          'requiredAction.CUSTOM_ACTION': 'Custom action',
        },
      },
    },
  },
};

export const WithPageRedirect: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'info',
        summary: 'You will be redirected shortly.',
      },
      pageRedirectUri: 'https://example.com',
    },
  },
};

export const WithoutClientBaseUrl: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'info',
        summary: 'No client base URL defined.',
      },
      client: { baseUrl: undefined },
    },
  },
};

export const WithMessageHeader: Story = {
  globals: {
    kcContext: {
      messageHeader: 'Important Notice',
      message: {
        type: 'info',
        summary: 'This is an important message.',
      },
    },
  },
};

export const WithAdvancedMessage: Story = {
  globals: {
    kcContext: {
      message: {
        type: 'info',
        summary:
          'Please take note of this <strong>important</strong> information.',
      },
    },
  },
};

export const PasswordUpdatedSuccess: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'pt-BR' },
      messageHeader: 'accountUpdatedTitle',
      message: {
        type: 'success',
        summary:
          'Sua senha foi atualizada com sucesso. Faça login novamente para acessar a CAJU.',
      },
      actionUri: undefined,
      pageRedirectUri: undefined,
      skipLink: false,
      client: {
        clientId: 'caju-portal',
        baseUrl: 'https://caju.stj.jus.br',
      },
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};

export const PasswordUpdatedSuccessEn: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'en' },
      messageHeader: 'accountUpdatedTitle',
      message: {
        type: 'success',
        summary:
          'Your password has been updated successfully. Please sign in again to access CAJU.',
      },
      actionUri: undefined,
      pageRedirectUri: 'https://caju.stj.jus.br',
      skipLink: false,
      client: {
        clientId: 'caju-portal',
        baseUrl: 'https://caju.stj.jus.br',
      },
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};

export const PasswordUpdatedSuccessEs: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'es' },
      messageHeader: 'accountUpdatedTitle',
      message: {
        type: 'success',
        summary:
          'Tu contraseña se ha actualizado con éxito. Inicia sesión nuevamente para acceder a CAJU.',
      },
      actionUri: undefined,
      pageRedirectUri: undefined,
      skipLink: true,
      client: {
        clientId: 'caju-portal',
        baseUrl: 'https://caju.stj.jus.br',
      },
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};

export const ExpiredActionLink: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'pt-BR' },
      messageHeader: 'errorTitle',
      message: {
        type: 'error',
        summary:
          'Ação expirada. Solicite um novo link para redefinir sua senha.',
      },
      actionUri: undefined,
      pageRedirectUri: undefined,
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};

export const ExpiredActionLinkEn: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'en' },
      messageHeader: 'errorTitle',
      message: {
        type: 'error',
        summary:
          'Action expired. Request a new link to reset your password.',
      },
      actionUri: undefined,
      pageRedirectUri: undefined,
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};

export const ExpiredActionLinkEs: Story = {
  globals: {
    kcContext: {
      locale: { currentLanguageTag: 'es' },
      messageHeader: 'errorTitle',
      message: {
        type: 'error',
        summary:
          'Acción expirada. Solicita un nuevo enlace para restablecer tu contraseña.',
      },
      actionUri: undefined,
      pageRedirectUri: undefined,
      url: {
        loginUrl:
          'https://sso-dev.web.enfam.jus.br/realms/enfam/protocol/openid-connect/auth',
      },
    },
  },
};