# Feature: qni CLI のヘルプ

qni-cli の利用者として
利用できるコマンドを知るために
最上位の CLI ヘルプを見たい

## Scenario: qni は成功する

- When "qni" を実行
- Then コマンドは成功

## Scenario: qni はコマンド一覧を表示

- When "qni" を実行
- Then 標準出力:

  ```text
  qni commands:
    qni add       # Add a gate to the circuit
    qni bloch     # Render the current 1-qubit state on the Bloch sphere
    qni check     # Compare the circuit output with a target state
    qni clear     # Delete the current circuit file
    qni expect    # Show expectation values of Pauli strings
    qni export    # Export the circuit as SVG, quantikz LaTeX, or PNG
    qni gate      # Show the gate at a circuit slot
    qni rm        # Remove a gate from the circuit
    qni run       # Show the state vector of the circuit
    qni state     # Manage the initial state vector
    qni variable  # Manage symbolic angle variables
    qni view      # Render the circuit as ASCII art
  ```

## Scenario: qni --help は成功する

- When "qni --help" を実行
- Then コマンドは成功

## Scenario: qni --help はコマンド一覧を表示

- When "qni --help" を実行
- Then 標準出力:

  ```text
  qni commands:
    qni add       # Add a gate to the circuit
    qni bloch     # Render the current 1-qubit state on the Bloch sphere
    qni check     # Compare the circuit output with a target state
    qni clear     # Delete the current circuit file
    qni expect    # Show expectation values of Pauli strings
    qni export    # Export the circuit as SVG, quantikz LaTeX, or PNG
    qni gate      # Show the gate at a circuit slot
    qni rm        # Remove a gate from the circuit
    qni run       # Show the state vector of the circuit
    qni state     # Manage the initial state vector
    qni variable  # Manage symbolic angle variables
    qni view      # Render the circuit as ASCII art
  ```

## Scenario: qni -h は成功する

- When "qni -h" を実行
- Then コマンドは成功

## Scenario: qni -h はコマンド一覧を表示

- When "qni -h" を実行
- Then 標準出力:

  ```text
  qni commands:
    qni add       # Add a gate to the circuit
    qni bloch     # Render the current 1-qubit state on the Bloch sphere
    qni check     # Compare the circuit output with a target state
    qni clear     # Delete the current circuit file
    qni expect    # Show expectation values of Pauli strings
    qni export    # Export the circuit as SVG, quantikz LaTeX, or PNG
    qni gate      # Show the gate at a circuit slot
    qni rm        # Remove a gate from the circuit
    qni run       # Show the state vector of the circuit
    qni state     # Manage the initial state vector
    qni variable  # Manage symbolic angle variables
    qni view      # Render the circuit as ASCII art
  ```

## Scenario: qni help add は失敗する

- When "qni help add" を実行
- Then コマンドは失敗

## Scenario: qni help add はエラーを表示

- When "qni help add" を実行
- Then 標準エラー:

  ```text
  qni help is not available; use qni or qni COMMAND --help
  ```
