function Skills({ skills }) {
  return (
    <div className="skills">
      {skills.map((skill, i) => (
        <span key={i}>{skill}</span>
      ))}
    </div>
  );
}

export default Skills;

