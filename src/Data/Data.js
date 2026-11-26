import { Award, GraduationCap, Users, UserCheck, Heart, Trophy, Laptop, BookOpen, Target, Activity, Sparkles, FileText } from "lucide-react"
import yoru from '../assets/yoru.jpg'
import hau from '../assets/hau.jpg';
import igbo from '../assets/igbo.jpg';
import grad1 from "../assets/grad1.jpg";
import grad from "../assets/grad.jpg";

import head from "..//assets/headStu.jpg"
export const campusSwitcher = [
    { id: "all", label: "All Campuses" },
    { id: "primary", label: "Primary Division" },
    { id: "secondary", label: "Secondary Division" }
];
export const SCHOOL_STATS = [
    { label: 'Years of Excellence', value: '15+', icon: Award },
    { label: 'Academic Pass Rate', value: '90%', icon: GraduationCap },
    { label: 'Enrolled Students', value: '200+', icon: Users },
    { label: 'Qualified Educators', value: '20+', icon: UserCheck },
];
export const TESTIMONIALS = [
    { id: 1, name: 'Dr. (Mrs.) Victoria Adebayo', role: 'Parent (JSS2 & Primary 4 Students)', comment: 'Kenfat Schools has transformed my children academically and morally. The teachers are incredibly dedicated and the LAB facilities are top-notch in the area.', avatar: 'https://media.istockphoto.com/id/2192261310/photo/portrait-of-a-business-woman-looking-at-the-camera.webp?a=1&b=1&s=612x612&w=0&k=20&c=0zAROzOXicLl6dgzqC8x_E9o7LcswHhetWcWDVe9GSY=' },
    { id: 2, name: 'Emmanuel Chukwuma', role: 'Alumnus (Class of 2023 - 9 As in WASSCE)', comment: 'The rigorous academic preparation and mentorship I received at Kenfat Secondary enabled me to secure a full university scholarship. I will forever be grateful!', avatar: 'https://images.unsplash.com/photo-1596529258120-29aec0ce4d63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJsYWNrJTIwcG9ydHJhaXQlMjBtYW58ZW58MHx8MHx8fDA%3D' },
    { id: 3, name: 'Engr. Kenneth O. Fatoye', role: 'Chairman & Founder', comment: 'Our commitment at Kenfat is simple: To nurture young minds into visionary leaders through quality education, godly character, and modern tech skills.', avatar: 'https://media.istockphoto.com/id/165928218/photo/confident-business-man-smiling.webp?a=1&b=1&s=612x612&w=0&k=20&c=KwQT6Pp44m7PazIJzEO0QVegBssRwATSUCE5sw-LpRQ=' },
];
export const pillars = [{
        title: "Integrity",
        desc: "Uncompromising honesty & ethical leadership"
    },
    {
        title: "Leadership",
        desc: "Empowering students to take initiative"
    },
    {
        title: "Excellence",
        desc: "Striving for distinction in academics & sports"
    },
    {
        title: "Adaptability",
        desc: "Mastering modern learning & abilities"
    },
    {
        title: "Discipline",
        desc: "Fostering responsibility and self-respect"
    }
];
export const CURRICULUM_DATA = {
    primary: [
        { title: 'Early Years Foundation (Nursery)', desc: 'Focus on early child development, phonics, play-based learning, social skills, and sensory exploration.', icon: Heart, grades: 'Creche & Nursery 1-2' },
        { title: 'Lower Primary Division', desc: 'Building strong foundational skills in Literacy, Mathematics, Basic Science, Verbal & Quantitative Reasoning.', icon: BookOpen, grades: 'Basic 1 - 3' },
        { title: 'Upper Primary Division', desc: 'Advanced problem solving, introductory to Social Duties,  French language,Social Studies, and National Common Entrance Prep.', icon: Target, grades: 'Basic 4 - 6' },
        { title: 'Co-Curricular & Creative Arts', desc: 'Quiz for kids, Music, Drama, Debating, Spelling Bee, Sport,Fan and Young Entrepreneurs Club.', icon: Sparkles, grades: 'All Primary Levels' },
    ],
    secondary: [
        { title: 'Junior Secondary (JSS 1-3)', desc: 'Comprehensive curriculum following BECE/ERC standards with emphasis on Basic Science, Technology, and Humanities.', icon: Laptop, grades: 'JSS 1 - JSS 3' },
        { title: 'Senior Secondary - Science Track', desc: 'In-depth Physics, Chemistry, Biology, Further Mathematics, and Practical Laboratory experience.', icon: Activity, grades: 'SSS 1 - SSS 3' },
        { title: 'Senior Secondary - Commercial & Arts', desc: 'Financial Accounting, Commerce, Economics, Literature-in-English, Government, and Foreign Languages.', icon: FileText, grades: 'SSS 1 - SSS 3' },
        { title: 'Global Leadership & Tech Prep', desc: 'Social duties, tech fundamentals, Public Speaking, SAT/IELTS guidance and WASSCE/NECO bootcamps.', icon: Trophy, grades: 'SSS 2 - SSS 3' },
    ]

};
export const academics = [{
        step: "01",
        title: "Submit Application",
        desc: "Fill the online form or obtain form physically at our school campus."
    },
    {
        step: "02",
        title: "Entrance Assessment",
        desc: "Pupils take an age-appropriate cognitive & subject placement test."
    },
    {
        step: "03",
        title: "Parent Interview",
        desc: "Brief interaction with principal/counselor to align educational goals."
    },
    {
        step: "04",
        title: "Offer & Enrollment",
        desc: "Receive official offer letter and secure placement upon fee payment."
    }
];
//https: //images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800
//https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800
//https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800
//https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800
//https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800
// https://plus.unsplash.com/premium_photo-1742995785141-d71c781475d9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YSUyMGJsYWNrJTIwY2hpbGQlMjB3aXRoJTIwcm9ib3RpY3xlbnwwfHwwfHx8MA%3D%3D
export const GALLERY_IMAGES = [
    { id: 1, title: 'School Cultural  Day', category: 'yoruba', campus: 'Yoruba', img: yoru },
    {
        id: 2,
        title: 'School Cultural  Day',
        category: 'hausa',
        campus: 'Hausa',
        img: hau
    }, { id: 3, title: 'School Cultural  Day', category: 'Igbo', campus: 'Igbo', img: igbo },
    { id: 4, title: 'Graduation Ceremony', category: 'Graduation', campus: 'primary', img: grad1 },
    { id: 5, title: 'Graduation Ceremony', category: 'Graduation', campus: 'Junior', img: grad },
    { id: 6, title: 'Graduation Ceremony', category: 'Graduation Ceremony', campus: 'secondary', img: head },
];


let date = new Date().getFullYear();
export
const EVENTS_DATA = [
    { id: 1, title: `${date} Entrance Examination`, date: `Sept, ${date}`, time: '09:00 AM', category: 'Admissions', location: 'Main Auditorium', campus: 'both' },
    { id: 2, title: 'Annual Primary Inter-House Sports Competition', date: `Feb ${date}`, time: '10:00 AM', category: 'Sports', location: 'Sports Pitch', campus: 'primary' },
    { id: 3, title: 'Secondary STEM & Business Innovation Fair', date: `Nov, ${date} `, time: '11:00 AM', category: 'Academic', location: 'Science Wing Labs', campus: 'secondary' },
    { id: 4, title: 'End of Term Cultural & Exhibition Day', date: `Dec, ${date} `, time: '09:30 AM', category: 'Cultural', location: 'School Multipurpose Hall', campus: 'both' },
];