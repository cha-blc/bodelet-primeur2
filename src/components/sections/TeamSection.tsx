export default function TeamSection(){

const team = [
  {
    name:"Thomas ",
    role:"Fondateur & Sélection produits",
    color:"#cfcf5a"
  },
  

  {
    name:"Marc ",
    role:"Logistique marchés",
    color:"#29741d"
  },
  {
    name:"Viviane ",
    role:"Relation clients",
    color:"#68902b",
    photoPlaceholder: "/public/images/team-1.jpg"
  },
];

return(

<section className="team">

  <h2>Notre équipe</h2>

  <div className="teamBanner">
    <div className="overlay">
      <h3>Une passion commune</h3>
    </div>
  </div>

  <div className="teamGrid">

    {team.map((member,i)=>(
      <div className="teamCard" key={i}>

        <div className="photoPlaceholder"/>

        <div 
          className="teamInfos"
          style={{background:member.color}}
        >
          <strong>{member.name}</strong>
          <span>{member.role}</span>
        </div>

      </div>
    ))}

  </div>

  <div className="teamGlobalPhoto"/>

</section>

);
}