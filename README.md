# ⚡ FastOffer

O **FastOffer** é um aplicativo móvel desenvolvido em **React Native** com **Expo**, focado na exibição rápida, eficiente e intuitiva de ofertas, promoções e cupons para os usuários. O projeto foi inicialmente estruturado utilizando a plataforma Expo Snack e exportado para desenvolvimento local.

---

## 📱 Telas do Aplicativo

O projeto conta com uma estrutura organizada de navegação entre as seguintes telas:
* **Login (`LoginScreen`):** Área de autenticação de usuários.
* **Home (`HomeScreen`):** Feed principal com o destaque das melhores ofertas e categorias.
* **Detalhes (`DetailScreen`):** Informações completas sobre uma oferta específica.
* **Favoritos (`FavoritesScreen`):** Lista de ofertas salvas pelo usuário.
* **Comparador (`ComparatorScreen`):** Funcionalidade para comparar preços e vantagens de produtos.
* **Perfil (`ProfileScreen`):** Gerenciamento de dados da conta do usuário.
* **Redirecionamento (`RedirectScreen`):** Tela intermediária para links externos de parceiros.

---

## 🛠️ Tecnologias Utilizadas

* **React Native** — Framework para desenvolvimento cross-platform (iOS e Android).
* **Expo** — Plataforma e conjunto de ferramentas para acelerar o desenvolvimento React Native.
* **JavaScript (ES6+)** — Linguagem de programação base do projeto.

---

## 📁 Estrutura de Pastas

```text
├── assets/          # Ícones, imagens e splash screen do app
├── components/      # Componentes visuais reutilizáveis (ex: CategoryIcon)
├── data/            # Arquivos de dados estáticos ou mocks (ex: offers.js)
├── screens/         # Telas principais da aplicação
├── App.js           # Ponto de entrada do aplicativo
├── app.json         # Configurações do Expo
└── package.json     # Dependências e scripts do projeto
