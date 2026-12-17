// Original short interpretive keywords; not a predictive or authoritative system.
const cards = [
  {
    "id": "fool",
    "name": {
      "ko": "바보",
      "en": "The Fool"
    },
    "arcana": "major",
    "suit": null,
    "rank": 0,
    "legacyImage": {
      "upright": "72.jpg",
      "reversed": "134.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "새로운 시작",
        "en": "New beginnings"
      },
      "reversed": {
        "ko": "무모함",
        "en": "Recklessness"
      }
    }
  },
  {
    "id": "magician",
    "name": {
      "ko": "마법사",
      "en": "The Magician"
    },
    "arcana": "major",
    "suit": null,
    "rank": 1,
    "legacyImage": {
      "upright": "77.jpg",
      "reversed": "139.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "실행력",
        "en": "Resourcefulness"
      },
      "reversed": {
        "ko": "잠재력 낭비",
        "en": "Unused potential"
      }
    }
  },
  {
    "id": "high-priestess",
    "name": {
      "ko": "여사제",
      "en": "The High Priestess"
    },
    "arcana": "major",
    "suit": null,
    "rank": 2,
    "legacyImage": {
      "upright": "4.jpg",
      "reversed": "154.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "직관",
        "en": "Intuition"
      },
      "reversed": {
        "ko": "내면의 혼란",
        "en": "Inner confusion"
      }
    }
  },
  {
    "id": "empress",
    "name": {
      "ko": "여황제",
      "en": "The Empress"
    },
    "arcana": "major",
    "suit": null,
    "rank": 3,
    "legacyImage": {
      "upright": "9.jpg",
      "reversed": "151.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "풍요",
        "en": "Abundance"
      },
      "reversed": {
        "ko": "의존",
        "en": "Dependence"
      }
    }
  },
  {
    "id": "emperor",
    "name": {
      "ko": "황제",
      "en": "The Emperor"
    },
    "arcana": "major",
    "suit": null,
    "rank": 4,
    "legacyImage": {
      "upright": "14.jpg",
      "reversed": "146.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "질서",
        "en": "Structure"
      },
      "reversed": {
        "ko": "통제 과잉",
        "en": "Excessive control"
      }
    }
  },
  {
    "id": "hierophant",
    "name": {
      "ko": "교황",
      "en": "The Hierophant"
    },
    "arcana": "major",
    "suit": null,
    "rank": 5,
    "legacyImage": {
      "upright": "15.jpg",
      "reversed": "145.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "전통",
        "en": "Tradition"
      },
      "reversed": {
        "ko": "고정관념",
        "en": "Rigid beliefs"
      }
    }
  },
  {
    "id": "lovers",
    "name": {
      "ko": "연인",
      "en": "The Lovers"
    },
    "arcana": "major",
    "suit": null,
    "rank": 6,
    "legacyImage": {
      "upright": "16.jpg",
      "reversed": "144.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "조화와 선택",
        "en": "Harmony and choice"
      },
      "reversed": {
        "ko": "가치관 충돌",
        "en": "Conflicting values"
      }
    }
  },
  {
    "id": "chariot",
    "name": {
      "ko": "전차",
      "en": "The Chariot"
    },
    "arcana": "major",
    "suit": null,
    "rank": 7,
    "legacyImage": {
      "upright": "17.jpg",
      "reversed": "143.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "의지",
        "en": "Determination"
      },
      "reversed": {
        "ko": "방향 상실",
        "en": "Loss of direction"
      }
    }
  },
  {
    "id": "strength",
    "name": {
      "ko": "힘",
      "en": "Strength"
    },
    "arcana": "major",
    "suit": null,
    "rank": 8,
    "legacyImage": {
      "upright": "18.jpg",
      "reversed": "142.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "인내",
        "en": "Patience"
      },
      "reversed": {
        "ko": "자신감 부족",
        "en": "Self-doubt"
      }
    }
  },
  {
    "id": "hermit",
    "name": {
      "ko": "은둔자",
      "en": "The Hermit"
    },
    "arcana": "major",
    "suit": null,
    "rank": 9,
    "legacyImage": {
      "upright": "19.jpg",
      "reversed": "141.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "성찰",
        "en": "Reflection"
      },
      "reversed": {
        "ko": "고립",
        "en": "Isolation"
      }
    }
  },
  {
    "id": "wheel-of-fortune",
    "name": {
      "ko": "운명의 수레바퀴",
      "en": "Wheel of Fortune"
    },
    "arcana": "major",
    "suit": null,
    "rank": 10,
    "legacyImage": {
      "upright": "20.jpg",
      "reversed": "81.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "전환점",
        "en": "Turning point"
      },
      "reversed": {
        "ko": "변화에 대한 저항",
        "en": "Resistance to change"
      }
    }
  },
  {
    "id": "justice",
    "name": {
      "ko": "정의",
      "en": "Justice"
    },
    "arcana": "major",
    "suit": null,
    "rank": 11,
    "legacyImage": {
      "upright": "21.jpg",
      "reversed": "82.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "공정함",
        "en": "Fairness"
      },
      "reversed": {
        "ko": "불균형",
        "en": "Imbalance"
      }
    }
  },
  {
    "id": "hanged-man",
    "name": {
      "ko": "매달린 사람",
      "en": "The Hanged Man"
    },
    "arcana": "major",
    "suit": null,
    "rank": 12,
    "legacyImage": {
      "upright": "22.jpg",
      "reversed": "83.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "관점 전환",
        "en": "New perspective"
      },
      "reversed": {
        "ko": "정체",
        "en": "Stagnation"
      }
    }
  },
  {
    "id": "death",
    "name": {
      "ko": "죽음",
      "en": "Death"
    },
    "arcana": "major",
    "suit": null,
    "rank": 13,
    "legacyImage": {
      "upright": "23.jpg",
      "reversed": "84.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "변화와 마무리",
        "en": "Transformation and closure"
      },
      "reversed": {
        "ko": "놓지 못함",
        "en": "Inability to let go"
      }
    }
  },
  {
    "id": "temperance",
    "name": {
      "ko": "절제",
      "en": "Temperance"
    },
    "arcana": "major",
    "suit": null,
    "rank": 14,
    "legacyImage": {
      "upright": "24.jpg",
      "reversed": "85.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "균형",
        "en": "Balance"
      },
      "reversed": {
        "ko": "과도함",
        "en": "Excess"
      }
    }
  },
  {
    "id": "devil",
    "name": {
      "ko": "악마",
      "en": "The Devil"
    },
    "arcana": "major",
    "suit": null,
    "rank": 15,
    "legacyImage": {
      "upright": "25.jpg",
      "reversed": "86.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "집착의 인식",
        "en": "Recognizing attachment"
      },
      "reversed": {
        "ko": "속박에서 벗어남",
        "en": "Breaking free"
      }
    }
  },
  {
    "id": "tower",
    "name": {
      "ko": "탑",
      "en": "The Tower"
    },
    "arcana": "major",
    "suit": null,
    "rank": 16,
    "legacyImage": {
      "upright": "26.jpg",
      "reversed": "87.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "갑작스러운 변화",
        "en": "Sudden change"
      },
      "reversed": {
        "ko": "변화 회피",
        "en": "Avoiding change"
      }
    }
  },
  {
    "id": "star",
    "name": {
      "ko": "별",
      "en": "The Star"
    },
    "arcana": "major",
    "suit": null,
    "rank": 17,
    "legacyImage": {
      "upright": "27.jpg",
      "reversed": "89.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "희망",
        "en": "Hope"
      },
      "reversed": {
        "ko": "낙담",
        "en": "Discouragement"
      }
    }
  },
  {
    "id": "moon",
    "name": {
      "ko": "달",
      "en": "The Moon"
    },
    "arcana": "major",
    "suit": null,
    "rank": 18,
    "legacyImage": {
      "upright": "28.jpg",
      "reversed": "90.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "불확실성",
        "en": "Uncertainty"
      },
      "reversed": {
        "ko": "혼란의 해소",
        "en": "Clarity after confusion"
      }
    }
  },
  {
    "id": "sun",
    "name": {
      "ko": "태양",
      "en": "The Sun"
    },
    "arcana": "major",
    "suit": null,
    "rank": 19,
    "legacyImage": {
      "upright": "29.jpg",
      "reversed": "91.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "기쁨",
        "en": "Joy"
      },
      "reversed": {
        "ko": "지연된 기쁨",
        "en": "Delayed joy"
      }
    }
  },
  {
    "id": "judgement",
    "name": {
      "ko": "심판",
      "en": "Judgement"
    },
    "arcana": "major",
    "suit": null,
    "rank": 20,
    "legacyImage": {
      "upright": "30.jpg",
      "reversed": "92.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "재평가",
        "en": "Reassessment"
      },
      "reversed": {
        "ko": "자기 의심",
        "en": "Self-judgment"
      }
    }
  },
  {
    "id": "world",
    "name": {
      "ko": "세계",
      "en": "The World"
    },
    "arcana": "major",
    "suit": null,
    "rank": 21,
    "legacyImage": {
      "upright": "31.jpg",
      "reversed": "93.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "완성",
        "en": "Completion"
      },
      "reversed": {
        "ko": "미완성",
        "en": "Unfinished business"
      }
    }
  },
  {
    "id": "wands-ace",
    "name": {
      "ko": "완드 에이스",
      "en": "Ace of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "ace",
    "legacyImage": {
      "upright": "42.jpg",
      "reversed": "104.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "영감",
        "en": "Inspiration"
      },
      "reversed": {
        "ko": "지연",
        "en": "Delay"
      }
    }
  },
  {
    "id": "wands-2",
    "name": {
      "ko": "완드 2",
      "en": "Two of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "2",
    "legacyImage": {
      "upright": "43.jpg",
      "reversed": "105.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "계획",
        "en": "Planning"
      },
      "reversed": {
        "ko": "망설임",
        "en": "Hesitation"
      }
    }
  },
  {
    "id": "wands-3",
    "name": {
      "ko": "완드 3",
      "en": "Three of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "3",
    "legacyImage": {
      "upright": "44.jpg",
      "reversed": "106.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "확장",
        "en": "Expansion"
      },
      "reversed": {
        "ko": "시야 제한",
        "en": "Limited perspective"
      }
    }
  },
  {
    "id": "wands-4",
    "name": {
      "ko": "완드 4",
      "en": "Four of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "4",
    "legacyImage": {
      "upright": "45.jpg",
      "reversed": "107.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "축하",
        "en": "Celebration"
      },
      "reversed": {
        "ko": "불안정",
        "en": "Instability"
      }
    }
  },
  {
    "id": "wands-5",
    "name": {
      "ko": "완드 5",
      "en": "Five of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "5",
    "legacyImage": {
      "upright": "46.jpg",
      "reversed": "108.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "경쟁",
        "en": "Competition"
      },
      "reversed": {
        "ko": "갈등 회피",
        "en": "Avoided conflict"
      }
    }
  },
  {
    "id": "wands-6",
    "name": {
      "ko": "완드 6",
      "en": "Six of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "6",
    "legacyImage": {
      "upright": "47.jpg",
      "reversed": "109.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "승리",
        "en": "Victory"
      },
      "reversed": {
        "ko": "인정 부족",
        "en": "Lack of recognition"
      }
    }
  },
  {
    "id": "wands-7",
    "name": {
      "ko": "완드 7",
      "en": "Seven of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "7",
    "legacyImage": {
      "upright": "48.jpg",
      "reversed": "110.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "방어",
        "en": "Defense"
      },
      "reversed": {
        "ko": "지침",
        "en": "Exhaustion"
      }
    }
  },
  {
    "id": "wands-8",
    "name": {
      "ko": "완드 8",
      "en": "Eight of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "8",
    "legacyImage": {
      "upright": "49.jpg",
      "reversed": "111.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "빠른 진전",
        "en": "Momentum"
      },
      "reversed": {
        "ko": "속도 조절",
        "en": "Slowing down"
      }
    }
  },
  {
    "id": "wands-9",
    "name": {
      "ko": "완드 9",
      "en": "Nine of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "9",
    "legacyImage": {
      "upright": "50.jpg",
      "reversed": "112.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "끈기",
        "en": "Persistence"
      },
      "reversed": {
        "ko": "방어 과잉",
        "en": "Overdefensiveness"
      }
    }
  },
  {
    "id": "wands-10",
    "name": {
      "ko": "완드 10",
      "en": "Ten of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "10",
    "legacyImage": {
      "upright": "51.jpg",
      "reversed": "113.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "부담",
        "en": "Burden"
      },
      "reversed": {
        "ko": "과로",
        "en": "Overwork"
      }
    }
  },
  {
    "id": "wands-page",
    "name": {
      "ko": "완드 페이지",
      "en": "Page of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "page",
    "legacyImage": {
      "upright": "74.jpg",
      "reversed": "136.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "탐색",
        "en": "Exploration"
      },
      "reversed": {
        "ko": "산만함",
        "en": "Distraction"
      }
    }
  },
  {
    "id": "wands-knight",
    "name": {
      "ko": "완드 기사",
      "en": "Knight of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "knight",
    "legacyImage": {
      "upright": "1.jpg",
      "reversed": "79.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "열정",
        "en": "Passion"
      },
      "reversed": {
        "ko": "성급함",
        "en": "Impulsiveness"
      }
    }
  },
  {
    "id": "wands-queen",
    "name": {
      "ko": "완드 퀸",
      "en": "Queen of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "queen",
    "legacyImage": {
      "upright": "11.jpg",
      "reversed": "149.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "자신감",
        "en": "Confidence"
      },
      "reversed": {
        "ko": "자기 의심",
        "en": "Self-doubt"
      }
    }
  },
  {
    "id": "wands-king",
    "name": {
      "ko": "완드 킹",
      "en": "King of Wands"
    },
    "arcana": "minor",
    "suit": "wands",
    "rank": "king",
    "legacyImage": {
      "upright": "6.jpg",
      "reversed": "156.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "비전",
        "en": "Vision"
      },
      "reversed": {
        "ko": "독단",
        "en": "Domination"
      }
    }
  },
  {
    "id": "cups-ace",
    "name": {
      "ko": "컵 에이스",
      "en": "Ace of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "ace",
    "legacyImage": {
      "upright": "52.jpg",
      "reversed": "114.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "감정의 시작",
        "en": "Emotional beginnings"
      },
      "reversed": {
        "ko": "감정 억압",
        "en": "Suppressed feelings"
      }
    }
  },
  {
    "id": "cups-2",
    "name": {
      "ko": "컵 2",
      "en": "Two of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "2",
    "legacyImage": {
      "upright": "53.jpg",
      "reversed": "115.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "연결",
        "en": "Connection"
      },
      "reversed": {
        "ko": "불화",
        "en": "Disharmony"
      }
    }
  },
  {
    "id": "cups-3",
    "name": {
      "ko": "컵 3",
      "en": "Three of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "3",
    "legacyImage": {
      "upright": "54.jpg",
      "reversed": "116.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "우정",
        "en": "Friendship"
      },
      "reversed": {
        "ko": "소외",
        "en": "Exclusion"
      }
    }
  },
  {
    "id": "cups-4",
    "name": {
      "ko": "컵 4",
      "en": "Four of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "4",
    "legacyImage": {
      "upright": "55.jpg",
      "reversed": "117.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "권태",
        "en": "Apathy"
      },
      "reversed": {
        "ko": "새 관심",
        "en": "Renewed interest"
      }
    }
  },
  {
    "id": "cups-5",
    "name": {
      "ko": "컵 5",
      "en": "Five of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "5",
    "legacyImage": {
      "upright": "56.jpg",
      "reversed": "118.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "상실",
        "en": "Loss"
      },
      "reversed": {
        "ko": "회복",
        "en": "Recovery"
      }
    }
  },
  {
    "id": "cups-6",
    "name": {
      "ko": "컵 6",
      "en": "Six of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "6",
    "legacyImage": {
      "upright": "57.jpg",
      "reversed": "119.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "추억",
        "en": "Nostalgia"
      },
      "reversed": {
        "ko": "과거 집착",
        "en": "Dwelling on the past"
      }
    }
  },
  {
    "id": "cups-7",
    "name": {
      "ko": "컵 7",
      "en": "Seven of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "7",
    "legacyImage": {
      "upright": "58.jpg",
      "reversed": "120.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "선택지",
        "en": "Options"
      },
      "reversed": {
        "ko": "우선순위 정리",
        "en": "Clarifying priorities"
      }
    }
  },
  {
    "id": "cups-8",
    "name": {
      "ko": "컵 8",
      "en": "Eight of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "8",
    "legacyImage": {
      "upright": "59.jpg",
      "reversed": "121.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "떠남",
        "en": "Walking away"
      },
      "reversed": {
        "ko": "미련",
        "en": "Reluctance to leave"
      }
    }
  },
  {
    "id": "cups-9",
    "name": {
      "ko": "컵 9",
      "en": "Nine of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "9",
    "legacyImage": {
      "upright": "60.jpg",
      "reversed": "122.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "만족",
        "en": "Satisfaction"
      },
      "reversed": {
        "ko": "불만족",
        "en": "Dissatisfaction"
      }
    }
  },
  {
    "id": "cups-10",
    "name": {
      "ko": "컵 10",
      "en": "Ten of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "10",
    "legacyImage": {
      "upright": "61.jpg",
      "reversed": "123.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "정서적 행복",
        "en": "Emotional harmony"
      },
      "reversed": {
        "ko": "관계 불균형",
        "en": "Relationship imbalance"
      }
    }
  },
  {
    "id": "cups-page",
    "name": {
      "ko": "컵 페이지",
      "en": "Page of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "page",
    "legacyImage": {
      "upright": "75.jpg",
      "reversed": "137.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "감수성",
        "en": "Sensitivity"
      },
      "reversed": {
        "ko": "감정 기복",
        "en": "Moodiness"
      }
    }
  },
  {
    "id": "cups-knight",
    "name": {
      "ko": "컵 기사",
      "en": "Knight of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "knight",
    "legacyImage": {
      "upright": "2.jpg",
      "reversed": "80.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "낭만",
        "en": "Romance"
      },
      "reversed": {
        "ko": "이상화",
        "en": "Idealization"
      }
    }
  },
  {
    "id": "cups-queen",
    "name": {
      "ko": "컵 퀸",
      "en": "Queen of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "queen",
    "legacyImage": {
      "upright": "7.jpg",
      "reversed": "157.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "공감",
        "en": "Empathy"
      },
      "reversed": {
        "ko": "감정 소진",
        "en": "Emotional exhaustion"
      }
    }
  },
  {
    "id": "cups-king",
    "name": {
      "ko": "컵 킹",
      "en": "King of Cups"
    },
    "arcana": "minor",
    "suit": "cups",
    "rank": "king",
    "legacyImage": {
      "upright": "12.jpg",
      "reversed": "148.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "정서적 성숙",
        "en": "Emotional maturity"
      },
      "reversed": {
        "ko": "감정 통제 과잉",
        "en": "Emotional control"
      }
    }
  },
  {
    "id": "swords-ace",
    "name": {
      "ko": "소드 에이스",
      "en": "Ace of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "ace",
    "legacyImage": {
      "upright": "32.jpg",
      "reversed": "94.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "명료함",
        "en": "Clarity"
      },
      "reversed": {
        "ko": "혼란",
        "en": "Confusion"
      }
    }
  },
  {
    "id": "swords-2",
    "name": {
      "ko": "소드 2",
      "en": "Two of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "2",
    "legacyImage": {
      "upright": "33.jpg",
      "reversed": "95.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "결정 보류",
        "en": "Stalemate"
      },
      "reversed": {
        "ko": "결정 압박",
        "en": "Pressure to decide"
      }
    }
  },
  {
    "id": "swords-3",
    "name": {
      "ko": "소드 3",
      "en": "Three of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "3",
    "legacyImage": {
      "upright": "34.jpg",
      "reversed": "96.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "상처",
        "en": "Heartache"
      },
      "reversed": {
        "ko": "치유",
        "en": "Healing"
      }
    }
  },
  {
    "id": "swords-4",
    "name": {
      "ko": "소드 4",
      "en": "Four of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "4",
    "legacyImage": {
      "upright": "35.jpg",
      "reversed": "97.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "휴식",
        "en": "Rest"
      },
      "reversed": {
        "ko": "휴식 부족",
        "en": "Insufficient rest"
      }
    }
  },
  {
    "id": "swords-5",
    "name": {
      "ko": "소드 5",
      "en": "Five of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "5",
    "legacyImage": {
      "upright": "36.jpg",
      "reversed": "98.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "갈등",
        "en": "Conflict"
      },
      "reversed": {
        "ko": "화해",
        "en": "Reconciliation"
      }
    }
  },
  {
    "id": "swords-6",
    "name": {
      "ko": "소드 6",
      "en": "Six of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "6",
    "legacyImage": {
      "upright": "37.jpg",
      "reversed": "99.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "이동",
        "en": "Transition"
      },
      "reversed": {
        "ko": "변화 저항",
        "en": "Resistance to change"
      }
    }
  },
  {
    "id": "swords-7",
    "name": {
      "ko": "소드 7",
      "en": "Seven of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "7",
    "legacyImage": {
      "upright": "38.jpg",
      "reversed": "100.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "전략",
        "en": "Strategy"
      },
      "reversed": {
        "ko": "솔직함",
        "en": "Honesty"
      }
    }
  },
  {
    "id": "swords-8",
    "name": {
      "ko": "소드 8",
      "en": "Eight of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "8",
    "legacyImage": {
      "upright": "39.jpg",
      "reversed": "101.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "제약",
        "en": "Restriction"
      },
      "reversed": {
        "ko": "해방",
        "en": "Liberation"
      }
    }
  },
  {
    "id": "swords-9",
    "name": {
      "ko": "소드 9",
      "en": "Nine of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "9",
    "legacyImage": {
      "upright": "40.jpg",
      "reversed": "102.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "걱정",
        "en": "Worry"
      },
      "reversed": {
        "ko": "불안 완화",
        "en": "Easing anxiety"
      }
    }
  },
  {
    "id": "swords-10",
    "name": {
      "ko": "소드 10",
      "en": "Ten of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "10",
    "legacyImage": {
      "upright": "41.jpg",
      "reversed": "103.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "종결",
        "en": "Ending"
      },
      "reversed": {
        "ko": "회복",
        "en": "Recovery"
      }
    }
  },
  {
    "id": "swords-page",
    "name": {
      "ko": "소드 페이지",
      "en": "Page of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "page",
    "legacyImage": {
      "upright": "73.jpg",
      "reversed": "135.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "호기심",
        "en": "Curiosity"
      },
      "reversed": {
        "ko": "경솔한 말",
        "en": "Careless words"
      }
    }
  },
  {
    "id": "swords-knight",
    "name": {
      "ko": "소드 기사",
      "en": "Knight of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "knight",
    "legacyImage": {
      "upright": "78.jpg",
      "reversed": "140.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "결단",
        "en": "Decisiveness"
      },
      "reversed": {
        "ko": "충동",
        "en": "Impulsiveness"
      }
    }
  },
  {
    "id": "swords-queen",
    "name": {
      "ko": "소드 퀸",
      "en": "Queen of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "queen",
    "legacyImage": {
      "upright": "5.jpg",
      "reversed": "155.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "독립성",
        "en": "Independence"
      },
      "reversed": {
        "ko": "냉담함",
        "en": "Coldness"
      }
    }
  },
  {
    "id": "swords-king",
    "name": {
      "ko": "소드 킹",
      "en": "King of Swords"
    },
    "arcana": "minor",
    "suit": "swords",
    "rank": "king",
    "legacyImage": {
      "upright": "10.jpg",
      "reversed": "150.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "논리",
        "en": "Logic"
      },
      "reversed": {
        "ko": "판단 왜곡",
        "en": "Distorted judgment"
      }
    }
  },
  {
    "id": "pentacles-ace",
    "name": {
      "ko": "펜타클 에이스",
      "en": "Ace of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "ace",
    "legacyImage": {
      "upright": "62.jpg",
      "reversed": "124.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "기회",
        "en": "Opportunity"
      },
      "reversed": {
        "ko": "기회 지연",
        "en": "Delayed opportunity"
      }
    }
  },
  {
    "id": "pentacles-2",
    "name": {
      "ko": "펜타클 2",
      "en": "Two of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "2",
    "legacyImage": {
      "upright": "63.jpg",
      "reversed": "125.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "조율",
        "en": "Balancing priorities"
      },
      "reversed": {
        "ko": "과부하",
        "en": "Overload"
      }
    }
  },
  {
    "id": "pentacles-3",
    "name": {
      "ko": "펜타클 3",
      "en": "Three of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "3",
    "legacyImage": {
      "upright": "64.jpg",
      "reversed": "126.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "협업",
        "en": "Collaboration"
      },
      "reversed": {
        "ko": "협업 부족",
        "en": "Poor collaboration"
      }
    }
  },
  {
    "id": "pentacles-4",
    "name": {
      "ko": "펜타클 4",
      "en": "Four of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "4",
    "legacyImage": {
      "upright": "65.jpg",
      "reversed": "127.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "안정 추구",
        "en": "Seeking stability"
      },
      "reversed": {
        "ko": "집착",
        "en": "Clinging"
      }
    }
  },
  {
    "id": "pentacles-5",
    "name": {
      "ko": "펜타클 5",
      "en": "Five of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "5",
    "legacyImage": {
      "upright": "66.jpg",
      "reversed": "128.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "결핍",
        "en": "Scarcity"
      },
      "reversed": {
        "ko": "지원 발견",
        "en": "Finding support"
      }
    }
  },
  {
    "id": "pentacles-6",
    "name": {
      "ko": "펜타클 6",
      "en": "Six of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "6",
    "legacyImage": {
      "upright": "67.jpg",
      "reversed": "129.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "나눔",
        "en": "Generosity"
      },
      "reversed": {
        "ko": "불공평",
        "en": "Unfairness"
      }
    }
  },
  {
    "id": "pentacles-7",
    "name": {
      "ko": "펜타클 7",
      "en": "Seven of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "7",
    "legacyImage": {
      "upright": "68.jpg",
      "reversed": "130.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "기다림",
        "en": "Patience"
      },
      "reversed": {
        "ko": "조급함",
        "en": "Impatience"
      }
    }
  },
  {
    "id": "pentacles-8",
    "name": {
      "ko": "펜타클 8",
      "en": "Eight of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "8",
    "legacyImage": {
      "upright": "69.jpg",
      "reversed": "131.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "숙련",
        "en": "Craftsmanship"
      },
      "reversed": {
        "ko": "완벽주의",
        "en": "Perfectionism"
      }
    }
  },
  {
    "id": "pentacles-9",
    "name": {
      "ko": "펜타클 9",
      "en": "Nine of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "9",
    "legacyImage": {
      "upright": "70.jpg",
      "reversed": "132.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "자립",
        "en": "Independence"
      },
      "reversed": {
        "ko": "의존",
        "en": "Dependence"
      }
    }
  },
  {
    "id": "pentacles-10",
    "name": {
      "ko": "펜타클 10",
      "en": "Ten of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "10",
    "legacyImage": {
      "upright": "71.jpg",
      "reversed": "133.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "장기적 기반",
        "en": "Long-term foundation"
      },
      "reversed": {
        "ko": "기반 불안",
        "en": "Unstable foundation"
      }
    }
  },
  {
    "id": "pentacles-page",
    "name": {
      "ko": "펜타클 페이지",
      "en": "Page of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "page",
    "legacyImage": {
      "upright": "76.jpg",
      "reversed": "138.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "학습",
        "en": "Learning"
      },
      "reversed": {
        "ko": "집중 부족",
        "en": "Lack of focus"
      }
    }
  },
  {
    "id": "pentacles-knight",
    "name": {
      "ko": "펜타클 기사",
      "en": "Knight of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "knight",
    "legacyImage": {
      "upright": "3.jpg",
      "reversed": "153.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "성실함",
        "en": "Diligence"
      },
      "reversed": {
        "ko": "정체",
        "en": "Stagnation"
      }
    }
  },
  {
    "id": "pentacles-queen",
    "name": {
      "ko": "펜타클 퀸",
      "en": "Queen of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "queen",
    "legacyImage": {
      "upright": "8.jpg",
      "reversed": "152.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "돌봄",
        "en": "Care"
      },
      "reversed": {
        "ko": "자기 돌봄 부족",
        "en": "Neglected self-care"
      }
    }
  },
  {
    "id": "pentacles-king",
    "name": {
      "ko": "펜타클 킹",
      "en": "King of Pentacles"
    },
    "arcana": "minor",
    "suit": "pentacles",
    "rank": "king",
    "legacyImage": {
      "upright": "13.jpg",
      "reversed": "147.jpg"
    },
    "keywords": {
      "upright": {
        "ko": "안정",
        "en": "Stability"
      },
      "reversed": {
        "ko": "물질 집착",
        "en": "Material attachment"
      }
    }
  }
];
export const CARDS = Object.freeze(cards.map(c => Object.freeze({...c, name: Object.freeze(c.name), legacyImage: Object.freeze(c.legacyImage), keywords: Object.freeze({upright: Object.freeze(c.keywords.upright), reversed: Object.freeze(c.keywords.reversed)})})));
