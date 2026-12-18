// Safety gate: this prototype must remain read-only.
export const VEHICLE_WRITE_ENABLED = false;

export function assertReadOnly(operation = "vehicle write") {
  if (operation === "read") return true;
  throw new Error("Blocked: vehicle write operations are disabled in this prototype.");
}

export function getCapabilityStatus() {
  return Object.freeze({
    telemetry: "not-connected",
    modeControl: "not-implemented",
    arbitraryTorqueSplit: "not-verified",
    vehicleWrites: "disabled"
  });
}
