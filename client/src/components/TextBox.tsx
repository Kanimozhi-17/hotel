import "./compStyles/TextBox.scss"
import type { RegisterOptions } from "react-hook-form";

const TextBox = ({
  name,
  label,
  register,
  required = false
}: {
  name: string;
  label : string;
  register: any
  required?: boolean

}) => {
  const rules : RegisterOptions = {}

  if(required){
    rules.required = `${label} is required`
  }

  //State Variable
  // const [error, setError] = useState("")
  const error = ""

  return (
    <div className="input_group">
    <input type='text' {...register(name, rules)} className={`text_box ${error && "error_box"}`}/>
    <label htmlFor={name} className="label_style">{label}</label>
    <small className={error ? "display_none": "display_block"}>{error}</small>
    </div>
  )
}

export default TextBox
