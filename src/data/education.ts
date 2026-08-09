export interface Education {
  id: string;
  degree: string;
  school: string;
  duration: string;
  score: string;
}

export const educationList: Education[] = [
  {
    id: '01',
    degree: 'Master of Computer Application',
    school: 'Shri G S Institute of Technology & Science',
    duration: 'Sept 2024 – June 2026',
    score: '8.72 CGPA',
  },
  {
    id: '02',
    degree: 'Bachelor of Computer Application',
    school: 'Govt Holkar Science College, Indore',
    duration: 'Sept 2021 – Sept 2024',
    score: '8.02 CGPA',
  },
  {
    id: '03',
    degree: '10+2',
    school: 'Govt Boys HS School, Pipalrawan',
    duration: 'July 2020 – May 2021',
    score: '92.8%',
  },
  {
    id: '04',
    degree: '10th',
    school: 'Saraswati Shishu Vidhya Mandir, Pipalrawan',
    duration: 'July 2018 – May 2019',
    score: '91.8%',
  },
];
