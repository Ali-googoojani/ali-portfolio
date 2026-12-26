import Orbit from "./Orbit"
import './HeroSection.css'
import './control.css'
import telegram from "../assets/telegram.svg"
import github from "../assets/github.svg"
import linkedin from "../assets/linkedin.svg"
import google from "../assets/google.svg"
import Icon from "./Icon"
import Stack from "./Stack"
import { useEffect, useRef, useState } from "react"
function HeroSection() {
    const bioRef = useRef<HTMLDivElement>(null);
    const [isBioVisible, setIsBioVisible] = useState(false);

    useEffect(()=>{
        console.log("see")
    },[isBioVisible])
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsBioVisible(entry.isIntersecting);
            },
            {
                threshold: 0.3,
            }
        );

        if (bioRef.current) {
            observer.observe(bioRef.current);
        }

        return () => observer.disconnect();
    }, []);
    return (
        <div className="hero-section">
            <Orbit />

            <img src="/UFO.gif" className={`ufo ${isBioVisible ? "action" : ""}`} loading="lazy" />
            <div className="bio" ref={bioRef}>
                <h1>سلام!من علی هستم</h1>
                <p dir="rtl">
                    من یک توسعه‌دهنده وب هستم که به طراحی و ساخت وب‌سایت‌های مدرن، کاربردی و خلاقانه علاقه دارم. در مسیر یادگیری و پیشرفت در دنیای برنامه‌نویسی، روی فناوری‌هایی مانند React، TypeScript، JavaScript Node.js و CSS تمرکز دارم.
                    علاقه‌مند به یادگیری مداوم، حل چالش‌های فنی و تبدیل ایده‌ها به تجربه‌های دیجیتال جذاب هستم. هدف من ساخت پروژه‌هایی با کیفیت، توسعه مهارت‌هایم و رشد حرفه‌ای در دنیای توسعه وب است.
                </p>


                <h1>ارتباط با من</h1>
                <div className="social-media">
                    {/* <FontAwesomeIcon className="icon" icon={faGoogle} /> */}
                    <Icon iconClassName="google-icon" iconAlt="gmail_account" iconName={google} />
                    <Icon iconClassName="github-icon" iconAlt="github_account" iconName={github} />
                    <Icon iconClassName="telegram-icon" iconAlt="telegram_account" iconName={telegram} />
                    <Icon iconClassName="linkedin-icon" iconAlt="linkedin_account" iconName={linkedin} />
                </div>

            </div>
            <Stack />

        </div >
    )
}

export default HeroSection