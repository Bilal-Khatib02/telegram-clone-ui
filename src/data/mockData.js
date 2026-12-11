// بيانات وهمية ثابتة (Seed Data) — جهات اتصال ومحادثات افتراضية
// نستخدمها كنقطة بداية، وبعدين الـ Context بياخدها ويحطها بالـ state
// عشان نقدر نعدّل عليها (نرسل رسالة، ننشئ مجموعة...) وهي تضل تتحدث بكل الشاشات.

// صور بروفايل حقيقية (محلية ووهمية) لكل جهة اتصال، بدل الدوائر بالأحرف
// بس. require() لازم مسار ثابت، لهيك مكتوبين وحدة وحدة.
const avatarAhmad = require('../../assets/images/avatars/contact_ahmad.png');
const avatarSara = require('../../assets/images/avatars/contact_sara.png');
const avatarMohammad = require('../../assets/images/avatars/contact_mohammad.png');
const avatarLyn = require('../../assets/images/avatars/contact_lyn.png');
const avatarYazan = require('../../assets/images/avatars/contact_yazan.png');
const avatarRana = require('../../assets/images/avatars/contact_rana.png');
export const userAvatarImage = require('../../assets/images/avatars/user_me.png');
export const groupAvatarImage = require('../../assets/images/avatars/group_icon.png');
export const channelAvatarImage = require('../../assets/images/avatars/channel_icon.png');

export const initialContacts = [
  { id: 'c1', name: 'أحمد خالد', username: '@ahmad_k', status: 'متصل الآن', avatarColor: '#E85C9E', avatarImage: avatarAhmad },
  { id: 'c2', name: 'سارة يوسف', username: '@sara_y', status: 'آخر ظهور قبل 5 دقائق', avatarColor: '#3DB86F', avatarImage: avatarSara },
  { id: 'c3', name: 'محمد عودة', username: '@m_odeh', status: 'آخر ظهور أمس', avatarColor: '#F2A93B', avatarImage: avatarMohammad },
  { id: 'c4', name: 'لين حمدان', username: '@lin_h', status: 'متصل الآن', avatarColor: '#9D6FE0', avatarImage: avatarLyn },
  { id: 'c5', name: 'يزن عبد الله', username: '@yazan_a', status: 'آخر ظهور قبل ساعة', avatarColor: '#2AABEE', avatarImage: avatarYazan },
  { id: 'c6', name: 'رنا سلامة', username: '@rana_s', status: 'آخر ظهور قبل يومين', avatarColor: '#E85C9E', avatarImage: avatarRana },
];

// محادثات خاصة: كل محادثة مرتبطة بجهة اتصال عن طريق contactId
// `media`: الوسائط المشتركة الخاصة بهاي المحادثة بالذات (مش نفس الصور
// مكررة بكل محادثة)، و`muted`: حالة الإشعارات المحفوظة لهاي المحادثة
export const initialPrivateChats = [
  {
    id: 'chat1',
    files: [{ id: 'f2', name: 'عرض_تقديمي.pptx', size: '3.4 MB' }],
    links: [{ id: 'l1', title: 'React Native Docs', url: 'reactnative.dev' }],
    contactId: 'c1',
    pinned: true,
    muted: false,
    unreadCount: 2,
    media: [
      { source: require('../../assets/images/sample1.png'), senderId: 'c1', date: '2026-12-10' },
      { source: require('../../assets/images/sample2.png'), senderId: 'c1', date: '2026-12-11' },
    ],
    messages: [
      { id: 'm1', text: 'أهلا، كيفك؟', fromMe: false, time: '09:10' },
      { id: 'm2', text: 'تمام الحمد لله، وانت؟', fromMe: true, time: '09:12', read: true },
      { id: 'm3', text: 'منيح، شو أخبار المشروع؟', fromMe: false, time: '09:13' },
    ],
  },
  {
    id: 'chat2',
    contactId: 'c2',
    pinned: false,
    muted: true,
    unreadCount: 0,
    media: [
      { source: require('../../assets/images/sample3.png'), senderId: 'c2', date: '2026-12-10' },
    ],
    messages: [
      { id: 'm1', text: 'بعتلك الملف ع الإيميل', fromMe: false, time: 'أمس' },
      { id: 'm2', text: 'وصلني شكراً', fromMe: true, time: 'أمس', read: true },
    ],
  },
  {
    id: 'chat3',
    contactId: 'c3',
    pinned: false,
    muted: false,
    unreadCount: 5,
    media: [],
    messages: [
      { id: 'm1', text: 'وين وصلت بالتسليم؟', fromMe: false, time: '11:20' },
    ],
  },
  {
    id: 'chat4',
    contactId: 'c4',
    pinned: false,
    muted: false,
    unreadCount: 0,
    media: [
      { source: require('../../assets/images/sample5.png'), senderId: 'c4', date: '2026-12-10' },
      { source: require('../../assets/images/sample6.png'), senderId: 'c4', date: '2026-12-11' },
    ],
    messages: [
      { id: 'm1', text: 'شكراً كتير ❤️', fromMe: false, time: 'الأحد' },
    ],
  },
];

export const initialGroups = [
  {
    id: 'g1',
    files: [{ id: 'f1', name: 'تقرير_المشروع.pdf', size: '1.2 MB' }],
    links: [{ id: 'l2', title: 'Expo Docs', url: 'docs.expo.dev' }],
    name: 'شباب الكورس',
    description: 'مجموعة لمتابعة المشروع والواجبات',
    memberIds: ['c1', 'c2', 'c3', 'c4'],
    adminId: 'c1',
    muted: false,
    media: [
      { source: require('../../assets/images/sample2.png'), senderId: 'c1', date: '2026-12-10' },
      { source: require('../../assets/images/sample4.png'), senderId: 'c2', date: '2026-12-11' },
    ],
    messages: [
      { id: 'gm1', text: 'السلام عليكم', fromMe: false, senderId: 'c1', time: '10:00' },
      { id: 'gm2', text: 'وعليكم السلام', fromMe: false, senderId: 'c2', time: '10:01' },
    ],
  },
];

export const initialChannels = [
  {
    id: 'ch1',
    name: 'أخبار التقنية',
    description: 'آخر أخبار التكنولوجيا والبرمجة',
    publicLink: 't.me/tech_news_demo',
    subscribers: 1540,
    muted: false,
    posts: [
      {
        id: 'p1',
        type: 'text',
        text: 'إطلاق نسخة جديدة من React Native اليوم 🚀',
        time: '08:00',
        views: 320,
        likes: 12,
        likedByMe: false,
      },
      {
        id: 'p2',
        type: 'image',
        caption: 'صورة توضيحية للتحديث الجديد',
        time: 'أمس',
        views: 980,
        likes: 34,
        likedByMe: false,
      },
    ],
  },
];

export const currentUser = {
  id: 'me',
  name: 'إبراهيم سايمة',
  username: '@ibrahim_s',
  phone: '+970 59 123 4567',
  avatarImage: userAvatarImage,
};

// صور محلية وهمية (مولّدة بشكل بسيط) بدل المربعات الرمادية الفاضية
// require() لازم ياخد مسار نصي ثابت، لهيك منكتبهم وحدة وحدة
export const sampleImages = [
  require('../../assets/images/sample1.png'),
  require('../../assets/images/sample2.png'),
  require('../../assets/images/sample3.png'),
  require('../../assets/images/sample4.png'),
  require('../../assets/images/sample5.png'),
  require('../../assets/images/sample6.png'),
];

export const channelPostImage = require('../../assets/images/channel_post.png');
