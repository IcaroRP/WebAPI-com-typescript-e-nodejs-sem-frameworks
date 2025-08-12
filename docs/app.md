# Podcast Maneger

### Descrição
Um app tipo de netflix para centralizar diferentes episódios de podcasts por categorias

### Dominio
Podcasts feitos em vídeo

### Features
- Listar os episodios podcasts em sessões de categorias
    - [saude, fitness, mentalidade, humor]
- Filtrar episodios por nome de podcast

## Como
- Listar os episodios podcasts em sessões de categorias

### Como vou implementar:
Vou retornar uma api rest
o nome do podcast, nome do episódio, imagem de thumb, link, category
```js
[
{
    podcastName: "flow",
    episode: "MONARK - Flow #666",
    videoId:"8A5Ls3wuqmU",
    cover: "https://i.ytimg.com/vi/8A5Ls3wuqmU/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    category: ['doença', 'drogas']
},
{
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId:"pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    category: ['saude', 'bodybuilder']
},
]
```