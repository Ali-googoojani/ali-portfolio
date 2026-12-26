
import './StackCard.css';

type percentageType = 30 | 50 | 75 | 95 | 100;

interface StackCardProps {
    cardTitle: string;
    imagePath: string;
    progessColor?: string;
    shadowColor?: string;
    percentage?: percentageType;
}

function StackCard({
    cardTitle,
    imagePath,
    progessColor = "#fff",
    shadowColor = "#fff",
    percentage = 30
}: StackCardProps) {

    return (
        <div className="stack-card">
            <img src={imagePath} alt={cardTitle} />

            <div className="details">
                <div className="title">
                    <h3>{cardTitle}</h3>
                    <small>{percentage}%</small>
                </div>

                <div className="progress-container">
                    <div
                        className={`progress progress-${percentage}`}
                        style={{
                            backgroundColor: progessColor,
                            boxShadow: `0px -2px 8px ${shadowColor}`
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
}

export default StackCard;
