interface makeBadgetProps{
    badgetName:string;
    title:string;
}
function MakeBadget({badgetName,title}:makeBadgetProps) {
  return (
    <img title={title}  src={badgetName} alt={badgetName} />
  )
}

export default MakeBadget