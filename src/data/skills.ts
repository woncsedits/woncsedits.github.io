import { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'character-anatomy',
    title: '3D Karakter & Anatomi',
    subtitle: 'Organik formdan oyun motoruna hazır karaktere uçtan uca üretim',
    accent: 'purple',
    items: ['Sculpting', 'Retopology', 'UV Unwrapping', 'Weight Painting'],
    tools: ['Blender', 'Stylized Proportions', 'Quad Topology'],
  },
  {
    id: 'prop-pbr',
    title: 'Prop & PBR Materyal',
    subtitle: 'Silah, çevre ve etkileşimli web/oyun varlıkları için temiz shader hattı',
    accent: 'cyan',
    items: [
      'Hard-Surface / Organik Modelleme',
      'BlenderKit',
      'glTF / GLB Export',
      'PBR Shader Kurulumu',
    ],
    tools: ['BlenderKit', 'glTF 2.0 / GLB', 'PBR Workflow'],
  },
  {
    id: 'cinematics-animation',
    title: 'Sinematik & Animasyon',
    subtitle: 'Işık, kamera dili ve hareketle sahneye duygu ve tempo kazandırma',
    accent: 'purple',
    items: ['Rigging', 'Lighting', 'Lookdev', 'Adobe Animate 2D Rig'],
    tools: ['Cycles / Eevee', 'UE5 Sequencer', 'Adobe Animate'],
  },
  {
    id: 'engines-2d',
    title: 'Oyun Motorları & 2D',
    subtitle: 'Gerçek zamanlı motor entegrasyonu ve konsept/doku ön hazırlığı',
    accent: 'cyan',
    items: [
      'Unreal Engine 5 Blueprints',
      'Unity',
      'Godot',
      'Krita • Affinity • Photoshop',
    ],
    tools: ['UE5 Blueprints', 'Unity', 'Godot', 'Krita', 'Affinity', 'Photoshop'],
  },
];
