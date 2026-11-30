import { useForm } from "react-hook-form";
function CustomRequests() {

  const { register,handleSubmit,formState: { errors }} = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <div>
      <h2>Request Custom Meal</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <select
          {...register("foodType", {
            required: "Please select food type"
          })}>
          <option value="">Select Food Type</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>
        <p>{errors.foodType?.message}</p>
        <br />

        <input type="number" placeholder="Enter your budget" 
        {...register("budget", 
          {required: "Budget is required",
            min: {
              value: 1,
              message: "Budget must be greater than zero"
            }
          })}
        />

        <p>{errors.budget?.message}</p>
        <br />

        <select
          {...register("spiceLevel", {
            required: "Select spice level"
          })}
        >
          <option value="">Select Spice Level</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <p>{errors.spiceLevel?.message}</p>

        <br />

        <input type="number" placeholder="Enter quantity"
          {...register("quantity", 
            { required: "Quantity is required",
            min: {
              value: 1,
              message: "Minimum quantity is 1"
            }
          })}
        />
        <p>{errors.quantity?.message}</p>
        <br />

        <textarea
          placeholder="Any special requirements?"
          {...register("requirements")}
        />

        <br /><br />

        <button type="submit">
          Submit Request
        </button>

      </form>
    </div>
  );
}

export default CustomRequests;