/** The five lines added to OpenQuake's validation in commit 68b8505, exactly as merged. */
export const openquakeChange = {
  source: "oq-commit",
  file: "openquake/commonlib/oqvalidation.py",
  firstLine: 2159,
  lines: [
    "            elif (imt == 'JMA' and",
    "                  self.calculation_mode == 'scenario_damage' and",
    "                  self.inputs.get('gmfs')):",
    "                # Preserve native JMA for damage from imported shaking only.",
    "                pass",
  ],
} as const;
