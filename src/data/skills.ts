export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'AI / Machine Learning',
    items: [
      'Deep Learning',
      'Computer Vision',
      'Object Detection',
      'Multi-Object Tracking',
      'OCR',
      'Vision Transformers',
      'CNN-based Models',
    ],
  },
  {
    category: 'Frameworks & Deployment',
    items: [
      'PyTorch',
      'FastAPI',
      'Streamlit',
      'NVIDIA Jetson',
      'DeepStream SDK',
      'TensorRT',
      'CUDA',
      'ONNX',
    ],
  },
  {
    category: 'Industrial Automation',
    items: ['PLC Integration', 'Modbus TCP', 'Automated Sorting Systems'],
  },
  {
    category: 'Programming & Tools',
    items: ['Python', 'OpenCV', 'NumPy', 'Pandas', 'Git', 'Linux'],
  },
];
