import {
  Building2,
  Home,
  Trees,
  Sofa,
  Ruler,
  PenTool,
  ClipboardCheck,
  Hammer,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  description: string;
  image: string;
  span?: 'wide' | 'tall';
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'فيلا الواحة',
    category: 'سكني',
    year: '2023',
    location: 'الرياض، السعودية',
    description:
      'فيلا عصرية بتصميم مفتوح يدمج المساحات الداخلية مع الحديقة، مع واجهات زجاجية تُدخل الضوء الطبيعي لكل غرفة.',
    image:
      'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
    span: 'wide',
  },
  {
    id: 'p2',
    title: 'برج الأفق',
    category: 'تجاري',
    year: '2022',
    location: 'دبي، الإمارات',
    description:
      'مبنى مكاتب إداري بواجهة زجاجية مزدوجة تُحسّن كفاءة الطاقة وتطلّ بانورامي على المدينة.',
    image:
      'https://images.pexels.com/photos/26241922/pexels-photo-26241922.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
    span: 'tall',
  },
  {
    id: 'p3',
    title: 'بيت الحديقة',
    category: 'سكني',
    year: '2023',
    location: 'جدة، السعودية',
    description:
      'تصميم ريفي مودرن وسط أشجار، يعتمد على الخشب والحجر الطبيعي مع نوافذ بانورامية تطلّ على الغابة.',
    image:
      'https://images.pexels.com/photos/7598375/pexels-photo-7598375.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  },
  {
    id: 'p4',
    title: 'مركز النور التجاري',
    category: 'تجاري',
    year: '2021',
    location: 'القاهرة، مصر',
    description:
      'مركز تجاري بواجهة هندسية متماثلة، تجمع بين الإضاءة الطبيعية والمساحات المرنة للشركات.',
    image:
      'https://images.pexels.com/photos/19368932/pexels-photo-19368932.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  },
  {
    id: 'p5',
    title: 'شقة السفير',
    category: 'داخلي',
    year: '2024',
    location: 'الكويت',
    description:
      'تصميم داخلي مينيمال لشقة فاخرة، يوازن بين الدفء والبساطة باستخدام مواد طبيعية وألوان محايدة.',
    image:
      'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
    span: 'wide',
  },
  {
    id: 'p6',
    title: 'منتجع الرمال',
    category: 'ضيافة',
    year: '2022',
    location: 'شرم الشيخ، مصر',
    description:
      'منتجع سياحي مستوحى من البيئة الصحراوية، بمساحات مفتوحة وحمامات سباحة تتداخل مع الطبيعة.',
    image:
      'https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  },
];

export const services: Service[] = [
  {
    id: 's1',
    title: 'التصميم المعماري',
    description:
      'تصميم مبانٍ سكنية وتجارية متكاملة، من الفكرة الأولى حتى الرسومات التنفيذية، مع مراعاة الجماليات والوظيفة والاستدامة.',
    icon: PenTool,
  },
  {
    id: 's2',
    title: 'التصميم الداخلي',
    description:
      'تخطيط المساحات الداخلية واختيار المواد والإضاءة والأثاث لخلق تجربة معيشية متناسقة تعكس هويتك.',
    icon: Sofa,
  },
  {
    id: 's3',
    title: 'الإشراف على التنفيذ',
    description:
      'متابعة سير العمل في الموقع وضمان تطابق التنفيذ مع الرسومات والمواصفات والجودة والميزانية.',
    icon: ClipboardCheck,
  },
  {
    id: 's4',
    title: 'استشارات المشروع',
    description:
      'استشارات هندسية في اختيار الأرض، دراسة الجدوى، اختيار المقاولين، وحل المشكلات الإنشائية.',
    icon: Ruler,
  },
  {
    id: 's5',
    title: 'تصميم حدائق ومساحات خارجية',
    description:
      'تصميم المساحات المفتوحة والحدائق والمسطحات المائية بما يتناسب مع المناخ والطابع المعماري.',
    icon: Trees,
  },
  {
    id: 's6',
    title: 'إدارة المشاريع',
    description:
      'إدارة كاملة للمشروع من التخطيط حتى التسليم، مع جدول زمني واضح وإدارة تكاليف وتواصل مستمر.',
    icon: Hammer,
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 'ps1',
    step: '01',
    title: 'الاستكشاف',
    description:
      'نلتقي لفهم رؤيتك واحتياجاتك وأسلوب حياتك، ونزور الموقع ونحلل ظروفه وإمكانياته.',
    icon: Home,
  },
  {
    id: 'ps2',
    step: '02',
    title: 'التصميم المبدئي',
    description:
      'أطّور مفاهيم وتصاميم أولية مع مجسمات ثلاثية الأبعاد لتتخيل المساحة قبل التنفيذ.',
    icon: PenTool,
  },
  {
    id: 'ps3',
    step: '03',
    title: 'التطوير والتفاصيل',
    description:
      'أطوّر الرسومات التنفيذية الدقيقة وأختار المواد والتشطيبات وأراجع كل التفاصيل معك.',
    icon: Ruler,
  },
  {
    id: 'ps4',
    step: '04',
    title: 'التنفيذ والتسليم',
    description:
      'أُشرف على التنفيذ مع المقاول وأضمن جودة العمل واتباع الميزانية والجدول الزمني حتى التسليم.',
    icon: Building2,
  },
];

export const stats: Stat[] = [
  { id: 'st1', value: '+15', label: 'سنة خبرة' },
  { id: 'st2', value: '+120', label: 'مشروع منجز' },
  { id: 'st3', value: '+80', label: 'عميل سعيد' },
  { id: 'st4', value: '9', label: 'جوائز وتكريمات' },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'أحمد العامري',
    role: 'صاحب فيلا - الرياض',
    quote:
      'المهندس محمد حول فكرتنا لمنزل أحلام إلى واقع بأكثر مما تخيلنا. اهتمامه بالتفاصيل وقدرته على الاستماع جعلوا التجربة ممتعة من البداية للنهاية.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'سارة المنصوري',
    role: 'مديرة مشاريع - دبي',
    quote:
      'احترافية عالية في التصميم والإدارة. سلم المشروع في الوقت المحدد وبجودة فاقت توقعاتنا. أنصح به بشدة لأي مشروع تجاري.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'خالد بن سعيد',
    role: 'مستثمر عقاري - الكويت',
    quote:
      'تعاملت مع مهندسين كثر، لكن محمد تميّز برؤيته الجمالية وفهمه العميق للجدوى الاقتصادية. كل مشروع عملنا عليه معًا كان ناجحًا.',
    rating: 5,
  },
];

export const navLinks = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'عن المصمم' },
  { id: 'services', label: 'الخدمات' },
  { id: 'projects', label: 'الأعمال' },
  { id: 'process', label: 'منهجية العمل' },
  { id: 'testimonials', label: 'آراء العملاء' },
  { id: 'contact', label: 'تواصل' },
];
