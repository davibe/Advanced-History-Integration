import test from "node:test";
import assert from "node:assert/strict";
import { automaticEntityOptions } from "../custom_components/advanced_history/frontend/entity-defaults.js";

test("the local power default only applies to numeric power measurements", () => {
  const state = (device_class, state_class = "measurement") => ({ attributes: { device_class, state_class } });
  assert.equal(automaticEntityOptions(state("power")).aggregate_func, "time_weighted_avg");
  assert.equal(automaticEntityOptions(state("energy", "total_increasing")).aggregate_func, "last");
  assert.deepEqual(automaticEntityOptions(state("power"), "state_timeline"), {});
  assert.equal(automaticEntityOptions(state("power")).graph_type, "step");
  assert.deepEqual(automaticEntityOptions(state("temperature")), { graph_type: "step", break_on_null: true });
});
