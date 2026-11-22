Feature: 操作のない最終候補を利用不能として扱う
  Scenario: 空の変換結果
    Given 最終回答の変換結果が空文字列である
    When 最終候補を再構築する
    Then 候補用ディレクトリを作らず null を返す

  Scenario: 空白だけの変換結果
    Given 最終回答の変換結果が空白だけである
    When 最終候補を再構築する
    Then 候補用ディレクトリを作らず null を返す

  Scenario: 空でない候補
    Given 最終回答の変換結果が空ではない
    When 最終候補を再構築する
    Then 従来と同じ結果を返す
