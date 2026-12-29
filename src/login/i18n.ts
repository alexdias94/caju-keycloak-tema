import { i18nBuilder } from '@keycloakify/angular/login';
import type { ThemeName } from '../kc.gen';

const { getI18n, ofTypeI18n } = i18nBuilder
  .withThemeName<ThemeName>()
  .withCustomTranslations({
    'pt-BR': {
      username: 'CPF, passaporte ou e-mail',
      usernameOrEmail: 'CPF, e-mail ou nickname',
      email: 'CPF, passaporte ou e-mail',
      backToLogin: 'Voltar para o login',
      otpTitle: '2º Fator de Autenticação',
      otpInstruction: 'Digite o código enviado para o seu e-mail.',
      otpCodeLegend: 'Digite o código de 6 dígitos',
      otpCodeGroupLabel: 'Código de verificação',
      otpDigit: 'Dígito',
      otpOfSix: 'de 6',
      otpIncompleteError: 'Digite os 6 dígitos do código recebido por e-mail.',
      otpTrustDevice: 'Confiar neste computador por 8 horas',
      otpValidate: 'Validar acesso',
      otpSending: 'Enviando…',
      otpResend: 'Solicitar novo código',
      doForgotPassword: 'Esqueci minha senha',
      doRegister: 'Solicitar cadastro',
      passwordConfirm: 'Confirmação da senha',
      doSubmit: 'Confirmar',
      doCancel: 'Cancelar',
      accountUpdatedTitle: 'Senha atualizada',
      accountUpdatedMessage:
        'Sua senha foi atualizada com sucesso. Faça login novamente para acessar a CAJU.',
      infoDefaultSubtitle:
        'Confira as informações da sua conta antes de continuar.',
      infoGoToLogin: 'Ir para o login',
      backToApplication: 'Acessar o sistema',
      proceedWithAction: 'Continuar',
      infoRedirecting: 'Redirecionando para a tela de login…',
      infoRedirectCountdown:
        'Você será redirecionado para a tela de login em {{seconds}}s.',
      'requiredAction.UPDATE_PASSWORD': 'Atualizar senha',
      'requiredAction.CONFIGURE_TOTP': 'Configurar autenticador (OTP)',
      'requiredAction.VERIFY_EMAIL': 'Verificar e-mail',
      'requiredAction.UPDATE_PROFILE': 'Atualizar perfil',
      updatePasswordTitle: 'Atualizar senha',
      updatePasswordSubtitle:
        'Defina uma nova senha para a CAJU. Se lembrar da senha atual, você pode voltar ao login.',
      updatePasswordBackToLogin: 'Voltar para o login',
      updatePasswordMessage: 'Você precisa alterar a sua senha.',
      passwordNew: 'Nova senha',
      passwordToggleShow: 'Mostrar senha',
      passwordToggleHide: 'Ocultar senha',
      passwordReqMinLength: 'No mínimo 8 caracteres',
      passwordReqNumber: 'Pelo menos um número',
      passwordReqUppercase: 'Pelo menos uma letra maiúscula',
      passwordReqLowercase: 'Pelo menos uma letra minúscula',
      passwordReqSpecial: 'Pelo menos um caractere especial',
      passwordRequirementsError:
        'A senha não atende a todos os requisitos. Confira os itens indicados e tente novamente.',
      resetPasswordSubmit: 'Solicitar nova senha',
      errorTitle: 'Não foi possível concluir a solicitação',
      errorDefaultMessage:
        'Ocorreu um erro inesperado durante a autenticação. Tente novamente ou acesse o sistema.',
      expiredActionMessage:
        'Ação expirada. Solicite um novo link para redefinir sua senha.',
    },
    en: {
      username: 'CPF, passport, or email',
      usernameOrEmail: 'CPF, email or nickname',
      email: 'CPF, passport, or email',
      backToLogin: 'Back to login',
      otpTitle: 'Two-factor authentication',
      otpInstruction: 'Enter the code sent to your email.',
      otpCodeLegend: 'Enter the 6-digit code',
      otpCodeGroupLabel: 'Verification code',
      otpDigit: 'Digit',
      otpOfSix: 'of 6',
      otpIncompleteError: 'Enter the 6-digit code sent to your email.',
      otpTrustDevice: 'Trust this computer for 8 hours',
      otpValidate: 'Verify access',
      otpSending: 'Sending…',
      otpResend: 'Request a new code',
      doForgotPassword: 'I forgot my password',
      doRegister: 'Request registration',
      passwordConfirm: 'Password confirmation',
      doSubmit: 'Confirm',
      doCancel: 'Cancel',
      accountUpdatedTitle: 'Password updated',
      accountUpdatedMessage:
        'Your password has been updated successfully. Please sign in again to access CAJU.',
      infoDefaultSubtitle:
        'Review your account information before continuing.',
      infoGoToLogin: 'Go to sign in',
      backToApplication: 'Access the system',
      proceedWithAction: 'Continue',
      infoRedirecting: 'Redirecting to sign in…',
      infoRedirectCountdown:
        'You will be redirected to sign in in {{seconds}}s.',
      'requiredAction.UPDATE_PASSWORD': 'Update password',
      'requiredAction.CONFIGURE_TOTP': 'Configure authenticator (OTP)',
      'requiredAction.VERIFY_EMAIL': 'Verify email',
      'requiredAction.UPDATE_PROFILE': 'Update profile',
      updatePasswordTitle: 'Update password',
      updatePasswordSubtitle:
        'Set a new password for CAJU. If you remember your current password, you can return to sign in.',
      updatePasswordBackToLogin: 'Back to sign in',
      updatePasswordMessage: 'You need to change your password.',
      passwordNew: 'New password',
      passwordToggleShow: 'Show password',
      passwordToggleHide: 'Hide password',
      passwordReqMinLength: 'At least 8 characters',
      passwordReqNumber: 'At least one number',
      passwordReqUppercase: 'At least one uppercase letter',
      passwordReqLowercase: 'At least one lowercase letter',
      passwordReqSpecial: 'At least one special character',
      passwordRequirementsError:
        'The password does not meet all requirements. Check the highlighted items and try again.',
      resetPasswordSubmit: 'Request new password',
      errorTitle: 'Unable to complete the request',
      errorDefaultMessage:
        'An unexpected error occurred during authentication. Please try again or access the system.',
      expiredActionMessage:
        'Action expired. Request a new link to reset your password.',
    },
    es: {
      username: 'CPF, pasaporte o correo electrónico',
      usernameOrEmail: 'CPF, correo electrónico o nombre de usuario',
      email: 'CPF, pasaporte o correo electrónico',
      backToLogin: 'Volver al inicio de sesión',
      otpTitle: 'Segundo factor de autenticación',
      otpInstruction: 'Introduce el código enviado a tu correo electrónico.',
      otpCodeLegend: 'Introduce el código de 6 dígitos',
      otpCodeGroupLabel: 'Código de verificación',
      otpDigit: 'Dígito',
      otpOfSix: 'de 6',
      otpIncompleteError:
        'Introduce los 6 dígitos del código enviado por correo electrónico.',
      otpTrustDevice: 'Confiar en este equipo durante 8 horas',
      otpValidate: 'Validar acceso',
      otpSending: 'Enviando…',
      otpResend: 'Solicitar un nuevo código',
      doForgotPassword: 'Olvidé mi contraseña',
      doRegister: 'Solicitar registro',
      passwordConfirm: 'Confirmación de contraseña',
      doSubmit: 'Confirmar',
      doCancel: 'Cancelar',
      accountUpdatedTitle: 'Contraseña actualizada',
      accountUpdatedMessage:
        'Tu contraseña se ha actualizado con éxito. Inicia sesión nuevamente para acceder a CAJU.',
      infoDefaultSubtitle:
        'Revisa la información de tu cuenta antes de continuar.',
      infoGoToLogin: 'Ir al inicio de sesión',
      backToApplication: 'Acceder al sistema',
      proceedWithAction: 'Continuar',
      infoRedirecting: 'Redirigiendo al inicio de sesión…',
      infoRedirectCountdown:
        'Serás redirigido al inicio de sesión en {{seconds}} s.',
      'requiredAction.UPDATE_PASSWORD': 'Actualizar contraseña',
      'requiredAction.CONFIGURE_TOTP': 'Configurar autenticador (OTP)',
      'requiredAction.VERIFY_EMAIL': 'Verificar correo electrónico',
      'requiredAction.UPDATE_PROFILE': 'Actualizar perfil',
      updatePasswordTitle: 'Actualizar contraseña',
      updatePasswordSubtitle:
        'Define una nueva contraseña para CAJU. Si recuerdas tu contraseña actual, puedes volver al inicio de sesión.',
      updatePasswordBackToLogin: 'Volver al inicio de sesión',
      updatePasswordMessage: 'Debes cambiar tu contraseña.',
      passwordNew: 'Nueva contraseña',
      passwordToggleShow: 'Mostrar contraseña',
      passwordToggleHide: 'Ocultar contraseña',
      passwordReqMinLength: 'Al menos 8 caracteres',
      passwordReqNumber: 'Al menos un número',
      passwordReqUppercase: 'Al menos una letra mayúscula',
      passwordReqLowercase: 'Al menos una letra minúscula',
      passwordReqSpecial: 'Al menos un carácter especial',
      passwordRequirementsError:
        'La contraseña no cumple todos los requisitos. Revisa los elementos indicados e inténtalo de nuevo.',
      resetPasswordSubmit: 'Solicitar nueva contraseña',
      errorTitle: 'No se pudo completar la solicitud',
      errorDefaultMessage:
        'Ocurrió un error inesperado durante la autenticación. Inténtalo de nuevo o accede al sistema.',
      expiredActionMessage:
        'Acción caducada. Solicita un nuevo enlace para restablecer tu contraseña.',
    },
  })
  .build();

type I18n = typeof ofTypeI18n;

export { getI18n, type I18n };