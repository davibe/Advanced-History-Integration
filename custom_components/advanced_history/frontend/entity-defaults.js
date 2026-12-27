export const CARD_DEFAULT_AGGREGATE = "avg";

export function automaticEntityOptions(stateObj, mode = "timeline") {
  if (mode === "state_timeline") return {};

  const stateClass = stateObj?.attributes?.state_class;
  const deviceClass = stateObj?.attributes?.device_class;
  if (deviceClass === "power" && stateClass === "measurement") {
    return { graph_type: "step", break_on_null: true, aggregate_func: "time_weighted_avg" };
  }
  if (deviceClass === "temperature") return { graph_type: "step", break_on_null: true };
  if (deviceClass === "battery") {
    return { aggregate_func: "last", upper_bound: 100 };
  }
  if (
    stateClass === "total"
    || stateClass === "total_increasing"
  ) {
    return { aggregate_func: "last" };
  }

  return {};
}
