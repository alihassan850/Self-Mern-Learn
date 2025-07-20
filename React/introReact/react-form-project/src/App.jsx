import './App.css'
import { useForm } from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(data) {
    console.log("Submitting the form ", data)
    await new Promise((resolve) => setInterval(resolve, 5000));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>First Name </label>
        <input
          className={errors.firstName ? 'input-error' : ""}
          {...register("firstName", {
            required: true,
            minLength: { value: 3, message: 'Min value at least 3' },
            maxLength: { value: 10, message: 'Max value is 10' },
          })}
        />
        {errors.firstName && <p className='error-msg'>{errors.firstName.message}</p>}
      </div>
      <br />

      <div>
        <label>Middle Name </label>
        <input
          className={errors.firstName ? 'input-error' : ""}
          {...register("middleName", {
            required: true,
            minLength: { value: 3, message: 'Min value at least 3' },
            maxLength: { value: 10, message: 'Max value is 10' },
          })}
        />
        {errors.middleName && <p className='error-msg'>{errors.middleName.message}</p>}
      </div>
      <br />

      <div>
        <label>Last Name </label>
        <input
          className={errors.firstName ? 'input-error' : ""}
          {...register("lastName", 
          {
            required: true,
            minLength: { value: 3, message: 'Min value at least 3' },
            maxLength: { value: 10, message: 'Max value is 10' },
          },
          {pattern: {
            value: /^[A-Za-z]+$/i ,
            message:'Numbers and Signs are not valid'
          }} )}
        />
        {errors.lastName && <p className='error-msg'>{errors.lastName.message}</p>}
      </div>
      <br />

      <input type='submit' disabled={isSubmitting} value={isSubmitting ? "Submitting" : "Submit"} />
    </form>
  )
}

export default App
