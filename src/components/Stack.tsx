import StackCard from "./StackCard"

function Stack() {
    return (
        <div className="tech-stack-flex">
            <h1>‌مهارت های من</h1>
            <div className="stack-grid">
                <StackCard cardTitle="REACT" imagePath="/react.png" percentage={30} progessColor="#8a2be2" shadowColor="#BF40BF" />
                <StackCard cardTitle="REACT" imagePath="/react.png" percentage={50} progessColor="#00ffff" shadowColor="#00ffff" />
                <StackCard cardTitle="REACT" imagePath="/react.png" percentage={30} progessColor="#8a2be2" shadowColor="#BF40BF" />
                <StackCard cardTitle="REACT" imagePath="/react.png" percentage={100} progessColor="#00ffff" shadowColor="#00ffff"  />
                <StackCard cardTitle="REACT" imagePath="/react.png" percentage={95} progessColor="#8a2be2" shadowColor="#BF40BF" />
            </div>
        </div>
    )
}

export default Stack