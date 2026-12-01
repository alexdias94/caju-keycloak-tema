<#--
  WARNING: Before modifying this file, run the following command:
  
  $ npx keycloakify own --path "email/html/template.ftl"
  
  This file is provided by @keycloakify/email-native version 260007.0.0.
  It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
-->
<#macro emailLayout previewText="">
<#assign spiClientId = (clientId!"")?string />
<#if isCaju?? && isCaju?is_boolean>
  <#assign resolvedIsCaju = isCaju />
<#elseif isCaju?? && isCaju?is_string && isCaju?has_content>
  <#assign resolvedIsCaju = (isCaju?lower_case == "true") />
<#else>
  <#assign resolvedIsCaju = false />
</#if>

<#global clientIdOrigem = spiClientId />
<#global isCaju = resolvedIsCaju />
<#global sistemaNome = ((sistemaNome!"")?has_content)?then((sistemaNome!"")?string, resolvedIsCaju?then("CAJU", "Educa")) />

<#global faixaTopoBg = isCaju?then("#CFB163", "#2A4B7C") />
<#global linkCor = isCaju?then("#755E24", "#2A4B7C") />
<#global botaoBg = isCaju?then("#D2B15F", "#2A4B7C") />
<#global botaoTextoCor = isCaju?then("#1D2C40", "#FFFFFF") />
<#global assinaturaNome = isCaju?then("Equipe CAJU", "Equipe Educa") />
<#global avisoRodape = isCaju?then(
  "Mensagem automática do Portal CAJU. Não responda a este e-mail; para falar com a equipe, use o portal ou o endereço acima.",
  "Mensagem automática da plataforma Educa / Enfam. Não responda a este e-mail."
) />

<!doctype html>
<html lang="${locale!'pt-BR'}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${msg("emailTitle", realmName)}</title>
<style>
  body { margin:0; padding:0; }
  a { color:${linkCor}; }
  @media (max-width:620px) {
    .moldura { width:100% !important; }
    .miolo { padding:28px 20px !important; }
    .rodape { padding:24px 20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#F6F7F8;">
<#if previewText?has_content>
<!-- texto de pré-visualização (aparece na caixa de entrada, não no corpo) -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#F6F7F8;">${previewText}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
</#if>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F6F7F8" style="background:#F6F7F8;">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" class="moldura" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #EBECEF;">
        <!-- faixa superior -->
        <tr><td height="6" bgcolor="${faixaTopoBg}" style="background:${faixaTopoBg};height:6px;font-size:0;line-height:0;">&nbsp;</td></tr>

        <#if isCaju>
          <!-- cabeçalho: logo da CAJU em destaque -->
          <tr>
            <td align="center" style="padding:32px 40px 24px;border-bottom:1px solid #EBECEF;">
              <img src="https://imagem.enfam.jus.br/caju.png" width="217" height="80" alt="CAJU – Central de Atendimento aos Juízes Federais e Estaduais" style="display:block;border:0;width:217px;height:80px;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:18px;font-weight:700;color:#31415A;">
            </td>
          </tr>
        <#else>
          <!-- cabeçalho: logo do Educa -->
          <tr>
            <td align="center" style="padding:32px 40px 24px;border-bottom:1px solid #EBECEF;">
              <img src="https://imagem.enfam.jus.br/educa_logo.png" width="210" alt="Educa" style="display:block;border:0;max-width:210px;width:210px;height:auto;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:18px;font-weight:700;color:#2E3D52;">
            </td>
          </tr>
        </#if>

        <!-- conteúdo específico de cada e-mail do Keycloak -->
        <tr>
          <td class="miolo" style="padding:36px 48px 40px;">
            <#nested>

            <p style="margin:28px 0 0;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:13px;line-height:20px;color:#5A6373;">Atenciosamente,</p>
            <p style="margin:2px 0 0;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:14px;line-height:20px;font-weight:700;color:#31415A;">${assinaturaNome}</p>
          </td>
        </tr>

        <#if isCaju>
          <!-- rodapé CAJU: instituições que mantêm a plataforma (STJ, Enfam e CJF, nesta ordem) -->
          <tr>
            <td class="rodape" bgcolor="#31415A" style="background:#31415A;padding:28px 40px;" align="center">
              <p style="margin:0 0 16px;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:11px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:#D7D8DC;">Plataforma mantida por</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" style="padding:0 14px;"><img src="https://imagem.enfam.jus.br/stj-branca.svg" width="85" height="32" alt="STJ – Superior Tribunal de Justiça" style="display:block;border:0;width:85px;height:32px;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:12px;color:#FFFFFF;"></td>
                  <td valign="middle" style="padding:0 14px;"><img src="https://imagem.enfam.jus.br/enfam-branca.png" width="52" height="43" alt="Enfam – Escola Nacional de Formação e Aperfeiçoamento de Magistrados" style="display:block;border:0;width:52px;height:43px;"></td>
                  <td valign="middle" style="padding:0 14px;"><img src="https://imagem.enfam.jus.br/justica-federal-branca.png" width="131" height="23" alt="Justiça Federal – Conselho da Justiça Federal" style="display:block;border:0;width:131px;height:23px;"></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td bgcolor="#1A2333" style="background:#1A2333;padding:18px 40px;" align="center">
              <p style="margin:0;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:12px;line-height:19px;color:#D7D8DC;">
                <strong style="color:#FFFFFF;">CAJU · Biblioteca</strong> · Central de Atendimento aos Juízes Federais e Estaduais<br>
                <a href="mailto:caju.biblioteca@stj.jus.br" style="color:#CFB163;text-decoration:underline;">caju.biblioteca@stj.jus.br</a> · Ramais 8929, 9004 e 9055 · Segunda a sexta, 9h às 19h
              </p>
            </td>
          </tr>
        <#else>
          <!-- rodapé Educa (ajustável conforme o HTML e demais imagens do Educa) -->
          <tr>
            <td class="rodape" bgcolor="#F8F9FA" style="background:#F8F9FA;padding:24px 32px;border-top:1px solid #EBECEF;" align="center">
              <img src="https://imagem.enfam.jus.br/logo-aet.png" width="520" alt="Assessoria Especial de Tecnologia - tecnologia@enfam.jus.br - (61) 3319-7313" style="display:block;border:0;max-width:100%;width:520px;height:auto;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:11px;color:#2E3D52;">
            </td>
          </tr>
        </#if>
      </table>
      <p style="margin:16px 0 0;max-width:560px;font-family:Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif;font-size:11px;line-height:17px;color:#5A6373;text-align:center;">
        ${avisoRodape}
      </p>
    </td>
  </tr>
</table>
</body>
</html>
</#macro>