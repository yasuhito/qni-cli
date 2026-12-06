---
id: "confirmatory-authored/qft/031"
title: "周波数テーパーと残差の二出力"
qubits: 5
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "CRy(angle, control, target)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "impulse-00"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|00001>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06249999999999999, "imaginary": -0.4203040186420995}}
            - {"basis": "|00011>", "amplitude": {"real": -0.2142691305834544, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.161482081897741}}
            - {"basis": "|00101>", "amplitude": {"real": -0.04455280616090405, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.0625, "imaginary": -0.09654287304304264}}
            - {"basis": "|00111>", "amplitude": {"real": -0.020386402693794218, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.0625000000000003, "imaginary": -0.06372444738801986}}
            - {"basis": "|01001>", "amplitude": {"real": -0.012432022961228808, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000006, "imaginary": -0.04234968521185782}}
            - {"basis": "|01011>", "amplitude": {"real": -0.008942739214933522, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000017, "imaginary": -0.02618305686119167}}
            - {"basis": "|01101>", "amplitude": {"real": -0.007223889135732953, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999993, "imaginary": -0.012557440217640926}}
            - {"basis": "|01111>", "amplitude": {"real": -0.006401727507817949, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|10001>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.012557440217641096}}
            - {"basis": "|10011>", "amplitude": {"real": -0.006401727507818129, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.062499999999999806, "imaginary": 0.02618305686119194}}
            - {"basis": "|10101>", "amplitude": {"real": -0.007223889135732853, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.0624999999999994, "imaginary": 0.042349685211858085}}
            - {"basis": "|10111>", "amplitude": {"real": -0.008942739214933534, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000011, "imaginary": 0.06372444738801984}}
            - {"basis": "|11001>", "amplitude": {"real": -0.012432022961229115, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999957, "imaginary": 0.09654287304304265}}
            - {"basis": "|11011>", "amplitude": {"real": -0.0203864026937941, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06249999999999961, "imaginary": 0.16148208189774113}}
            - {"basis": "|11101>", "amplitude": {"real": -0.044552806160903825, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.062499999999998904, "imaginary": 0.42030401864209926}}
            - {"basis": "|11111>", "amplitude": {"real": -0.21426913058345368, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|00000>\""
  - id: "impulse-01"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0.4203040186420995}}
            - {"basis": "|00001>", "amplitude": {"real": -0.2142691305834544, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|00011>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999999, "imaginary": -0.4203040186420995}}
            - {"basis": "|00101>", "amplitude": {"real": -0.2142691305834544, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.062499999999999944, "imaginary": -0.16148208189774088}}
            - {"basis": "|00111>", "amplitude": {"real": -0.044552806160904054, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000014, "imaginary": -0.09654287304304279}}
            - {"basis": "|01001>", "amplitude": {"real": -0.020386402693794162, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06249999999999983, "imaginary": -0.06372444738801991}}
            - {"basis": "|01011>", "amplitude": {"real": -0.012432022961228568, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06249999999999996, "imaginary": -0.04234968521185813}}
            - {"basis": "|01101>", "amplitude": {"real": -0.008942739214933493, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.062499999999999806, "imaginary": -0.0261830568611919}}
            - {"basis": "|01111>", "amplitude": {"real": -0.007223889135733005, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000006, "imaginary": -0.0125574402176407}}
            - {"basis": "|10001>", "amplitude": {"real": -0.006401727507818143, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|10011>", "amplitude": {"real": -0.006155712709822783, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000012, "imaginary": 0.012557440217640874}}
            - {"basis": "|10101>", "amplitude": {"real": -0.0064017275078182, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06249999999999968, "imaginary": 0.026183056861191885}}
            - {"basis": "|10111>", "amplitude": {"real": -0.007223889135732667, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.062499999999999986, "imaginary": 0.042349685211857446}}
            - {"basis": "|11001>", "amplitude": {"real": -0.008942739214933283, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999965, "imaginary": 0.06372444738801994}}
            - {"basis": "|11011>", "amplitude": {"real": -0.012432022961228617, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06249999999999978, "imaginary": 0.09654287304304321}}
            - {"basis": "|11101>", "amplitude": {"real": -0.02038640269379407, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999986, "imaginary": 0.1614820818977411}}
            - {"basis": "|11111>", "amplitude": {"real": -0.04455280616090457, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|00010>\""
  - id: "impulse-02"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.161482081897741}}
            - {"basis": "|00001>", "amplitude": {"real": -0.04455280616090405, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0.4203040186420995}}
            - {"basis": "|00011>", "amplitude": {"real": -0.2142691305834544, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|00101>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000001, "imaginary": -0.4203040186420993}}
            - {"basis": "|00111>", "amplitude": {"real": -0.21426913058345437, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.0625, "imaginary": -0.161482081897741}}
            - {"basis": "|01001>", "amplitude": {"real": -0.04455280616090405, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.062499999999999944, "imaginary": -0.09654287304304249}}
            - {"basis": "|01011>", "amplitude": {"real": -0.020386402693793975, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.062499999999999806, "imaginary": -0.06372444738801991}}
            - {"basis": "|01101>", "amplitude": {"real": -0.012432022961228313, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.062499999999999625, "imaginary": -0.04234968521185797}}
            - {"basis": "|01111>", "amplitude": {"real": -0.008942739214933087, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.062499999999999986, "imaginary": -0.026183056861191517}}
            - {"basis": "|10001>", "amplitude": {"real": -0.007223889135732631, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06249999999999998, "imaginary": -0.012557440217640603}}
            - {"basis": "|10011>", "amplitude": {"real": -0.006401727507817997, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|10101>", "amplitude": {"real": -0.0061557127098227915, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.062499999999999986, "imaginary": 0.01255744021764131}}
            - {"basis": "|10111>", "amplitude": {"real": -0.006401727507817916, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.062499999999999695, "imaginary": 0.026183056861191698}}
            - {"basis": "|11001>", "amplitude": {"real": -0.007223889135732453, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.0624999999999998, "imaginary": 0.04234968521185804}}
            - {"basis": "|11011>", "amplitude": {"real": -0.008942739214933298, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000029, "imaginary": 0.06372444738802051}}
            - {"basis": "|11101>", "amplitude": {"real": -0.012432022961228598, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06250000000000012, "imaginary": 0.09654287304304263}}
            - {"basis": "|11111>", "amplitude": {"real": -0.020386402693793906, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|00100>\""
  - id: "impulse-03"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.0625, "imaginary": 0.09654287304304264}}
            - {"basis": "|00001>", "amplitude": {"real": -0.020386402693794218, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999944, "imaginary": 0.16148208189774088}}
            - {"basis": "|00011>", "amplitude": {"real": -0.04455280616090404, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.062499999999999986, "imaginary": 0.4203040186420994}}
            - {"basis": "|00101>", "amplitude": {"real": -0.21426913058345437, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|00111>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.42030401864209954}}
            - {"basis": "|01001>", "amplitude": {"real": -0.21426913058345443, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000026, "imaginary": -0.16148208189774085}}
            - {"basis": "|01011>", "amplitude": {"real": -0.04455280616090435, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06249999999999999, "imaginary": -0.09654287304304263}}
            - {"basis": "|01101>", "amplitude": {"real": -0.020386402693794207, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999993, "imaginary": -0.06372444738801955}}
            - {"basis": "|01111>", "amplitude": {"real": -0.012432022961228808, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000025, "imaginary": -0.04234968521185735}}
            - {"basis": "|10001>", "amplitude": {"real": -0.008942739214933403, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000028, "imaginary": -0.026183056861191364}}
            - {"basis": "|10011>", "amplitude": {"real": -0.007223889135732664, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06249999999999982, "imaginary": -0.012557440217640815}}
            - {"basis": "|10101>", "amplitude": {"real": -0.006401727507818002, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0}}
            - {"basis": "|10111>", "amplitude": {"real": -0.006155712709822797, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06249999999999988, "imaginary": 0.012557440217641016}}
            - {"basis": "|11001>", "amplitude": {"real": -0.006401727507818172, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999986, "imaginary": 0.026183056861192294}}
            - {"basis": "|11011>", "amplitude": {"real": -0.007223889135732707, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000056, "imaginary": 0.042349685211857994}}
            - {"basis": "|11101>", "amplitude": {"real": -0.008942739214934197, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.062499999999999695, "imaginary": 0.06372444738801988}}
            - {"basis": "|11111>", "amplitude": {"real": -0.01243202296122859, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|00110>\""
  - id: "impulse-04"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.0625000000000003, "imaginary": 0.06372444738801986}}
            - {"basis": "|00001>", "amplitude": {"real": -0.012432022961228808, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06250000000000014, "imaginary": 0.09654287304304279}}
            - {"basis": "|00011>", "amplitude": {"real": -0.020386402693794162, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.0625, "imaginary": 0.161482081897741}}
            - {"basis": "|00101>", "amplitude": {"real": -0.04455280616090405, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.42030401864209954}}
            - {"basis": "|00111>", "amplitude": {"real": -0.21426913058345443, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|01001>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000017, "imaginary": -0.4203040186420995}}
            - {"basis": "|01011>", "amplitude": {"real": -0.21426913058345434, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.062499999999999896, "imaginary": -0.16148208189774083}}
            - {"basis": "|01101>", "amplitude": {"real": -0.044552806160904034, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.09654287304304228}}
            - {"basis": "|01111>", "amplitude": {"real": -0.020386402693794162, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.0625000000000003, "imaginary": -0.06372444738801986}}
            - {"basis": "|10001>", "amplitude": {"real": -0.012432022961228808, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000026, "imaginary": -0.04234968521185812}}
            - {"basis": "|10011>", "amplitude": {"real": -0.008942739214933857, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.0625000000000002, "imaginary": -0.0261830568611916}}
            - {"basis": "|10101>", "amplitude": {"real": -0.007223889135732834, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.012557440217640398}}
            - {"basis": "|10111>", "amplitude": {"real": -0.006401727507818181, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|11001>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000006, "imaginary": 0.012557440217641054}}
            - {"basis": "|11011>", "amplitude": {"real": -0.006401727507818582, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000044, "imaginary": 0.026183056861191253}}
            - {"basis": "|11101>", "amplitude": {"real": -0.007223889135732336, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999993, "imaginary": 0.04234968521185751}}
            - {"basis": "|11111>", "amplitude": {"real": -0.008942739214933496, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|01000>\""
  - id: "impulse-05"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000006, "imaginary": 0.04234968521185782}}
            - {"basis": "|00001>", "amplitude": {"real": -0.008942739214933522, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06249999999999983, "imaginary": 0.06372444738801991}}
            - {"basis": "|00011>", "amplitude": {"real": -0.01243202296122857, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999995, "imaginary": 0.09654287304304249}}
            - {"basis": "|00101>", "amplitude": {"real": -0.02038640269379396, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000026, "imaginary": 0.16148208189774085}}
            - {"basis": "|00111>", "amplitude": {"real": -0.044552806160904374, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000017, "imaginary": 0.4203040186420995}}
            - {"basis": "|01001>", "amplitude": {"real": -0.21426913058345434, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|01011>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06249999999999985, "imaginary": -0.4203040186420992}}
            - {"basis": "|01101>", "amplitude": {"real": -0.2142691305834544, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.0624999999999999, "imaginary": -0.16148208189774094}}
            - {"basis": "|01111>", "amplitude": {"real": -0.044552806160904, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000032, "imaginary": -0.09654287304304314}}
            - {"basis": "|10001>", "amplitude": {"real": -0.02038640269379434, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000017, "imaginary": -0.06372444738802005}}
            - {"basis": "|10011>", "amplitude": {"real": -0.012432022961228407, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000006, "imaginary": -0.042349685211857835}}
            - {"basis": "|10101>", "amplitude": {"real": -0.008942739214933541, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000022, "imaginary": -0.02618305686119158}}
            - {"basis": "|10111>", "amplitude": {"real": -0.007223889135732943, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000024, "imaginary": -0.012557440217640627}}
            - {"basis": "|11001>", "amplitude": {"real": -0.006401727507818013, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|11011>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000008, "imaginary": 0.01255744021764061}}
            - {"basis": "|11101>", "amplitude": {"real": -0.0064017275078182695, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999981, "imaginary": 0.026183056861191302}}
            - {"basis": "|11111>", "amplitude": {"real": -0.0072238891357328545, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|01010>\""
  - id: "impulse-06"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000017, "imaginary": 0.02618305686119167}}
            - {"basis": "|00001>", "amplitude": {"real": -0.007223889135732953, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06249999999999997, "imaginary": 0.04234968521185812}}
            - {"basis": "|00011>", "amplitude": {"real": -0.008942739214933484, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999981, "imaginary": 0.06372444738801991}}
            - {"basis": "|00101>", "amplitude": {"real": -0.012432022961228301, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.0625, "imaginary": 0.09654287304304268}}
            - {"basis": "|00111>", "amplitude": {"real": -0.020386402693794242, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.062499999999999896, "imaginary": 0.16148208189774083}}
            - {"basis": "|01001>", "amplitude": {"real": -0.044552806160904034, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06249999999999983, "imaginary": 0.4203040186420992}}
            - {"basis": "|01011>", "amplitude": {"real": -0.21426913058345445, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|01101>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.42030401864209954}}
            - {"basis": "|01111>", "amplitude": {"real": -0.21426913058345434, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000011, "imaginary": -0.16148208189774116}}
            - {"basis": "|10001>", "amplitude": {"real": -0.04455280616090403, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000017, "imaginary": -0.09654287304304274}}
            - {"basis": "|10011>", "amplitude": {"real": -0.020386402693794055, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.062499999999999875, "imaginary": -0.06372444738801993}}
            - {"basis": "|10101>", "amplitude": {"real": -0.01243202296122884, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000053, "imaginary": -0.04234968521185746}}
            - {"basis": "|10111>", "amplitude": {"real": -0.008942739214933252, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000017, "imaginary": -0.026183056861191677}}
            - {"basis": "|11001>", "amplitude": {"real": -0.007223889135732948, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999988, "imaginary": -0.012557440217640659}}
            - {"basis": "|11011>", "amplitude": {"real": -0.006401727507817669, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|11101>", "amplitude": {"real": -0.006155712709822772, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999947, "imaginary": 0.012557440217641061}}
            - {"basis": "|11111>", "amplitude": {"real": -0.0064017275078173015, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|01100>\""
  - id: "impulse-07"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06249999999999993, "imaginary": 0.012557440217640926}}
            - {"basis": "|00001>", "amplitude": {"real": -0.006401727507817949, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999806, "imaginary": 0.026183056861191885}}
            - {"basis": "|00011>", "amplitude": {"real": -0.007223889135733005, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999961, "imaginary": 0.042349685211857974}}
            - {"basis": "|00101>", "amplitude": {"real": -0.008942739214933087, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06249999999999993, "imaginary": 0.06372444738801955}}
            - {"basis": "|00111>", "amplitude": {"real": -0.012432022961228816, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.09654287304304228}}
            - {"basis": "|01001>", "amplitude": {"real": -0.020386402693794162, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06249999999999991, "imaginary": 0.16148208189774094}}
            - {"basis": "|01011>", "amplitude": {"real": -0.044552806160903985, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.42030401864209954}}
            - {"basis": "|01101>", "amplitude": {"real": -0.21426913058345434, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|01111>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000008, "imaginary": -0.4203040186420995}}
            - {"basis": "|10001>", "amplitude": {"real": -0.21426913058345456, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.0625, "imaginary": -0.1614820818977411}}
            - {"basis": "|10011>", "amplitude": {"real": -0.044552806160904006, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06249999999999993, "imaginary": -0.0965428730430426}}
            - {"basis": "|10101>", "amplitude": {"real": -0.020386402693793767, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000064, "imaginary": -0.0637244473880201}}
            - {"basis": "|10111>", "amplitude": {"real": -0.012432022961228795, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000026, "imaginary": -0.04234968521185827}}
            - {"basis": "|11001>", "amplitude": {"real": -0.008942739214933944, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000044, "imaginary": -0.026183056861190948}}
            - {"basis": "|11011>", "amplitude": {"real": -0.007223889135732775, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06249999999999993, "imaginary": -0.012557440217640919}}
            - {"basis": "|11101>", "amplitude": {"real": -0.006401727507817945, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|11111>", "amplitude": {"real": -0.006155712709822793, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|01110>\""
  - id: "impulse-08"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|00001>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06250000000000006, "imaginary": 0.0125574402176407}}
            - {"basis": "|00011>", "amplitude": {"real": -0.006401727507818143, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.062499999999999986, "imaginary": 0.026183056861191517}}
            - {"basis": "|00101>", "amplitude": {"real": -0.007223889135732631, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000025, "imaginary": 0.04234968521185735}}
            - {"basis": "|00111>", "amplitude": {"real": -0.008942739214933403, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.0625000000000003, "imaginary": 0.06372444738801986}}
            - {"basis": "|01001>", "amplitude": {"real": -0.012432022961228808, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000032, "imaginary": 0.09654287304304314}}
            - {"basis": "|01011>", "amplitude": {"real": -0.02038640269379434, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000011, "imaginary": 0.16148208189774116}}
            - {"basis": "|01101>", "amplitude": {"real": -0.04455280616090403, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000008, "imaginary": 0.4203040186420995}}
            - {"basis": "|01111>", "amplitude": {"real": -0.21426913058345456, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|10001>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06249999999999995, "imaginary": -0.4203040186420994}}
            - {"basis": "|10011>", "amplitude": {"real": -0.21426913058345423, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000044, "imaginary": -0.16148208189774055}}
            - {"basis": "|10101>", "amplitude": {"real": -0.04455280616090473, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000021, "imaginary": -0.0965428730430425}}
            - {"basis": "|10111>", "amplitude": {"real": -0.02038640269379412, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.062499999999999306, "imaginary": -0.06372444738801998}}
            - {"basis": "|11001>", "amplitude": {"real": -0.012432022961227793, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999996, "imaginary": -0.042349685211858015}}
            - {"basis": "|11011>", "amplitude": {"real": -0.008942739214933555, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06249999999999957, "imaginary": -0.02618305686119228}}
            - {"basis": "|11101>", "amplitude": {"real": -0.00722388913573337, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06250000000000058, "imaginary": -0.012557440217640607}}
            - {"basis": "|11111>", "amplitude": {"real": -0.006401727507818724, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|10000>\""
  - id: "impulse-09"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000003, "imaginary": -0.012557440217641096}}
            - {"basis": "|00001>", "amplitude": {"real": -0.006401727507818129, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|00011>", "amplitude": {"real": -0.00615571270982279, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999998, "imaginary": 0.012557440217640603}}
            - {"basis": "|00101>", "amplitude": {"real": -0.006401727507818009, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000029, "imaginary": 0.026183056861191364}}
            - {"basis": "|00111>", "amplitude": {"real": -0.00722388913573266, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000026, "imaginary": 0.04234968521185812}}
            - {"basis": "|01001>", "amplitude": {"real": -0.008942739214933857, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000017, "imaginary": 0.06372444738802005}}
            - {"basis": "|01011>", "amplitude": {"real": -0.0124320229612284, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000015, "imaginary": 0.09654287304304277}}
            - {"basis": "|01101>", "amplitude": {"real": -0.020386402693794048, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999997, "imaginary": 0.1614820818977411}}
            - {"basis": "|01111>", "amplitude": {"real": -0.04455280616090401, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06249999999999995, "imaginary": 0.4203040186420994}}
            - {"basis": "|10001>", "amplitude": {"real": -0.21426913058345423, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|10011>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000046, "imaginary": -0.42030401864209965}}
            - {"basis": "|10101>", "amplitude": {"real": -0.2142691305834545, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000044, "imaginary": -0.16148208189774121}}
            - {"basis": "|10111>", "amplitude": {"real": -0.04455280616090432, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06249999999999985, "imaginary": -0.09654287304304252}}
            - {"basis": "|11001>", "amplitude": {"real": -0.020386402693794405, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000033, "imaginary": -0.06372444738801959}}
            - {"basis": "|11011>", "amplitude": {"real": -0.012432022961228945, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.062499999999999015, "imaginary": -0.04234968521185783}}
            - {"basis": "|11101>", "amplitude": {"real": -0.008942739214932273, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.062499999999999944, "imaginary": -0.02618305686119235}}
            - {"basis": "|11111>", "amplitude": {"real": -0.00722388913573275, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|10010>\""
  - id: "impulse-10"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.062499999999999806, "imaginary": -0.02618305686119194}}
            - {"basis": "|00001>", "amplitude": {"real": -0.007223889135732853, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06250000000000014, "imaginary": -0.012557440217640888}}
            - {"basis": "|00011>", "amplitude": {"real": -0.006401727507818191, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|00101>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06249999999999983, "imaginary": 0.012557440217640822}}
            - {"basis": "|00111>", "amplitude": {"real": -0.0064017275078179885, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.0625000000000002, "imaginary": 0.0261830568611916}}
            - {"basis": "|01001>", "amplitude": {"real": -0.007223889135732834, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000006, "imaginary": 0.04234968521185785}}
            - {"basis": "|01011>", "amplitude": {"real": -0.008942739214933534, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06249999999999989, "imaginary": 0.06372444738801993}}
            - {"basis": "|01101>", "amplitude": {"real": -0.012432022961228842, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999996, "imaginary": 0.0965428730430426}}
            - {"basis": "|01111>", "amplitude": {"real": -0.020386402693793767, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000044, "imaginary": 0.16148208189774055}}
            - {"basis": "|10001>", "amplitude": {"real": -0.04455280616090473, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000047, "imaginary": 0.42030401864209965}}
            - {"basis": "|10011>", "amplitude": {"real": -0.2142691305834545, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|10101>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06249999999999959, "imaginary": -0.4203040186420995}}
            - {"basis": "|10111>", "amplitude": {"real": -0.21426913058345406, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.062499999999999375, "imaginary": -0.16148208189774105}}
            - {"basis": "|11001>", "amplitude": {"real": -0.044552806160903353, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000039, "imaginary": -0.096542873043043}}
            - {"basis": "|11011>", "amplitude": {"real": -0.020386402693794548, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.0625, "imaginary": -0.06372444738801918}}
            - {"basis": "|11101>", "amplitude": {"real": -0.012432022961228783, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999996, "imaginary": -0.042349685211858105}}
            - {"basis": "|11111>", "amplitude": {"real": -0.008942739214933198, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|10100>\""
  - id: "impulse-11"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.0624999999999994, "imaginary": -0.042349685211858085}}
            - {"basis": "|00001>", "amplitude": {"real": -0.008942739214933534, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999674, "imaginary": -0.026183056861191892}}
            - {"basis": "|00011>", "amplitude": {"real": -0.007223889135732665, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.062499999999999986, "imaginary": -0.012557440217641304}}
            - {"basis": "|00101>", "amplitude": {"real": -0.006401727507817917, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|00111>", "amplitude": {"real": -0.006155712709822793, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.012557440217640398}}
            - {"basis": "|01001>", "amplitude": {"real": -0.006401727507818181, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000022, "imaginary": 0.026183056861191586}}
            - {"basis": "|01011>", "amplitude": {"real": -0.007223889135732957, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000054, "imaginary": 0.04234968521185746}}
            - {"basis": "|01101>", "amplitude": {"real": -0.008942739214933262, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000064, "imaginary": 0.0637244473880201}}
            - {"basis": "|01111>", "amplitude": {"real": -0.012432022961228806, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000021, "imaginary": 0.0965428730430425}}
            - {"basis": "|10001>", "amplitude": {"real": -0.02038640269379412, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000044, "imaginary": 0.16148208189774127}}
            - {"basis": "|10011>", "amplitude": {"real": -0.04455280616090432, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06249999999999959, "imaginary": 0.4203040186420995}}
            - {"basis": "|10101>", "amplitude": {"real": -0.21426913058345406, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|10111>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000008, "imaginary": -0.4203040186420988}}
            - {"basis": "|11001>", "amplitude": {"real": -0.21426913058345487, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.0624999999999996, "imaginary": -0.16148208189774071}}
            - {"basis": "|11011>", "amplitude": {"real": -0.044552806160903874, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.062499999999999785, "imaginary": -0.09654287304304207}}
            - {"basis": "|11101>", "amplitude": {"real": -0.020386402693794183, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999975, "imaginary": -0.06372444738801997}}
            - {"basis": "|11111>", "amplitude": {"real": -0.01243202296122833, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|10110>\""
  - id: "impulse-12"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06250000000000011, "imaginary": -0.06372444738801984}}
            - {"basis": "|00001>", "amplitude": {"real": -0.012432022961229115, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999986, "imaginary": -0.042349685211857446}}
            - {"basis": "|00011>", "amplitude": {"real": -0.008942739214933283, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.062499999999999695, "imaginary": -0.026183056861191698}}
            - {"basis": "|00101>", "amplitude": {"real": -0.007223889135732453, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06249999999999988, "imaginary": -0.012557440217641016}}
            - {"basis": "|00111>", "amplitude": {"real": -0.006401727507818172, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06249999999999999, "imaginary": 0}}
            - {"basis": "|01001>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000024, "imaginary": 0.012557440217640627}}
            - {"basis": "|01011>", "amplitude": {"real": -0.006401727507818013, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06250000000000017, "imaginary": 0.026183056861191677}}
            - {"basis": "|01101>", "amplitude": {"real": -0.007223889135732948, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000026, "imaginary": 0.04234968521185827}}
            - {"basis": "|01111>", "amplitude": {"real": -0.008942739214933944, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.062499999999999306, "imaginary": 0.06372444738801998}}
            - {"basis": "|10001>", "amplitude": {"real": -0.012432022961227793, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06249999999999985, "imaginary": 0.09654287304304252}}
            - {"basis": "|10011>", "amplitude": {"real": -0.020386402693794405, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.062499999999999375, "imaginary": 0.16148208189774105}}
            - {"basis": "|10101>", "amplitude": {"real": -0.044552806160903353, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06250000000000008, "imaginary": 0.4203040186420988}}
            - {"basis": "|10111>", "amplitude": {"real": -0.21426913058345487, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|11001>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000011, "imaginary": -0.4203040186421}}
            - {"basis": "|11011>", "amplitude": {"real": -0.21426913058345445, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000044, "imaginary": -0.16148208189774085}}
            - {"basis": "|11101>", "amplitude": {"real": -0.04455280616090459, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.0625000000000001, "imaginary": -0.09654287304304295}}
            - {"basis": "|11111>", "amplitude": {"real": -0.02038640269379403, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|11000>\""
  - id: "impulse-13"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06249999999999957, "imaginary": -0.09654287304304265}}
            - {"basis": "|00001>", "amplitude": {"real": -0.0203864026937941, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.06249999999999965, "imaginary": -0.06372444738801994}}
            - {"basis": "|00011>", "amplitude": {"real": -0.012432022961228618, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06249999999999982, "imaginary": -0.04234968521185804}}
            - {"basis": "|00101>", "amplitude": {"real": -0.008942739214933292, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06249999999999989, "imaginary": -0.0261830568611923}}
            - {"basis": "|00111>", "amplitude": {"real": -0.007223889135732697, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000006, "imaginary": -0.012557440217641054}}
            - {"basis": "|01001>", "amplitude": {"real": -0.006401727507818582, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|01011>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.062499999999999896, "imaginary": 0.012557440217640665}}
            - {"basis": "|01101>", "amplitude": {"real": -0.006401727507817673, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06250000000000046, "imaginary": 0.026183056861190934}}
            - {"basis": "|01111>", "amplitude": {"real": -0.007223889135732768, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06249999999999996, "imaginary": 0.042349685211858015}}
            - {"basis": "|10001>", "amplitude": {"real": -0.008942739214933555, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06250000000000033, "imaginary": 0.06372444738801959}}
            - {"basis": "|10011>", "amplitude": {"real": -0.012432022961228938, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000039, "imaginary": 0.096542873043043}}
            - {"basis": "|10101>", "amplitude": {"real": -0.020386402693794506, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06249999999999957, "imaginary": 0.1614820818977407}}
            - {"basis": "|10111>", "amplitude": {"real": -0.044552806160903916, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000011, "imaginary": 0.4203040186421}}
            - {"basis": "|11001>", "amplitude": {"real": -0.21426913058345445, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|11011>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.062499999999999986, "imaginary": -0.4203040186420991}}
            - {"basis": "|11101>", "amplitude": {"real": -0.21426913058345426, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06249999999999986, "imaginary": -0.16148208189774066}}
            - {"basis": "|11111>", "amplitude": {"real": -0.0445528061609035, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|11010>\""
  - id: "impulse-14"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.06249999999999961, "imaginary": -0.16148208189774113}}
            - {"basis": "|00001>", "amplitude": {"real": -0.044552806160903825, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999764, "imaginary": -0.09654287304304318}}
            - {"basis": "|00011>", "amplitude": {"real": -0.020386402693794083, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.0625000000000003, "imaginary": -0.0637244473880205}}
            - {"basis": "|00101>", "amplitude": {"real": -0.012432022961228605, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06250000000000054, "imaginary": -0.042349685211858}}
            - {"basis": "|00111>", "amplitude": {"real": -0.00894273921493419, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06250000000000044, "imaginary": -0.026183056861191253}}
            - {"basis": "|01001>", "amplitude": {"real": -0.007223889135732336, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.06250000000000008, "imaginary": -0.012557440217640607}}
            - {"basis": "|01011>", "amplitude": {"real": -0.006401727507818256, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.0625, "imaginary": 0}}
            - {"basis": "|01101>", "amplitude": {"real": -0.006155712709822786, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999993, "imaginary": 0.01255744021764094}}
            - {"basis": "|01111>", "amplitude": {"real": -0.006401727507817938, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06249999999999957, "imaginary": 0.02618305686119228}}
            - {"basis": "|10001>", "amplitude": {"real": -0.00722388913573337, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.062499999999999015, "imaginary": 0.04234968521185782}}
            - {"basis": "|10011>", "amplitude": {"real": -0.00894273921493228, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.06250000000000003, "imaginary": 0.06372444738801915}}
            - {"basis": "|10101>", "amplitude": {"real": -0.012432022961228797, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.06249999999999979, "imaginary": 0.09654287304304207}}
            - {"basis": "|10111>", "amplitude": {"real": -0.020386402693794183, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.06250000000000044, "imaginary": 0.16148208189774085}}
            - {"basis": "|11001>", "amplitude": {"real": -0.04455280616090459, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0.4203040186420991}}
            - {"basis": "|11011>", "amplitude": {"real": -0.21426913058345426, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|11101>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06250000000000028, "imaginary": -0.42030401864209915}}
            - {"basis": "|11111>", "amplitude": {"real": -0.21426913058345487, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|11100>\""
  - id: "impulse-15"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00000>", "amplitude": {"real": 0.062499999999998904, "imaginary": -0.42030401864209926}}
            - {"basis": "|00001>", "amplitude": {"real": -0.21426913058345368, "imaginary": 0}}
            - {"basis": "|00010>", "amplitude": {"real": 0.062499999999999875, "imaginary": -0.1614820818977411}}
            - {"basis": "|00011>", "amplitude": {"real": -0.04455280616090457, "imaginary": 0}}
            - {"basis": "|00100>", "amplitude": {"real": 0.06250000000000012, "imaginary": -0.09654287304304263}}
            - {"basis": "|00101>", "amplitude": {"real": -0.020386402693793926, "imaginary": 0}}
            - {"basis": "|00110>", "amplitude": {"real": 0.06249999999999968, "imaginary": -0.06372444738801988}}
            - {"basis": "|00111>", "amplitude": {"real": -0.012432022961228598, "imaginary": 0}}
            - {"basis": "|01000>", "amplitude": {"real": 0.06249999999999993, "imaginary": -0.04234968521185751}}
            - {"basis": "|01001>", "amplitude": {"real": -0.008942739214933496, "imaginary": 0}}
            - {"basis": "|01010>", "amplitude": {"real": 0.062499999999999806, "imaginary": -0.026183056861191295}}
            - {"basis": "|01011>", "amplitude": {"real": -0.0072238891357328475, "imaginary": 0}}
            - {"basis": "|01100>", "amplitude": {"real": 0.06249999999999946, "imaginary": -0.012557440217641061}}
            - {"basis": "|01101>", "amplitude": {"real": -0.006401727507817288, "imaginary": 0}}
            - {"basis": "|01110>", "amplitude": {"real": 0.06249999999999998, "imaginary": 0}}
            - {"basis": "|01111>", "amplitude": {"real": -0.006155712709822807, "imaginary": 0}}
            - {"basis": "|10000>", "amplitude": {"real": 0.06250000000000058, "imaginary": 0.012557440217640607}}
            - {"basis": "|10001>", "amplitude": {"real": -0.006401727507818724, "imaginary": 0}}
            - {"basis": "|10010>", "amplitude": {"real": 0.06249999999999994, "imaginary": 0.026183056861192343}}
            - {"basis": "|10011>", "amplitude": {"real": -0.0072238891357327435, "imaginary": 0}}
            - {"basis": "|10100>", "amplitude": {"real": 0.062499999999999965, "imaginary": 0.04234968521185811}}
            - {"basis": "|10101>", "amplitude": {"real": -0.008942739214933182, "imaginary": 0}}
            - {"basis": "|10110>", "amplitude": {"real": 0.062499999999999764, "imaginary": 0.06372444738801998}}
            - {"basis": "|10111>", "amplitude": {"real": -0.012432022961228317, "imaginary": 0}}
            - {"basis": "|11000>", "amplitude": {"real": 0.0625000000000001, "imaginary": 0.09654287304304295}}
            - {"basis": "|11001>", "amplitude": {"real": -0.02038640269379403, "imaginary": 0}}
            - {"basis": "|11010>", "amplitude": {"real": 0.06249999999999986, "imaginary": 0.16148208189774066}}
            - {"basis": "|11011>", "amplitude": {"real": -0.04455280616090353, "imaginary": 0}}
            - {"basis": "|11100>", "amplitude": {"real": 0.06250000000000033, "imaginary": 0.42030401864209926}}
            - {"basis": "|11101>", "amplitude": {"real": -0.21426913058345487, "imaginary": 0}}
            - {"basis": "|11110>", "amplitude": {"real": 0.06250000000000001, "imaginary": 0}}
            - {"basis": "|11111>", "amplitude": {"real": 0.6345731492255539, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|11110>\""
---

# 周波数テーパーと残差の二出力

q0、q1、q2、q3 を16点の時系列レジスタ（q0 が最上位桁）、q4 を出力枝のラベルとする。
初期状態は任意のデータ `|ψ⟩` とラベル `|0⟩` の積。データの正符号 QFT を
`F[k,x] = exp(2π i kx/16)/4`、その振幅を `A[k] = (Fψ)[k]` と置く。

最後にラベルが 0 の枝の時系列振幅を `F†[A[k] cos(πk/16)]`、
ラベルが 1 の枝の時系列振幅を `F†[A[k] sin(πk/16)]` とする。
二つの枝を同じ回路でコヒーレントに出力し、ラベルは最後まで q4 に置く。
他の補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`CRy`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
