export const NIEM_MEDIA = {
  campusHero: '/assets/aistudio/nie_bulding_d-22-p-7_ed02527d.jpg',
  logo: '/assets/aistudio/NIE_LOGO_347614dc.jpg',
  classroomPrimary: '/assets/aistudio/istoc_dcded119.jpg',
  lectureHall: '/assets/aistudio/istockphoto-95431111-612x612_ba84a8bf.jpg',
  mahatmaGandhi: '/assets/aistudio/gandi_f4a38714.jpg',
  indiraGandhi: '/assets/aistudio/ig_051cf76a.jpg',
  ignouHeritage: '/assets/aistudio/IGNOU-extends-admission_1985dded.jpg',
  ignouGate: '/assets/aistudio/IGNOU_c4af0343.jpg',
  ignouRegional: '/assets/aistudio/2_abdbdce4.jpg',
  ignouEntranceWall: '/assets/aistudio/placr_e8f20e1d.jpg',
} as const;

export const INDIAN_CAMPUS_MEDIA = {
  heroBuildingBanner: '/assets/campus/hero_building_banner_1796634347757.jpg',
  collegeCampus: '/assets/campus/indian_campus_banner_1796634350004.jpg',
  classroom: '/assets/campus/indian_classroom_lecture_1796632523057.jpg',
  studyRoom: '/assets/campus/indian_study_room_1796632524275.jpg',
  technicalTraining: '/assets/campus/indian_technical_training_1796632525141.jpg',
  seminarTraining: '/assets/campus/indian_seminar_training_1796632526206.jpg',
} as const;

export type CampusMediaId =
  | 'college-campus'
  | 'student-classroom'
  | 'study-room'
  | 'technical-training'
  | 'seminar-training';

export interface CampusGalleryItem {
  id: CampusMediaId;
  src: string;
  levelLabel: string;
  title: string;
  caption: string;
  alt: string;
}

export const CAMPUS_LEARNING_GALLERY: readonly CampusGalleryItem[] = [
  {
    id: 'college-campus',
    src: INDIAN_CAMPUS_MEDIA.collegeCampus,
    levelLabel: 'College Campus',
    title: 'SMNIE College Campus Block',
    caption: 'Modest Indian-standard two-storey academic block with verandah corridors and courtyard.',
    alt: 'Small-size Indian engineering and management college campus building with covered corridors and courtyard',
  },
  {
    id: 'student-classroom',
    src: INDIAN_CAMPUS_MEDIA.classroom,
    levelLabel: 'Classroom Level',
    title: 'Faculty-Led Student Classroom',
    caption: 'Interactive chalkboard lecture room with student benches for focused engineering and management batches.',
    alt: 'Indian college professor teaching an engineering diagram on a chalkboard to Indian students seated at classroom benches',
  },
  {
    id: 'study-room',
    src: INDIAN_CAMPUS_MEDIA.studyRoom,
    levelLabel: 'Studying Level',
    title: 'Academic Library & Study Room',
    caption: 'Quiet textbook, reference library, and collaborative table study environment for exam preparation.',
    alt: 'Indian college students studying together with textbooks, notebooks, calculators, and laptops in a modest college library room',
  },
  {
    id: 'technical-training',
    src: INDIAN_CAMPUS_MEDIA.technicalTraining,
    levelLabel: 'Training Level',
    title: 'Practical & Technical Training Lab',
    caption: 'Instructor-supervised workbench sessions for hands-on electrical, mechanical, and safety training.',
    alt: 'Indian technical instructor guiding Indian college students during practical electrical and engineering workbench training',
  },
  {
    id: 'seminar-training',
    src: INDIAN_CAMPUS_MEDIA.seminarTraining,
    levelLabel: 'Training Level',
    title: 'Seminar & Management Training Room',
    caption: 'Compact projector-equipped classroom for management workshops, placement briefings, and skill seminars.',
    alt: 'Indian faculty trainer presenting management concepts on a projector screen to Indian students in a compact college seminar room',
  },
] as const;

export const NIEM_INSTITUTIONAL_GALLERY = CAMPUS_LEARNING_GALLERY.slice(0, 4);

export function selectCampusGallery(ids?: CampusMediaId[]): CampusGalleryItem[] {
  if (!ids || ids.length === 0) {
    return [...CAMPUS_LEARNING_GALLERY.slice(0, 4)];
  }
  const byId = new Map(CAMPUS_LEARNING_GALLERY.map((item) => [item.id, item]));
  return ids
    .map((id) => byId.get(id))
    .filter((item): item is CampusGalleryItem => Boolean(item));
}

export const NIEM_CONTACT = {
  website: 'www.smnie.in',
  websiteUrl: 'https://www.smnie.in',
  emails: {
    info: 'info@smnie.in',
    exam: 'Exam@smnie.in',
    verification: 'studentverification@smnie.in',
  },
  phones: ['011-64506504', '011-22588575'],
  offices: [
    {
      id: 'delhi',
      role: 'Head Office',
      city: 'New Delhi',
      title: 'SMNIE — Head Office',
      addressLines: [
        'H-96 Siddharth Building, No. 807 Nehru Place,',
        'New Delhi, 110019.',
      ],
      phones: ['011-64506504', '011-22588575'],
      email: 'info@smnie.in',
    },
    {
      id: 'mysore',
      role: 'Regional Office',
      city: 'Mysore',
      title: 'SMNIE Regional Office — Mysore',
      addressLines: [
        'Ashraya Complex No. 271, Lakshmi Vilas Road,',
        'Mysore – 570024.',
      ],
      phones: ['011-64506504'],
      email: 'info@smnie.in',
    },
    {
      id: 'bangalore',
      role: 'Regional Office',
      city: 'Bangalore',
      title: 'SMNIE Regional Office — Bangalore',
      addressLines: [
        '40/1, Sree Venkateshwara Mansion,',
        'Opposite Kamala Nehru College, Bangalore – 560004.',
      ],
      phones: ['011-64506504'],
      email: 'info@smnie.in',
    },
  ],
} as const;
