export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: '01',
    role: 'AI / Edge Vision Research Intern',
    company: 'Industrial Automation Lab',
    duration: 'Jan 2025 – Present',
    description: [
      'Architected TensorRT-optimized computer vision pipelines for real-time defect detection on NVIDIA Jetson Orin Nano edge devices.',
      'Integrated Modbus TCP protocol with PLC hardware for automatic rejection mechanisms in simulated conveyor belt systems.',
      'Developed custom YOLO v11 object tracking and multi-camera stream processing with DeepStream SDK.',
    ],
    skills: ['NVIDIA Jetson', 'TensorRT', 'DeepStream', 'Python', 'Modbus TCP', 'PLC Integration'],
  },
  {
    id: '02',
    role: 'Computer Vision & Deep Learning Developer',
    company: 'Independent / Academic Projects',
    duration: 'Sept 2023 – Dec 2024',
    description: [
      'Built OpenArm MuJoCo simulation environment with MediaPipe hand tracking for real-time robotic teleoperation.',
      'Designed ChemBERTa + RDKit molecular property predictor web dashboard using Streamlit.',
      'Developed automated image annotation software reducing dataset labeling time by 60%.',
    ],
    skills: ['PyTorch', 'OpenCV', 'MuJoCo', 'MediaPipe', 'Streamlit', 'RDKit'],
  },
];
