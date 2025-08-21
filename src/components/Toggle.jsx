import Switch from "react-switch";

function Toggle({handleChange, isActive}) {
  return (
    <>
    <label>
      <Switch 
        onChange={handleChange}
        checked={isActive ? true : false} 
        uncheckedIcon={false}
        checkedIcon={false}
        onColor="#E3463C"
      />
    </label>
    </>
  )
}

export default Toggle;