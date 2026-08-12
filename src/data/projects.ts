export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: '01',
    name: 'OpenArm-Simulation',
    description:
      'MuJoCo physics simulation environment for the OpenArm robotic arm with real-time webcam hand-gesture tracking (MediaPipe Hands) and keyboard control.',
    tags: ['Python', 'MuJoCo', 'MediaPipe', 'OpenCV', 'NumPy'],
    github: 'https://github.com/namannb07/OpenArm-Simulation',
  },
  {
    id: '02',
    name: 'LabeliT — Edge-AI Auto Annotator',
    description:
      'TensorRT-accelerated bulk image annotation GUI for NVIDIA Jetson / JetPack Linux with local GPU pre-labeling (YOLO11, RF-DETR) and review-and-correct workflow.',
    tags: ['Python', 'TensorRT', 'CUDA', 'PyCUDA', 'OpenCV', 'YOLO / DETR'],
    github: 'https://github.com/namannb07/LabeliT',
  },
  {
    id: '03',
    name: 'Reactelligence — AI Chemistry Lab',
    description:
      'Interactive AI-driven web application to analyse molecules, predict chemical properties, and explore reactions. Built with Streamlit, RDKit, and ChemBERTa.',
    tags: ['Python', 'Streamlit', 'RDKit', 'ChemBERTa', 'PyTorch'],
    github: 'https://github.com/namannb07/Reactelligence',
    demo: '#',
  },
  {
    id: '04',
    name: 'StyleBuddy — AI Style Assistant',
    description:
      'Modern web application providing AI-driven fashion guidance, outfit feedback, and style recommendations powered by generative AI.',
    tags: ['Next.js', 'TypeScript', 'Google Genkit', 'Tailwind CSS', 'Firebase'],
    github: 'https://github.com/namannb07/StyleBuddy.git',
    demo: '#',
  },
  {
    id: '05',
    name: 'Sign Language Recognition',
    description:
      'AI-powered system to recognise and translate sign language gestures into text/speech using real-time hand gesture recognition with CNN models.',
    tags: ['Python', 'OpenCV', 'Tkinter', 'CNN'],
    github: 'https://github.com/namannb07',
  },
  {
    id: '06',
    name: 'CPU-J',
    description:
      'JavaFX-based desktop application that mimics CPU-Z, providing detailed real-time system hardware information and performance metrics.',
    tags: ['JavaFX', 'Java', 'OSHI'],
    github: 'https://github.com/namannb07/CPU-J',
  },
  {
    id: '07',
    name: 'Student Performance Dashboard',
    description:
      'Dynamic dashboard for tracking student performance and providing real-time score updates to parents via a web interface.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/namannb07/ssvm',
  },
  {
    id: '08',
    name: 'SafaiSetu',
    description:
      'Sanitation management app designed for smart cities to streamline urban cleanliness operations and coordinate field teams.',
    tags: ['JavaFX', 'Java', 'JDBC', 'MySQL'],
    github: 'https://github.com/namannb07/SafaiSetu.git',
  },
];
