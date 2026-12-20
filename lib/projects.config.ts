
export type ProjectMeta = {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  tags: string[];
  featured: boolean;
  image: string;
  imageAlt: string;
};

export const projectConfig: ProjectMeta[] = [
  {
    title: 'Wearable Haptic Navigation System',
    slug: 'wearable-haptic-navigation',
    category: 'Assistive Medical Technology',
    shortDescription:
      'A camera-based assistive navigation prototype combining object detection, monocular depth estimation and directional haptic feedback for obstacle awareness.',
    tags: ['YOLO26', 'Depth Estimation', 'Haptic Feedback'],
    featured: true,
    image: '/assets/images/projects/wearable-haptic-navigation.jpg',
    imageAlt: 'Wearable haptic navigation prototype and obstacle detection interface',
  },
  {
    title: 'Breast Cancer Histopathology Segmentation',
    slug: 'histopathology-segmentation',
    category: 'Biomedical Image Processing',
    shortDescription:
      'A deep-learning approach to segment breast cancer tissue regions and investigate segmentation reliability across different hospital imaging datasets.',
    tags: ['Deep Learning', 'U-Net', 'Histopathology'],
    featured: true,
    image: '/assets/images/projects/histopathology-segmentation.jpg',
    imageAlt: 'Breast cancer histopathology segmentation comparison',
  },
  {
    title: 'Bone Scaffold Remodelling',
    slug: 'bone-scaffold-remodelling',
    category: 'Tissue Engineering & Simulation',
    shortDescription:
      'A computational study of biodegradable scaffold degradation, cellular activity, nutrient transport and new bone-like matrix formation.',
    tags: ['COMSOL', 'GelMA', 'Tissue Engineering'],
    featured: true,
    image: '/assets/images/projects/bone-scaffold-remodelling.jpg',
    imageAlt: 'Three-dimensional bone scaffold geometry and simulation output',
  },
  {
    title: 'Microfluidic Droplet Generation',
    slug: 'microfluidic-droplet-generation',
    category: 'Biomedical Microfluidics',
    shortDescription:
      'A flow-focusing microfluidic simulation investigating polyacrylamide precursor droplet formation and UV-induced crosslinking.',
    tags: ['Microfluidics', 'COMSOL', 'Droplet Generation'],
    featured: true,
    image: '/assets/images/projects/microfluidic-droplet-generation.jpg',
    imageAlt: 'Flow-focusing microfluidic geometry and droplet simulation',
  },
  {
    title: '3D Leaf Venation Modelling',
    slug: 'leaf-venation-modelling',
    category: 'Computational Modelling',
    shortDescription:
      'A MATLAB-based computational model recreating branching leaf venation architecture using a biologically inspired growth algorithm.',
    tags: ['MATLAB', '3D Modelling', 'Growth Algorithms'],
    featured: true,
    image: '/assets/images/projects/leaf-venation-modelling.jpg',
    imageAlt: 'Three-dimensional computational leaf venation model',
  },
  {
    title: 'Audio Signal Acquisition and Sampling',
    slug: 'audio-signal-sampling',
    category: 'Biomedical Signal Processing',
    shortDescription:
      'An investigation of audio sampling and reconstruction, examining how reducing sampling frequency affects signal representation and fidelity.',
    tags: ['MATLAB', 'Signal Processing', 'Sampling'],
    featured: true,
    image: '/assets/images/projects/audio-signal-sampling.jpg',
    imageAlt: 'Original and downsampled audio waveform comparison',
  },
  {
    title: 'B.Tech Thesis: Cytotoxicity Assessment of Lead Acetate and Cobalt Nitrate on MDA-MB-231 Cell Line using MTT Assay',
    slug: 'btech-thesis',
    category: 'Academic Research',
    shortDescription:
      'An undergraduate thesis investigating heavy-metal-induced cytotoxicity in MDA-MB-231 breast cancer cells using cell culture, MTT assay and dose-dependent experimental analysis.',
    tags: ['Cell Culture', 'MTT Assay', 'Data Analysis'],
    featured: false,
    image: '/assets/images/projects/btech-thesis.jpg',
    imageAlt: 'MDA-MB-231 cell culture and MTT assay research',
  },
  {
    title: 'EGFR-targeted Affimer Recombinant Proteins for Targeted Delivery',
    slug: 'jrf-affimer-project',
    category: 'Research Fellowship',
    shortDescription:
      'Research fellowship project investigating EGFR-targeted Affimer proteins for delivery of siRNA- and drug-loaded cubosomes in drug-resistant triple-negative breast cancer.',
    tags: ['Targeted Drug Delivery', 'Affimer Proteins', 'Cubosomes'],
    featured: false,
    image: '/assets/images/projects/jrf-affimer-project.jpg',
    imageAlt: 'Conceptual illustration of EGFR-targeted Affimer drug delivery research',
  },
];
