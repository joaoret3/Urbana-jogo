// Arquivo de conteúdo do Urbana. Pode ser alterado pelo Editor de conteúdo (editor.html).
// O conteúdo entre as chaves { } segue o formato JSON.
URBANA_DADOS["missoes"] = {
  "_leia": "Missões. 'tipo' pode ser: visitar_murais, ler_fichas, concluir_quizzes, pintar_muros, coletar_latas, visitar_todos, mini_jogo (com 'mini_jogo': { jogo, dificuldade }) ou coletar_letras (com 'letras': \"RET\" e meta = número de letras). 'meta' é quantas vezes. Uma missão que pede mais do que existe no jogo fica desativada sozinha. Recompensa pode ter xp, latas e moldura. 'personagem' (opcional) = id de um personagem de dados/npcs.js: a missão só aparece e só começa a contar depois que o jogador conversa com esse personagem no mapa.",
  "ids_retirados": [
    "missao_012"
  ],
  "missoes": [
    {
      "id": "missao_001",
      "titulo": "Primeiros Passos",
      "descricao": "Encontre e visite o primeiro grafite.",
      "tipo": "visitar_murais",
      "meta": 1,
      "recompensa": {
        "xp": 5,
        "moedas": 3
      }
    },
    {
      "id": "missao_002",
      "titulo": "Explorador Urbano",
      "descricao": "Visite cinco murais diferentes.",
      "tipo": "visitar_murais",
      "meta": 5,
      "recompensa": {
        "xp": 10,
        "moedas": 10
      }
    },
    {
      "id": "missao_003",
      "titulo": "Conhecendo a História",
      "descricao": "Leia cinco fichas de grafite.",
      "tipo": "ler_fichas",
      "meta": 5,
      "recompensa": {
        "xp": 10,
        "moedas": 6
      }
    },
    {
      "id": "missao_004",
      "titulo": "Mestre dos Murais",
      "descricao": "Conclua cinco quizzes diferentes.",
      "tipo": "concluir_quizzes",
      "meta": 5,
      "recompensa": {
        "xp": 15,
        "moedas": 10
      }
    },
    {
      "id": "missao_005",
      "titulo": "Minha Primeira Arte",
      "descricao": "Exponha sua primeira arte em um muro virtual.",
      "tipo": "pintar_muros",
      "meta": 1,
      "recompensa": {
        "xp": 10,
        "moedas": 3
      }
    },
    {
      "id": "missao_006",
      "titulo": "Catador de Moedas",
      "descricao": "Pegue dez moedas pelo bairro.",
      "tipo": "coletar_latas",
      "meta": 10,
      "recompensa": {
        "xp": 10,
        "moedas": 6
      }
    },
    {
      "id": "missao_007",
      "titulo": "Orgulho do Bairro",
      "descricao": "Visite todos os murais disponíveis.",
      "tipo": "visitar_todos",
      "meta": 1,
      "recompensa": {
        "xp": 50,
        "moedas": 20
      }
    },
    {
      "id": "missao_008",
      "titulo": "Muros da Alexandra",
      "descricao": "A Alexandra quer ver o bairro mais colorido: pinte três muros livres.",
      "tipo": "pintar_muros",
      "meta": 3,
      "personagem": "npc_alexandra",
      "recompensa": {
        "xp": 15,
        "moedas": 10
      }
    },
    {
      "id": "missao_009",
      "titulo": "O gatinho do biscoito",
      "descricao": "Um gatinho levou meu biscoito! Me ajuda a achar ele?",
      "tipo": "achar_e_voltar",
      "meta": 1,
      "personagem": "npc_01",
      "recompensa": {
        "xp": 10,
        "moedas": 15
      },
      "achado": {
        "nome": "gatinho",
        "imagem": "assets/missoes/gato_parado.webp",
        "correndo": {
          "arquivo": "assets/missoes/gato_correndo.webp",
          "largura_quadro": 147,
          "altura_quadro": 160,
          "quadros": 4
        },
        "mensagem": "Achou! Ele estava com o biscoito da Vice Priscilla.",
        "fala_entrega": "Você achou meu gatinho! E ainda trouxe meu biscoito. Valeu demais, toma sua recompensa!",
        "foge": true,
        "segue": true,
        "pegadas": true
      }
    },
    {
      "id": "missao_010",
      "titulo": "João: Mini-Jogo",
      "descricao": "",
      "tipo": "mini_jogo",
      "meta": 1,
      "recompensa": {
        "xp": 10,
        "arte": "arte_016",
        "moedas": 3
      },
      "personagem": "npc_02",
      "mini_jogo": {
        "jogo": "quebra_cabeca",
        "dificuldade": "dificil"
      }
    },
    {
      "id": "missao_011",
      "titulo": "Caçador de tesouro",
      "descricao": "Encontre pelo bairro as letras da TAG YORK. ",
      "tipo": "coletar_letras",
      "meta": 4,
      "recompensa": {
        "xp": 10,
        "arte": "arte_052",
        "moedas": 15
      },
      "personagem": "npc_05",
      "letras": "YORK"
    },
    {
      "id": "missao_013",
      "titulo": "Deixe sua marca",
      "descricao": "Pinte todos os murais disponíveis. ",
      "tipo": "pintar_muros",
      "meta": 94,
      "recompensa": {
        "xp": 100,
        "moedas": 100
      }
    },
    {
      "id": "missao_014",
      "titulo": "",
      "descricao": "",
      "tipo": "visitar_murais",
      "meta": 1,
      "recompensa": {
        "xp": 5,
        "moedas": 3
      }
    },
    {
      "id": "missao_015",
      "titulo": "",
      "descricao": "",
      "tipo": "visitar_murais",
      "meta": 1,
      "recompensa": {
        "xp": 5,
        "moedas": 3
      }
    }
  ]
};
