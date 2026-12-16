export interface NetworkHubNode {
  id: string;
  label: string;
  shortMark: string;
  side: "left" | "right";
  x: number;
  y: number;
  pathD: string;
}

export const CONNECTED_NETWORKS_DATA = {
  headingLine1: "Plugs into every EV",
  headingLine2: "network you use",
  description:
    "BatterCharge unifies live charger status, slot booking, and wallet payments across every major charging network — zero app switching on any highway.",
  ctaLabel: "Explore charging map",
  nodes: [
    // Left side (outer -> inner matching reference hub tree)
    {
      id: "tata-ev",
      label: "Tata.ev",
      shortMark: "T",
      side: "left",
      x: 248,
      y: 52,
      pathD: "M 508 206 C 454 206, 434 126, 392 126 C 344 126, 304 52, 248 52",
    },
    {
      id: "statiq",
      label: "Statiq",
      shortMark: "ST",
      side: "left",
      x: 392,
      y: 126,
      pathD: "M 508 206 C 454 206, 434 126, 392 126",
    },
    {
      id: "jio-bp",
      label: "Jio-bp Pulse",
      shortMark: "JB",
      side: "left",
      x: 118,
      y: 230,
      pathD: "M 508 230 L 118 230",
    },
    {
      id: "chargezone",
      label: "ChargeZone",
      shortMark: "CZ",
      side: "left",
      x: 248,
      y: 230,
      pathD: "M 508 230 L 248 230",
    },
    {
      id: "ather",
      label: "Ather Grid",
      shortMark: "AG",
      side: "left",
      x: 392,
      y: 334,
      pathD: "M 508 244 C 454 244, 434 334, 392 334",
    },
    {
      id: "zeon",
      label: "Zeon",
      shortMark: "ZN",
      side: "left",
      x: 248,
      y: 408,
      pathD: "M 508 256 C 454 256, 434 334, 392 334 C 344 334, 304 408, 248 408",
    },

    // Right side (mirrored)
    {
      id: "shell",
      label: "Shell Recharge",
      shortMark: "SH",
      side: "right",
      x: 872,
      y: 52,
      pathD: "M 612 206 C 666 206, 686 126, 728 126 C 776 126, 816 52, 872 52",
    },
    {
      id: "glida",
      label: "Glida",
      shortMark: "GL",
      side: "right",
      x: 728,
      y: 126,
      pathD: "M 612 206 C 666 206, 686 126, 728 126",
    },
    {
      id: "kazam",
      label: "Kazam",
      shortMark: "KZ",
      side: "right",
      x: 872,
      y: 230,
      pathD: "M 612 230 L 872 230",
    },
    {
      id: "exicom",
      label: "Exicom",
      shortMark: "EX",
      side: "right",
      x: 1002,
      y: 230,
      pathD: "M 612 230 L 1002 230",
    },
    {
      id: "volttic",
      label: "Volttic",
      shortMark: "VT",
      side: "right",
      x: 728,
      y: 334,
      pathD: "M 612 244 C 666 244, 686 334, 728 334",
    },
    {
      id: "blusmart",
      label: "BluSmart",
      shortMark: "BS",
      side: "right",
      x: 872,
      y: 408,
      pathD: "M 612 256 C 666 256, 686 334, 728 334 C 776 334, 816 408, 872 408",
    },
  ] satisfies NetworkHubNode[],
} as const;
