import React from 'react'
import { useForm } from 'react-hook-form'

const TextBox = ({
  name,
  label,
}: {
  name: string;
  label : string;

}) => {
  const method = useForm()
  const {register} = method
  return (
    <input type='text' {...register(name)}/>
  )
}

export default TextBox
