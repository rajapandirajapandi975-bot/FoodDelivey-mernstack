import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { foodSchema } from "../../components/FormSchema/foodSchema";

function AddFood() {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(foodSchema)
    });

    const print = (data) => {
        console.log("Food Details:", data);
        alert("Food Added Successfully");
    };

    return (
        <div>
            <h2>Add Food</h2>
            <form onSubmit={handleSubmit(print)}>
                <label>Food Name</label>
                <input type="text" placeholder="Enter food name" {...register("name")} />
                <p className="text-red-500">{errors.name?.message}</p>

                <label>Food Price</label>
                <input type="number" placeholder="Enter food price" {...register("price", { valueAsNumber: true })} />
                <p className="text-red-500">{errors.price?.message}</p>

                <label>Food Category</label>
                <input type="text" placeholder="Enter food category" {...register("category")}/>
                <p className="text-red-500">{errors.category?.message}</p>

                <button type="submit">Add Food</button>
            </form>
        </div>
    );
}

export default AddFood;