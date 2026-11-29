export interface BusinessCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  isNew?: boolean;
  image: string;
  enquiryScope: string[];
  brands: string[];
}

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: "drones",
    title: "Drones & Aerial Systems",
    subtitle: "Enterprise & Cinematic UAV Platforms",
    description:
      "A newly introduced trading vertical facilitating enterprise inspection, cinematography, and surveying unmanned aerial systems with certified airframe diagnostics.",
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "Enterprise & thermal inspection quadcopters",
      "Cinema heavy-lift octocopters & Ronin integration",
      "RTK high-precision surveying UAVs",
      "OEM smart controllers, batteries & base stations",
    ],
    brands: ["DJI Enterprise", "Autel Robotics", "Freefly Systems", "Skydio", "Yuneec"],
  },
  {
    id: "cameras",
    title: "Cameras & Imaging Systems",
    subtitle: "Large Format, Cinema & Mirrorless Bodies",
    description:
      "Trading institutional cinema cameras, full-frame production workhorses, and premium rangefinder bodies vetted through sensor calibration and shutter verification.",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "Digital cinema cameras (Full-frame & Super 35)",
      "Flagship mirrorless production cameras",
      "Medium format digital systems",
      "Broadcast EFP/ENG studio cameras",
    ],
    brands: ["Sony Cinema Line", "ARRI", "RED Digital Cinema", "Canon Cinema EOS", "Leica", "Blackmagic Design"],
  },
  {
    id: "lenses",
    title: "Lenses & Cine Optics",
    subtitle: "Anamorphic, Cine Primes & Zoom Systems",
    description:
      "Structured procurement and secondary market placement for optical glass, cine-modded primes, anamorphic sets, and broadcast zoom assemblies.",
    image:
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "Full-frame cine prime sets (PL / LPL / E-mount)",
      "High-ratio cinema servo zoom lenses",
      "Anamorphic front & rear anamorphic lenses",
      "Professional ultra-fast architectural & portrait glass",
    ],
    brands: ["ZEISS", "Cooke Optics", "Angénieux", "Canon Cine", "Sigma Cine", "Sony G Master"],
  },
  {
    id: "photography",
    title: "Photography Equipment",
    subtitle: "High-Output Studio Strobe & Ambient Hardware",
    description:
      "Facilitating commercial lighting generators, monolights, color-critical LED emitters, optical modifiers, and digital tethering systems.",
    image:
      "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "High-speed sync studio pack & head systems",
      "Precision Bi-color & RGBWW studio panels",
      "Digital camera supports & heavy-duty grip",
      "Calibrated reference monitors & tether workstations",
    ],
    brands: ["Profoto", "Broncolor", "Aputure", "Nanlite", "Elinchrom", "Manfrotto"],
  },
  {
    id: "gimbals",
    title: "Gimbals & Stabilizers",
    subtitle: "3-Axis Motorized Rigs & Steadicam Systems",
    description:
      "Advanced motion stabilization systems, remote tracking heads, body-mounted sleds, and wireless focus-iris-zoom (FIZ) motor ecosystems.",
    image:
      "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "Professional 3-axis motorized hand/vehicle gimbals",
      "Integrated 4-axis cinema camera-stabilizer units",
      "Mechanical arm & vest support rigs",
      "Multi-channel wireless lens control motors",
    ],
    brands: ["DJI Pro", "Freefly MōVI", "Tilta", "Steadicam", "Zhiyun Pro"],
  },
  {
    id: "video",
    title: "Video Production Equipment",
    subtitle: "Field Recorders, Video Transmission & Switchers",
    description:
      "Broadcasting workflows, zero-latency uncompressed wireless video transmitters, multi-cam live production switchers, and master grading monitors.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85",
    enquiryScope: [
      "Zero-delay wireless video transmission systems",
      "ProRes RAW / HDR field monitor-recorders",
      "4K 12G-SDI multi-camera production switchers",
      "High-fidelity professional audio field recorders",
    ],
    brands: ["Teradek", "SmallHD", "Atomos", "Blackmagic Design", "Sound Devices", "Sennheiser Pro"],
  },
];
