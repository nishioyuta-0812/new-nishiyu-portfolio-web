export const PROJECTS = [
  {
    name: 'ナゾヒロバ',
    title: '謎解き情報サイトの開発',
    description: '謎解き情報サイト(ナゾヒロバ)の開発・運用を担当。',
    image: 'https://images.ctfassets.net/abbf825q640s/5x9JQvCTor3XfYxA52ctQC/1c3c4309a301b5e5bad2f008058c050b/ogp.png',
    tags: ['Nuxt.js', 'TypeScript', 'firebase', 'Supabase'],
    period: '2022.08 - 現在',
    role: 'フルスタックエンジニア',
    points: ['Nuxt.jsを使用したフロントエンド開発', 'Nuxt2からNuxt3への移行'],
    links: { demo: 'https://nazohiroba.com/' },
  },
  {
    name: 'Tokotyu',
    title: 'スマホアプリゲームの開発',
    description: 'スマホアプリゲーム Tokotyuの開発を担当。※現在は入手不可',
    image: 'https://images.ctfassets.net/8xh65zd1fi2o/3qQSeZy3I7oH2qwaahWqqm/0f44810aa3f255d461702285f5124826/____________.png',
    tags: ['Unity', 'C#'],
    period: '2022.10 - 2023.03',
    role: 'フルスタックエンジニア',
    points: ['Unityを使用したゲーム開発', 'C#を使用したゲームロジックの実装'],
    links: {},
  },
] as const;
