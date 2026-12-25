/**
 * Featured projects with full technical metadata preserved from original index.html and README.md.
 * To replace an abstract visual with a real screenshot, drop the image into public/projects/
 * and set `image: 'projects/<filename>'`.
 */
export const projects = [
  {
    id: 'sla-autoscaler',
    number: 'PROJECT 01',
    shortTitle: 'SLA AutoScaler',
    title: 'SLA-Aware Cost-Optimized Cloud Auto-Scaling Using Deep Reinforcement Learning',
    category: 'AI/ML • Cloud Systems',
    summary:
      'Developed an intelligent cloud auto-scaling system using Deep Reinforcement Learning to automatically scale resources based on CPU, memory, latency and workload metrics while considering SLA constraints and infrastructure cost.',
    objective:
      'Automatically scale cloud resources while maintaining application performance and reducing unnecessary infrastructure costs.',
    tags: ['Python', 'Deep RL', 'FastAPI', 'React.js', 'LSTM', 'SHAP', 'REST APIs', 'Cloud'],
    keyFeatures: [
      'Intelligent cloud resource auto-scaling',
      'Deep Reinforcement Learning based decision making',
      'CPU, memory, response-time & request-rate monitoring',
      'SLA violation detection & workload forecasting',
      'Cost-aware resource management & real-time dashboard',
      'Explainable AI using SHAP',
    ],
    components: [
      'Transformer State Encoder',
      'Actor-Critic Architecture',
      'Lagrangian Safe Reinforcement Learning',
      'LSTM Workload Forecaster',
      'Prioritized Experience Replay',
      'SLA-DRL Controller & PPO Fine-Tuning',
      'SHAP Explainability',
    ],
    githubUrl: 'https://github.com/prudhvimareedu/SLA-Aware-Cost-Optimized-Cloud-Auto-Scaling',
    liveUrl: 'https://sla-aware-cost-optimized-cloud-auto.onrender.com',
    visualVariant: 'cloud-drl',
    image: null,
  },
  {
    id: 'sign-language-rsa',
    number: 'PROJECT 02',
    shortTitle: 'Sign Language RSA',
    title: 'Automated Sign Language Recognition Using Reptile Search Algorithm',
    category: 'Computer Vision • Optimization',
    summary:
      'Developed an AI-based sign language recognition system that uses computer vision and hand landmark features to recognize sign language gestures. The project integrates the Reptile Search Algorithm for intelligent model optimization and automated recognition.',
    objective:
      'Build an automated system capable of recognizing sign language gestures using computer vision and machine learning while exploring optimization through the Reptile Search Algorithm.',
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'OpenCV', 'MediaPipe', 'RSA', 'FastAPI'],
    keyFeatures: [
      'Real-time hand gesture recognition',
      'Computer vision based hand detection & landmark extraction',
      '63-dimensional hand landmark feature representation',
      'Dataset collection, model training & evaluation',
      'Reptile Search Algorithm based optimization',
      'Web-based interface with analytics & prediction APIs',
    ],
    components: [
      'Hand Detection & Landmark Extraction',
      'Data Preprocessing',
      'Machine Learning Inference',
      'Reptile Search Algorithm',
      'Fitness Evaluation',
      'Prediction & Analytics APIs',
      'Web Interface',
    ],
    githubUrl: 'https://github.com/prudhvimareedu/sign-language-rsa',
    liveUrl: 'https://sign-language-rsa-1.onrender.com',
    visualVariant: 'cv-rsa',
    image: null,
  },
];
