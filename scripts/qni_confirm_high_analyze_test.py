"""Test descriptive estimates without reading evaluation results."""
import unittest

import pandas as pd

from qni_confirm_high_analyze import summarize


class Accuracy(unittest.TestCase):
    def test_arms_share_task_weights_and_missing_pairs(self):
        frame = pd.DataFrame(
            [("a", 0, 1), ("a", 0, 1), ("b", 1, 0), ("b", 1, None)],
            columns=["task", "baseline", "v2"],
        )
        result = summarize(frame)
        self.assertEqual(result["tasks"], 2)
        self.assertEqual(result["pairs"], 3)
        self.assertEqual(result["excluded_pairs"], 1)
        self.assertEqual(result["baseline"]["accuracy_pct"], 50)
        self.assertEqual(result["v2"]["accuracy_pct"], 50)
        self.assertEqual(result["difference"]["pp"], 0)
        self.assertEqual(result["difference"]["ci95"], [-100, 100])


if __name__ == "__main__":
    unittest.main()
