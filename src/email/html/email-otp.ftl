<#--
  Template HTML do código OTP enviado por e-mail.
  Os parâmetros nomePersona e codigoOtp são fornecidos pelo autenticador.
-->
<#import "template.ftl" as layout>

<@layout.emailLayout>
  <#assign nomeSistemaResolved = ((sistemaNome!"")?has_content)?then((sistemaNome!"")?string, (isCaju!false)?then("CAJU", "Educa")) />
  <#assign botaoBgResolved = ((botaoBg!"")?has_content)?then((botaoBg!"")?string, (isCaju!false)?then("#D2B15F", "#2A4B7C")) />
  <#assign linkCorResolved = ((linkCor!"")?has_content)?then((linkCor!"")?string, (isCaju!false)?then("#755E24", "#2A4B7C")) />

  ${kcSanitize(msg("emailOtpCodeBodyHtml", nomePersona, codigoOtp, nomeSistemaResolved, botaoBgResolved, linkCorResolved))?no_esc}
</@layout.emailLayout>