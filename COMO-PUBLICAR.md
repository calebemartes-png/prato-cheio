# 🥗 Como publicar o Prato Cheio na Vercel

Você já tem conta na Vercel. Siga estes passos no computador.

## PASSO 1 — Descompacte
Descompacte este ZIP numa pasta no seu computador.
Você verá: index.html, package.json, vite.config.js e a pasta src.

## PASSO 2 — Publique na Vercel
1. Entre em vercel.com (logado na sua conta)
2. Clique no botão "Add New..." → "Project"
3. Procure a opção de importar/arrastar. A forma mais fácil:
   - Instale o app "Vercel CLI"? NÃO precisa.
   - Use a importação por pasta: clique em "Deploy" e arraste a PASTA
     descompactada (a que tem o index.html dentro).
   ⚠️ Se a Vercel pedir um repositório Git, use a alternativa abaixo.

## ALTERNATIVA mais simples (recomendada) — via Vercel "Deploy"
A Vercel publica melhor com GitHub. Se a importação por pasta travar:
1. Crie conta grátis em github.com
2. Em github.com clique "New repository", nome "prato-cheio", deixe Público, "Create"
3. Na tela do repositório vazio, clique no link "uploading an existing file"
4. Arraste TODOS os arquivos desta pasta (index.html, package.json,
   vite.config.js e a pasta src) e clique "Commit changes"
5. Volte na Vercel → "Add New" → "Project" → escolha "prato-cheio" → "Import"
6. Não mexa em nada, clique "Deploy"
7. Aguarde ~1 minuto. A Vercel te dá um link tipo prato-cheio.vercel.app

## PASSO 3 — Sua senha de acesso
Abra src/App.jsx num editor de texto (Bloco de Notas serve).
Logo no começo do componente há esta linha:

    const SENHA_ACESSO = "pratocheio2025";

Troque "pratocheio2025" pela senha que você quiser entregar aos clientes.
Salve, e suba a alteração de novo (a Vercel republica sozinha em segundos).

## PRONTO
Seu app está no ar, protegido por senha. Quem tiver a senha, entra.
Essa senha você entrega ao cliente após a compra (próximo passo: Hotmart).
