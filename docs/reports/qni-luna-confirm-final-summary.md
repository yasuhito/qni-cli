# Luna の確認評価の最終報告

主判定は **主仮説を支持**。

有効課題 359 件、有効な対応組 4234 組。
課題を等重みにした平均差は 1.792436903857517 ポイント、片側 t 検定の p 値は 0.006238551363625774。

## 主・副評価と副解析

副評価と副解析の検定値は未補正で、主判定には含めない。

```json
{
  "primary": {
    "estimate": {
      "tasks": 359,
      "pairs": 4234,
      "excluded": 74,
      "baseline_correct": 2059,
      "v2_correct": 2134,
      "difference_pp": 1.792436903857517
    },
    "t": {
      "degrees_of_freedom": 358,
      "one_sided_p": 0.006238551363625774,
      "two_sided_ci_pp": [0.3886304893682163, 3.1962433183468177],
      "statistic": 2.5110505394357143
    },
    "sign_one_sided_p": 0.011542335684746814,
    "wilcoxon_one_sided_p": 0.010346327426556941,
    "bootstrap_ci_pp": [0.3914141414141413, 3.183080808080808],
    "missing": {
      "baseline": {
        "authored": {
          "low": {},
          "medium": {
            "transport_error": 1
          },
          "off": {
            "transport_error": 36
          }
        },
        "public": {
          "low": {},
          "medium": {},
          "off": {
            "transport_error": 4
          }
        }
      },
      "v2": {
        "authored": {
          "low": {
            "transport_error": 1
          },
          "medium": {
            "transport_error": 1
          },
          "off": {
            "transport_error": 35
          }
        },
        "public": {
          "low": {},
          "medium": {},
          "off": {
            "transport_error": 5
          }
        }
      }
    },
    "grader_failures": {
      "baseline": 35,
      "v2": 10
    },
    "effort": {
      "low": {
        "tasks": 359,
        "pairs": 1435,
        "excluded": 1,
        "baseline_correct": 855,
        "v2_correct": 845,
        "difference_pp": -0.6963788300835655
      },
      "medium": {
        "tasks": 359,
        "pairs": 1434,
        "excluded": 2,
        "baseline_correct": 978,
        "v2_correct": 1017,
        "difference_pp": 2.715877437325905
      },
      "off": {
        "tasks": 359,
        "pairs": 1365,
        "excluded": 71,
        "baseline_correct": 226,
        "v2_correct": 272,
        "difference_pp": 3.528319405756731
      }
    },
    "repetition": {
      "0": {
        "tasks": 359,
        "pairs": 1060,
        "excluded": 17,
        "baseline_correct": 513,
        "v2_correct": 529,
        "difference_pp": 1.532033426183844
      },
      "1": {
        "tasks": 359,
        "pairs": 1057,
        "excluded": 20,
        "baseline_correct": 509,
        "v2_correct": 529,
        "difference_pp": 1.9962859795728876
      },
      "2": {
        "tasks": 359,
        "pairs": 1055,
        "excluded": 22,
        "baseline_correct": 524,
        "v2_correct": 534,
        "difference_pp": 1.021355617455896
      },
      "3": {
        "tasks": 359,
        "pairs": 1062,
        "excluded": 15,
        "baseline_correct": 513,
        "v2_correct": 542,
        "difference_pp": 2.739090064995357
      }
    },
    "source": {
      "basic-gates": {
        "tasks": 50,
        "pairs": 587,
        "excluded": 13,
        "baseline_correct": 327,
        "v2_correct": 328,
        "difference_pp": 0.1969696969696969
      },
      "multi-qubit-gates": {
        "tasks": 32,
        "pairs": 380,
        "excluded": 4,
        "baseline_correct": 204,
        "v2_correct": 205,
        "difference_pp": 0.3077651515151515
      },
      "preparing-states": {
        "tasks": 57,
        "pairs": 664,
        "excluded": 20,
        "baseline_correct": 323,
        "v2_correct": 343,
        "difference_pp": 3.1552365762892083
      },
      "qcircuit-bench": {
        "tasks": 6,
        "pairs": 71,
        "excluded": 1,
        "baseline_correct": 27,
        "v2_correct": 28,
        "difference_pp": 1.3888888888888888
      },
      "qcircuit-eval": {
        "tasks": 3,
        "pairs": 36,
        "excluded": 0,
        "baseline_correct": 28,
        "v2_correct": 27,
        "difference_pp": -2.7777777777777777
      },
      "qft": {
        "tasks": 41,
        "pairs": 483,
        "excluded": 9,
        "baseline_correct": 169,
        "v2_correct": 203,
        "difference_pp": 7.062084257206208
      },
      "qiskit-humaneval": {
        "tasks": 12,
        "pairs": 139,
        "excluded": 5,
        "baseline_correct": 75,
        "v2_correct": 70,
        "difference_pp": -3.6111111111111116
      },
      "quanbench": {
        "tasks": 2,
        "pairs": 24,
        "excluded": 0,
        "baseline_correct": 15,
        "v2_correct": 15,
        "difference_pp": 0.0
      },
      "quantum-katas-current": {
        "tasks": 33,
        "pairs": 393,
        "excluded": 3,
        "baseline_correct": 175,
        "v2_correct": 196,
        "difference_pp": 5.303030303030303
      },
      "quantum-katas-legacy": {
        "tasks": 32,
        "pairs": 384,
        "excluded": 0,
        "baseline_correct": 209,
        "v2_correct": 205,
        "difference_pp": -1.0416666666666665
      },
      "reversible-computation": {
        "tasks": 40,
        "pairs": 477,
        "excluded": 3,
        "baseline_correct": 210,
        "v2_correct": 212,
        "difference_pp": 0.43560606060606044
      },
      "single-qubit-gates": {
        "tasks": 28,
        "pairs": 329,
        "excluded": 7,
        "baseline_correct": 187,
        "v2_correct": 184,
        "difference_pp": -0.9469696969696965
      },
      "superposition": {
        "tasks": 23,
        "pairs": 267,
        "excluded": 9,
        "baseline_correct": 110,
        "v2_correct": 118,
        "difference_pp": 2.8326745718050073
      }
    },
    "category": {
      "basic-gates": {
        "tasks": 54,
        "pairs": 635,
        "excluded": 13,
        "baseline_correct": 359,
        "v2_correct": 359,
        "difference_pp": 0.028058361391694646
      },
      "multi-qubit-gates": {
        "tasks": 46,
        "pairs": 542,
        "excluded": 10,
        "baseline_correct": 270,
        "v2_correct": 268,
        "difference_pp": -0.3491436100131751
      },
      "preparing-states": {
        "tasks": 65,
        "pairs": 760,
        "excluded": 20,
        "baseline_correct": 402,
        "v2_correct": 426,
        "difference_pp": 3.2797202797202796
      },
      "qft": {
        "tasks": 43,
        "pairs": 507,
        "excluded": 9,
        "baseline_correct": 187,
        "v2_correct": 220,
        "difference_pp": 6.5398167723749125
      },
      "reversible-computation": {
        "tasks": 96,
        "pairs": 1147,
        "excluded": 5,
        "baseline_correct": 509,
        "v2_correct": 524,
        "difference_pp": 1.3020833333333335
      },
      "single-qubit-gates": {
        "tasks": 29,
        "pairs": 341,
        "excluded": 7,
        "baseline_correct": 197,
        "v2_correct": 194,
        "difference_pp": -0.9143155694879829
      },
      "superposition": {
        "tasks": 26,
        "pairs": 302,
        "excluded": 10,
        "baseline_correct": 135,
        "v2_correct": 143,
        "difference_pp": 2.5058275058275057
      }
    },
    "origin": {
      "authored": {
        "tasks": 271,
        "pairs": 3187,
        "excluded": 65,
        "baseline_correct": 1530,
        "v2_correct": 1593,
        "difference_pp": 2.0116292072011626
      },
      "public": {
        "tasks": 88,
        "pairs": 1047,
        "excluded": 9,
        "baseline_correct": 529,
        "v2_correct": 541,
        "difference_pp": 1.1174242424242424
      }
    },
    "mixed": {
      "registered": {
        "converged": true,
        "warnings": [],
        "effects": {
          "Intercept": {
            "log_or": 0.6009931950601575,
            "or": 1.8239294187818595,
            "interval": [1.7129291099448765, 1.942122709797949]
          },
          "C(effort)[T.medium]": {
            "log_or": 0.7886702921424287,
            "or": 2.2004684997894253,
            "interval": [1.9824091587090134, 2.442513745103345]
          },
          "C(effort)[T.off]": {
            "log_or": -3.384356447814319,
            "or": 0.03389945139332905,
            "interval": [0.029680427029857834, 0.03871820319878271]
          },
          "C(rep)[T.1]": {
            "log_or": -0.009506158343883957,
            "or": 0.9905388823450493,
            "interval": [0.8736699617436237, 1.1230411029345893]
          },
          "C(rep)[T.2]": {
            "log_or": 0.06557307427868048,
            "or": 1.0677707610408587,
            "interval": [0.9415225143684138, 1.2109475670888148]
          },
          "C(rep)[T.3]": {
            "log_or": 0.045886230087560057,
            "or": 1.0469552921690801,
            "interval": [0.9235569427843672, 1.1868411497143232]
          },
          "treated": {
            "log_or": 0.15574550393403389,
            "or": 1.1685287792675862,
            "interval": [1.0690872475393354, 1.2772199005454468]
          }
        },
        "task_sd": 2.4780107810461858
      },
      "exploratory_source_interaction": {
        "converged": true,
        "warnings": [],
        "effects": {
          "Intercept": {
            "log_or": 0.480325041882028,
            "or": 1.616599779438258,
            "interval": [1.5181916212564532, 1.7213866881421616]
          },
          "C(group)[T.public]": {
            "log_or": 0.5098899689655761,
            "or": 1.6651079713134171,
            "interval": [1.4583239736778943, 1.901213040569458]
          },
          "C(effort)[T.medium]": {
            "log_or": 0.7883969689580552,
            "or": 2.1998671429180807,
            "interval": [1.981899028894543, 2.441807264616236]
          },
          "C(effort)[T.off]": {
            "log_or": -3.3869323383911505,
            "or": 0.0338122424844493,
            "interval": [0.029597640828168698, 0.038626988835513076]
          },
          "C(rep)[T.1]": {
            "log_or": -0.009636717777144624,
            "or": 0.9904095665918271,
            "interval": [0.8735252666123622, 1.1229338716219441]
          },
          "C(rep)[T.2]": {
            "log_or": 0.06544242509990719,
            "or": 1.0676312667804142,
            "interval": [0.9413693601896729, 1.210828151000677]
          },
          "C(rep)[T.3]": {
            "log_or": 0.04579055403001029,
            "or": 1.0468551284060077,
            "interval": [0.9234375880325876, 1.1867674373151953]
          },
          "treated": {
            "log_or": 0.16824733476348108,
            "or": 1.183229228180371,
            "interval": [1.0825000723982907, 1.2933314667762852]
          },
          "treated:C(group)[T.public]": {
            "log_or": -0.055669178345744245,
            "or": 0.9458519924585055,
            "interval": [0.7841346142798307, 1.1409214379081853]
          }
        },
        "task_sd": 2.4759265907776373
      }
    },
    "sensitivity": {
      "both_wrong": {
        "tasks": 360,
        "pairs": 4320,
        "excluded": 0,
        "baseline_correct": 2062,
        "v2_correct": 2139,
        "difference_pp": 1.7824074074074074
      },
      "favours_baseline": {
        "tasks": 360,
        "pairs": 4320,
        "excluded": 0,
        "baseline_correct": 2103,
        "v2_correct": 2139,
        "difference_pp": 0.8333333333333331
      },
      "favours_v2": {
        "tasks": 360,
        "pairs": 4320,
        "excluded": 0,
        "baseline_correct": 2062,
        "v2_correct": 2181,
        "difference_pp": 2.7546296296296293
      },
      "without_grader_failures": {
        "tasks": 358,
        "pairs": 4182,
        "excluded": 73,
        "baseline_correct": 2056,
        "v2_correct": 2123,
        "difference_pp": 1.584983917386152
      }
    },
    "decision": "主仮説を支持",
    "effort_degradation_exceeds_5pp": {
      "low": false,
      "medium": false,
      "off": false
    }
  },
  "secondary": {
    "estimate": {
      "tasks": 190,
      "pairs": 2232,
      "excluded": 48,
      "baseline_correct": 922,
      "v2_correct": 1013,
      "difference_pp": 3.975279106858054
    },
    "t": {
      "degrees_of_freedom": 189,
      "one_sided_p": 7.718693858341503e-6,
      "two_sided_ci_pp": [2.208159228652344, 5.742398985063764],
      "statistic": 4.437512191977587
    },
    "sign_one_sided_p": 5.773726372242649e-5,
    "wilcoxon_one_sided_p": 2.516374903372693e-5,
    "bootstrap_ci_pp": [2.248803827751196, 5.725677830940989],
    "missing": {
      "baseline": {
        "secondary": {
          "low": {
            "transport_error": 1
          },
          "medium": {},
          "off": {
            "transport_error": 31
          }
        }
      },
      "v2": {
        "secondary": {
          "low": {},
          "medium": {
            "transport_error": 1
          },
          "off": {
            "transport_error": 24
          }
        }
      }
    },
    "grader_failures": {
      "baseline": 6,
      "v2": 3
    },
    "effort": {
      "low": {
        "tasks": 190,
        "pairs": 759,
        "excluded": 1,
        "baseline_correct": 389,
        "v2_correct": 428,
        "difference_pp": 5.131578947368421
      },
      "medium": {
        "tasks": 190,
        "pairs": 759,
        "excluded": 1,
        "baseline_correct": 485,
        "v2_correct": 489,
        "difference_pp": 0.43859649122807026
      },
      "off": {
        "tasks": 190,
        "pairs": 714,
        "excluded": 46,
        "baseline_correct": 48,
        "v2_correct": 96,
        "difference_pp": 6.359649122807016
      }
    },
    "repetition": {
      "0": {
        "tasks": 190,
        "pairs": 554,
        "excluded": 16,
        "baseline_correct": 231,
        "v2_correct": 252,
        "difference_pp": 3.684210526315789
      },
      "1": {
        "tasks": 190,
        "pairs": 557,
        "excluded": 13,
        "baseline_correct": 222,
        "v2_correct": 252,
        "difference_pp": 5.614035087719298
      },
      "2": {
        "tasks": 190,
        "pairs": 560,
        "excluded": 10,
        "baseline_correct": 222,
        "v2_correct": 253,
        "difference_pp": 5.263157894736842
      },
      "3": {
        "tasks": 190,
        "pairs": 561,
        "excluded": 9,
        "baseline_correct": 247,
        "v2_correct": 256,
        "difference_pp": 1.5789473684210527
      }
    },
    "source": {
      "clifford": {
        "tasks": 99,
        "pairs": 1158,
        "excluded": 30,
        "baseline_correct": 397,
        "v2_correct": 430,
        "difference_pp": 2.739516375880012
      },
      "universal": {
        "tasks": 91,
        "pairs": 1074,
        "excluded": 18,
        "baseline_correct": 525,
        "v2_correct": 583,
        "difference_pp": 5.319680319680319
      }
    },
    "category": {
      "clifford": {
        "tasks": 99,
        "pairs": 1158,
        "excluded": 30,
        "baseline_correct": 397,
        "v2_correct": 430,
        "difference_pp": 2.739516375880012
      },
      "universal": {
        "tasks": 91,
        "pairs": 1074,
        "excluded": 18,
        "baseline_correct": 525,
        "v2_correct": 583,
        "difference_pp": 5.319680319680319
      }
    },
    "origin": {
      "secondary": {
        "tasks": 190,
        "pairs": 2232,
        "excluded": 48,
        "baseline_correct": 922,
        "v2_correct": 1013,
        "difference_pp": 3.975279106858054
      }
    },
    "mixed": {
      "registered": {
        "converged": true,
        "warnings": [],
        "effects": {
          "Intercept": {
            "log_or": -0.07669555634924322,
            "or": 0.9261717778065648,
            "interval": [0.8458259838807763, 1.0141496931433636]
          },
          "C(effort)[T.medium]": {
            "log_or": 0.8197890962106933,
            "or": 2.27002103100588,
            "interval": [1.960884139375393, 2.6278939064958724]
          },
          "C(effort)[T.off]": {
            "log_or": -4.047103177383129,
            "or": 0.017472917339662847,
            "interval": [0.014075372010034887, 0.021690569893358994]
          },
          "C(rep)[T.1]": {
            "log_or": -0.06160025075971176,
            "or": 0.9402586793674378,
            "interval": [0.784578983152351, 1.1268290422127258]
          },
          "C(rep)[T.2]": {
            "log_or": -0.0678572592981078,
            "or": 0.9343938400911506,
            "interval": [0.7796540372805643, 1.1198452219212944]
          },
          "C(rep)[T.3]": {
            "log_or": 0.1833443547529104,
            "or": 1.2012279854341936,
            "interval": [1.0011723601907625, 1.4412589983160873]
          },
          "treated": {
            "log_or": 0.3931382327611883,
            "or": 1.4816231840380394,
            "interval": [1.3025499662069624, 1.6853152020505453]
          }
        },
        "task_sd": 2.587001174329841
      }
    },
    "sensitivity": {
      "both_wrong": {
        "tasks": 192,
        "pairs": 2304,
        "excluded": 0,
        "baseline_correct": 922,
        "v2_correct": 1015,
        "difference_pp": 4.036458333333334
      },
      "favours_baseline": {
        "tasks": 192,
        "pairs": 2304,
        "excluded": 0,
        "baseline_correct": 954,
        "v2_correct": 1015,
        "difference_pp": 2.647569444444444
      },
      "favours_v2": {
        "tasks": 192,
        "pairs": 2304,
        "excluded": 0,
        "baseline_correct": 922,
        "v2_correct": 1040,
        "difference_pp": 5.121527777777777
      },
      "without_grader_failures": {
        "tasks": 190,
        "pairs": 2223,
        "excluded": 48,
        "baseline_correct": 922,
        "v2_correct": 1011,
        "difference_pp": 3.86762360446571
      }
    },
    "strata": {
      "equal_strata_pp": 4.127209595959595,
      "population_weighted_pp": 4.202963072281254,
      "observed_strata": 40,
      "planned_strata": 40
    }
  },
  "usage": {
    "baseline": {
      "results": 6624,
      "cells_with_check": 0,
      "checks": {},
      "modelRequests": {
        "total": 6624,
        "mean": 1.0
      },
      "toolAttempts": {
        "total": 0,
        "mean": 0.0
      },
      "elapsedMs": {
        "total": 89747117,
        "mean": 13548.779740338165
      },
      "input_tokens": {
        "n": 6496,
        "total": 6272648
      },
      "output_tokens": {
        "n": 6496,
        "total": 3168195
      },
      "cacheRead_tokens": {
        "n": 6496,
        "total": 16384
      },
      "cacheWrite_tokens": {
        "n": 6496,
        "total": 0
      },
      "fallback_after_infra": 0
    },
    "v2": {
      "results": 6624,
      "cells_with_check": 4577,
      "checks": {
        "match": 4014,
        "mismatch": 3099,
        "error": 3343,
        "help": 144,
        "incomplete": 3
      },
      "modelRequests": {
        "total": 124036,
        "mean": 18.72524154589372
      },
      "toolAttempts": {
        "total": 112109,
        "mean": 16.924667874396135
      },
      "elapsedMs": {
        "total": 429035063,
        "mean": 64769.786080917875
      },
      "input_tokens": {
        "n": 6521,
        "total": 97218075
      },
      "output_tokens": {
        "n": 6521,
        "total": 9950710
      },
      "cacheRead_tokens": {
        "n": 6521,
        "total": 393818880
      },
      "cacheWrite_tokens": {
        "n": 6521,
        "total": 0
      },
      "fallback_after_infra": 5
    }
  },
  "versions": {
    "python": "3.13.15",
    "numpy": "2.5.5",
    "pandas": "2.3.3",
    "scipy": "1.16.3",
    "statsmodels": "0.14.5"
  }
}
```
