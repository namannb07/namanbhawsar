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
    company: 'Quasi Intelligence PVT LTD',
    duration: 'Jan 2026 – June 2026',
    description: [
      'Architected TensorRT-optimized computer vision pipelines for real-time defect detection on NVIDIA Jetson Orin Nano edge devices.',
      'Integrated Modbus TCP protocol with PLC hardware for automatic rejection mechanisms in simulated conveyor belt systems.',
      'Developed custom YOLO v11 object tracking and multi-camera stream processing with DeepStream SDK.',
    ],
    skills: ['NVIDIA Jetson', 'TensorRT', 'DeepStream', 'Python', 'Modbus TCP', 'PLC Integration'],
  },
  {
    id: '02',
    role: 'Robotics Engineer',
    company: 'ShipCube PVT LTD',
    duration: 'July 2026 -  Now',
    description: [
      'Built OpenArm MuJoCo simulation environment with MediaPipe hand tracking for real-time robotic teleoperation.',
      'Developed automated image annotation software reducing dataset labeling time by 60%.',
    ],
    skills: ['PyTorch', 'OpenCV', 'MuJoCo', 'MediaPipe', 'Streamlit', 'RDKit'],
  },
];
