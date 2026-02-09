/**
 * Language Switcher for Future Transport Website
 * Handles dynamic language switching between English and Arabic
 */

// Translations object
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.services': 'Our Services',
        'nav.blog': 'Blog',
        'nav.gallery': 'Gallery',
        'nav.contact': 'Contacts',

        // Hero Section
        'hero.title': 'Always <span>With You</span>',
        'hero.subtitle': 'Anytime, Anywhere',

        // Breadcrumb
        'breadcrumb.home': 'HOME',
        'breadcrumb.about': 'ABOUT US',
        'breadcrumb.services': 'OUR SERVICES',
        'breadcrumb.blog': 'BLOG',
        'breadcrumb.contact': 'CONTACT',

        // Common
        'common.learnMore': 'Learn More',
        'common.readMore': 'Read More',
        'common.viewAll': 'View All',
        'common.getInTouch': 'GET IN TOUCH',
        'common.sendMessage': 'Send Message',

        // Footer
        'footer.quickLinks': 'Quick Links',
        'footer.contacts': 'Contacts',
        'footer.copyright': 'COPYRIGHT BY <a href="#">@FUTURE</a> - 2025',

        // About Section
        'about.subtitle': 'OUR STORY JOURNEY',
        'about.title': '<span>OUR FUTURE TRANSPORT.</span>',
        'about.text1': 'Future Transport is a leading Egyptian company specializing in the transportation of individuals and workers across various sectors.',
        'about.text2': 'Since its establishment in 2001, the company has pursued a clear mission: to provide professional, safe, and well-organized transportation services with an emphasis on customer satisfaction, reliability, fleet management, and operational efficiency.',
        'about.text3': 'Our main business units include workforce transport and worker transport services for companies and industrial facilities. We operate with a modern fleet, professional drivers, and a well-trained transport management team.',

        // Services Section
        'services.subtitle': 'OUR SOLUTIONS',
        'services.title': 'WE ARE EXPERT IN',
        'services.card1.title': 'Intelligent Transport Services',
        'services.card1.text': 'Professional personnel transport with modern fleet and experienced drivers for safe and reliable service.',
        'services.card2.title': 'Intelligent Transport Services',
        'services.card2.text': 'Efficient worker transportation solutions for companies and industrial facilities with flexible schedules.',
        'services.card3.title': 'Intelligent Transport Services',
        'services.card3.text': 'Customized transport management solutions with route optimization and real-time tracking.',

        // Gallery Section
        'gallery.subtitle': 'OUR GALLERY',
        'gallery.title': 'OUR GALLERY.',

        // Clients Section
        'clients.subtitle': 'OUR CLIENTS',
        'clients.title': 'OUR CLIENTS.',

        // Blog Section
        'blog.subtitle': 'LATEST NEWS',
        'blog.title': 'READ OUR LATEST NEWS.',
        'blog.post1.title': 'A new addition to Future\'s fleet',
        'blog.post1.text': 'Expanding our services with new modern vehicles to better serve our clients.',

        // CTA Section
        'cta.subtitle': 'LET\'S WORK TOGETHER',
        'cta.title': 'Contact Us Now.',

        // Contact Page
        'contact.infoCard1.title': 'Our Address',
        'contact.infoCard1.text': '443 Apartment 4 - First District<br>Second Neighborhood<br>Sixth of October - Giza<br>Egypt',
        'contact.infoCard2.title': 'Phone Numbers',
        'contact.infoCard3.title': 'Email Address',
        'contact.formTitle': 'Send Us a Message',
        'contact.formText': 'Have a question or need more information about our services? Fill out the form below and our team will get back to you as soon as possible.',
        'contact.workingHours': 'Working Hours',
        'contact.workingHoursText': 'Sunday - Thursday: 8:00 AM - 6:00 PM<br>Friday - Saturday: Closed',
        'contact.support247': '24/7 Support',
        'contact.support247Text': 'Emergency transport services available round the clock for urgent needs',
        'contact.firstName': 'First Name',
        'contact.lastName': 'Last Name',
        'contact.email': 'Email Address',
        'contact.phone': 'Phone Number',
        'contact.subject': 'Subject',
        'contact.service': 'Service Interested In',
        'contact.message': 'Your Message',
        'contact.selectService': 'Select a service',
        'contact.needHelp': 'NEED IMMEDIATE ASSISTANCE?',
        'contact.callNow': 'Call Us Now',
    },
    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.about': 'من نحن',
        'nav.services': 'خدماتنا',
        'nav.blog': 'المدونة',
        'nav.gallery': 'المعرض',
        'nav.contact': 'اتصل بنا',

        // Hero Section
        'hero.title': 'معاك <span>دايماً</span>',
        'hero.subtitle': 'في كل وقت وكل مكان',

        // Breadcrumb
        'breadcrumb.home': 'الرئيسية',
        'breadcrumb.about': 'من نحن',
        'breadcrumb.services': 'خدماتنا',
        'breadcrumb.blog': 'المدونة',
        'breadcrumb.contact': 'اتصل بنا',

        // Common
        'common.learnMore': 'اعرف المزيد',
        'common.readMore': 'اقرأ المزيد',
        'common.viewAll': 'عرض الكل',
        'common.getInTouch': 'تواصل معنا',
        'common.sendMessage': 'أرسل الرسالة',

        // Footer
        'footer.quickLinks': 'روابط سريعة',
        'footer.contacts': 'اتصل بنا',
        'footer.copyright': 'حقوق النشر © <a href="#">@FUTURE</a> - 2025',

        // About Section
        'about.subtitle': 'رحلة قصتنا',
        'about.title': '<span>فيوتشر ترانسبورت</span>',
        'about.text1': 'فيوتشر ترانسبورت هي شركة مصرية رائدة متخصصة في نقل الأفراد والعمال عبر مختلف القطاعات.',
        'about.text2': 'منذ تأسيسها في عام 2001، سعت الشركة لتحقيق مهمة واضحة: توفير خدمات نقل احترافية وآمنة ومنظمة مع التركيز على رضا العملاء والموثوقية وإدارة الأسطول والكفاءة التشغيلية.',
        'about.text3': 'تشمل وحدات أعمالنا الرئيسية نقل القوى العاملة وخدمات نقل العمال للشركات والمنشآت الصناعية. نعمل بأسطول حديث وسائقين محترفين وفريق إدارة نقل مدرب جيداً.',

        // Services Section
        'services.subtitle': 'حلولنا',
        'services.title': 'نحن خبراء في',
        'services.card1.title': 'خدمات النقل الذكية',
        'services.card1.text': 'نقل الأفراد الاحترافي بأسطول حديث وسائقين ذوي خبرة لخدمة آمنة وموثوقة.',
        'services.card2.title': 'خدمات النقل الذكية',
        'services.card2.text': 'حلول نقل فعالة للعمال للشركات والمنشآت الصناعية مع جداول زمنية مرنة.',
        'services.card3.title': 'خدمات النقل الذكية',
        'services.card3.text': 'حلول إدارة نقل مخصصة مع تحسين المسار والتتبع في الوقت الفعلي.',

        // Gallery Section
        'gallery.subtitle': 'معرضنا',
        'gallery.title': 'معرض الصور',

        // Clients Section
        'clients.subtitle': 'عملاؤنا',
        'clients.title': 'عملاؤنا',

        // Blog Section
        'blog.subtitle': 'آخر الأخبار',
        'blog.title': 'اقرأ أحدث أخبارنا',
        'blog.post1.title': 'إضافة جديدة لأسطول فيوتشر',
        'blog.post1.text': 'توسيع خدماتنا بمركبات حديثة جديدة لخدمة عملائنا بشكل أفضل.',

        // CTA Section
        'cta.subtitle': 'لنعمل معاً',
        'cta.title': 'اتصل بنا الآن',

        // Contact Page
        'contact.infoCard1.title': 'عنواننا',
        'contact.infoCard1.text': 'شقة 443 - الحي الأول<br>الحي الثاني<br>السادس من أكتوبر - الجيزة<br>مصر',
        'contact.infoCard2.title': 'أرقام الهاتف',
        'contact.infoCard3.title': 'البريد الإلكتروني',
        'contact.formTitle': 'أرسل لنا رسالة',
        'contact.formText': 'هل لديك سؤال أو تحتاج إلى مزيد من المعلومات حول خدماتنا؟ املأ النموذج أدناه وسيتواصل معك فريقنا في أقرب وقت ممكن.',
        'contact.workingHours': 'ساعات العمل',
        'contact.workingHoursText': 'الأحد - الخميس: 8:00 صباحاً - 6:00 مساءً<br>الجمعة - السبت: مغلق',
        'contact.support247': 'دعم 24/7',
        'contact.support247Text': 'خدمات النقل الطارئة متاحة على مدار الساعة للاحتياجات العاجلة',
        'contact.firstName': 'الاسم الأول',
        'contact.lastName': 'اسم العائلة',
        'contact.email': 'البريد الإلكتروني',
        'contact.phone': 'رقم الهاتف',
        'contact.subject': 'الموضوع',
        'contact.service': 'الخدمة المهتم بها',
        'contact.message': 'رسالتك',
        'contact.selectService': 'اختر خدمة',
        'contact.needHelp': 'هل تحتاج إلى مساعدة فورية؟',
        'contact.callNow': 'اتصل بنا الآن',
    }
};

// Language state
let currentLang = localStorage.getItem('language') || 'en';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if saved language exists
    if (localStorage.getItem('language')) {
        setLanguage(localStorage.getItem('language'));
    }

    // Add click event to AR/EN button
    const langButton = document.querySelector('.btn-ar');
    if (langButton) {
        langButton.addEventListener('click', function(e) {
            e.preventDefault();
            toggleLanguage();
        });
    }
});

// Toggle language
function toggleLanguage() {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
}

// Set language
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);

    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update font family for Arabic
    if (lang === 'ar') {
        document.body.style.fontFamily = "'Cairo', sans-serif";
        // Load Cairo font if not already loaded
        if (!document.querySelector('link[href*="Cairo"]')) {
            const link = document.createElement('link');
            link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap';
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
    } else {
        document.body.style.fontFamily = "'Poppins', sans-serif";
    }

    // Update button text
    const langButton = document.querySelector('.btn-ar');
    if (langButton) {
        langButton.textContent = lang === 'en' ? 'AR' : 'EN';
    }

    // Translate page content
    translatePage();
}

// Translate page content
function translatePage() {
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.innerHTML = translations[currentLang][key];
        }
    });
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { setLanguage, toggleLanguage, translations };
}
