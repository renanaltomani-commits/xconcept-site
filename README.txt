
# XConcept Engineering — Site estático (one-page)

Este pacote contém o site institucional pronto para publicação.

## Estrutura
- index.html
- assets/
  - css/styles.css
  - js/main.js
  - img/logo.png
  - img/hero-industria.jpg (placeholder)
  - img/portfolio-linha-solda.jpg (placeholder)
  - img/portfolio-simulacao.jpg (placeholder)
  - img/og-image.png
- favicon.ico
- robots.txt
- sitemap.xml

## Personalizações rápidas
1. Edite o `index.html` e troque:
   - `https://wa.me/55SEUNUMERO` pelo seu número do WhatsApp (DDI 55 + DDD + número).
   - Endereço e cidade na seção **Localização**.
   - Textos dos projetos (ou substitua as imagens em `assets/img/`).
2. Substitua `assets/img/logo.png` por sua versão preferida do logotipo (PNG ou SVG com mesmo nome).
3. (Opcional) Conecte o formulário a um serviço como **Formspree/GetForm/Netlify Forms**.

## Publicação
- **Registro.br**: deixe o domínio apontar para sua hospedagem.
- **Netlify**: arraste a pasta para o painel ou use `netlify deploy`.
- **Vercel**: importe como projeto estático (framework "Other").
- **Hostinger/Locaweb**: envie todos os arquivos para `public_html/` via FTP.

Boa publicação! 🚀


## Deploy na Netlify (recomendado para usar o CMS)

1. **Crie um repositório** no GitHub/GitLab/Bitbucket e envie todos os arquivos desta pasta (inclusive `/admin` e `/content`).
2. Na **Netlify**, clique em *Add new site* → *Import an existing project* e conecte seu repositório.
3. Build: *Sem build* (deixe em branco) | Publish directory: `.`
4. Após publicar, entre em **Site settings → Identity** e clique em **Enable Identity**.
5. Em **Identity → Services**, ative **Git Gateway**.
6. Em **Identity → Users**, clique em **Invite users** e envie um convite para seu e-mail. Após aceitar, acesse `https://SEU-SITE.netlify.app/admin/` para editar o conteúdo.
7. Para usar seu domínio **xconcept.eng.br**, vá em **Domain settings** e **Add a domain**. Siga as instruções da Netlify para configuração DNS (CNAME/Nameservers).

> Dica: Se preferir manter o DNS no Registro.br, a Netlify mostrará os registros exatos (CNAME/A) a adicionar. Siga o painel para valores atualizados.

