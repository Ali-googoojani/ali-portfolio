import Orbit from "./Orbit"
import './HeroSection.css'
import telegram from "../assets/telegram.svg"
import github from "../assets/github.svg"
import linkedin from "../assets/linkedin.svg"
import google from "../assets/google.svg"
import Icon from "./Icon"
import Stack from "./Stack"
function HeroSection() {
    return (
        <div className="hero-section">
            <Orbit />


            <div className="bio">
                <h1>Hi! I'm Nigger a begginer.</h1>
                <p>
                    I have no experince on real product and I'm a loser.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia ullam dolore iure minima fuga dicta, neque consectetur! Fuga ad culpa praesentium quisquam animi enim! Recusandae maiores accusantium ut odio officiis.
                </p>


                <h1>Reach me on</h1>
                <div className="social-media">
                    {/* <FontAwesomeIcon className="icon" icon={faGoogle} /> */}
                    <Icon iconClassName="google-icon" iconAlt="gmail_account" iconName={google} />
                    <Icon iconClassName="github-icon" iconAlt="github_account" iconName={github} />
                    <Icon iconClassName="telegram-icon" iconAlt="telegram_account" iconName={telegram} />
                    <Icon iconClassName="linkedin-icon" iconAlt="linkedin_account" iconName={linkedin} />
                </div>

            </div>
        <Stack/>

        </div >
    )
}

export default HeroSection