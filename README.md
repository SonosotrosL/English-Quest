# English Quest

Site pessoal de acompanhamento de estudo de inglês: teste de nivelamento, XP/patentes, sequência, cronômetro, Arena (significado, digitação, escuta, ditado), mapa de etapas e salvamento online.

## Arquivos
- `index.html`: o site inteiro (sem build).
- `data.js`: banco de questões do teste, deck inicial, missões e etapas. **É aqui que se atualiza o teste.**
- `config.js`: URL e chave *publishable* do Supabase (pública por design; nunca coloque a *secret*).
- `supabase.sql`: cria a tabela `english_progress` com RLS.
- `PLANO.md`: plano de estudos e ferramentas.

## Salvamento online (uma vez)
1. Supabase › SQL Editor › New query › cole `supabase.sql` › Run.
2. Authentication › Sign In / Providers › Email: **desligue "Confirm email"** (ou confirme o e-mail depois de criar a conta).
3. Abra o site › "Entrar para salvar online" › **Criar conta** (e-mail e senha).
4. Depois de criar seu usuário: Authentication › Sign In / Providers › desligue **"Allow new users to sign up"**.
5. O indicador deve mostrar **Salvo online**. Em outros dispositivos, é só entrar com o mesmo e-mail.

## Testar localmente
Servir a pasta (os scripts externos não carregam em alguns previews de arquivo): `python -m http.server 8765` e abrir `http://localhost:8765`.

## Publicar
A Vercel republica sozinha a cada push no GitHub (Import Project › este repositório; sem build, Framework: Other).
