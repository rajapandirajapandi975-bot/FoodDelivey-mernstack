import { useForm } from "react-hook-form";
function ManageMeals() {

  const {register, handleSubmit,formState: { errors }} = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <div>
      <h2>Manage Meals</h2>
      <form onSubmit={handleSubmit(onSubmit)}>

        <input type="text" placeholder="Enter food name"
          {...register("foodName", 
            {required: "Food name is required" })} />
        <p>{errors.foodName?.message}</p>
        <br />

        <input type="number" placeholder="Enter food price"
          {...register("price",
             { required: "Price is required",
            min: {
              value: 1,
              message: "Price must be greater than zero"
            }
          })}
        />
        <p>{errors.price?.message}</p>

        <br />

        <select
          {...register("category", {
            required: "Select category"
          })}
        >
          <option value="">Select Category</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
          <option value="Dessert">Dessert</option>
          <option value="Drinks">Drinks</option>
        </select>

        <p>{errors.category?.message}</p>

        <br />

        <textarea
          placeholder="Enter food description"
          {...register("description", {
            required: "Description is required"
          })}
        />
        <p>{errors.description?.message}</p>
        <br />

        <select
          {...register("availability", {
            required: "Select availability"
          })}
        >
          <option value="">Select Availability</option>
          <option value="Available">Available</option>
          <option value="Unavailable">Unavailable</option>
        </select>

        <p>{errors.availability?.message}</p>

        <br />

        <button type="submit">
          Add Meal
        </button>

      </form>
    </div>
  );
}

export default ManageMeals;