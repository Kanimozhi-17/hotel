const NumberBox = ({
  name,
  label,
  register,
}: {
  name: string;
  label: string;
  register: any;
}) => {
  return <div><label htmlFor={name}>{label}</label><input type="text" id={name} {...register(name)} /></div>
};

export default NumberBox;
