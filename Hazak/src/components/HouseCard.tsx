import "./hazstilus.css";

export interface HouseCardProps {
  title: string;
  location: string;
  isNew: boolean;
  price: number;
  features: string[];
}

const HouseCard = (props: HouseCardProps) => {
  const cardStyle = {
    background: props.isNew ? "#DFF0D8" : "#F2F2F2",
    color: props.isNew ? "#000" : "#333",
  };

  return (
    <div id="hazkartya" style={cardStyle}>
      <h2 className="kiemelt">{props.title}</h2>
      <p>Helyszín: {props.location}</p>
      <p>Ár: {props.price} Ft</p>
      <p>Jellemzők: {props.features.join(", ")}</p>
      <p>
        {props.isNew
          ? "Ez egy új építésű ingatlan."
          : "Ez egy használt ingatlan."}
      </p>
    </div>
  );
};

export default HouseCard;