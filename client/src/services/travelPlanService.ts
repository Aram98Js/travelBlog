//${import.meta.env.VITE_API_URL}
export  type TravelPlan = {
    _id: string;
    title: string;
    country: string;
    city: string;
    startDate: string;
    endDate: string;
   days: number
}

const createTravelPlan = async (travelData: CreateTravelPlanData)=>{
try {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(`${import.meta.env.VITE_API_URL}/create-travel-plan`,{
        method:"POST",
        headers:{
           "Content-Type":"application/json",
           authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(travelData)
    }) 


    const data = await response.json();
    if (!response.ok) {
    throw new Error(data.msg || "Failed to create travel plan");
}

return data;
  
} catch (error) {
    console.log(error)
}
}

const getTravelPlans = async ()=>{

    try {
          const token = localStorage.getItem("accessToken")
const response = await fetch(`${import.meta.env.VITE_API_URL}/travel-plan`,{
    method:"GET",
    headers:{
        "Content-type":"application/json",
        authorization: `Bearer ${token}`
    }
});
const data = await response.json();
if(!response.ok){
    throw new Error(data.msg || "Failed to get travel plans");
    
}  
return data.travelPlan

    } catch (error) {
       console.log(error);
        throw error
    }

}

const updateTravelPlan = async(id: string,data: Partial<TravelPlan>)=>{

    try {
          const token = localStorage.getItem("accessToken");
    const response = await fetch(`${import.meta.env.VITE_API_URL}/update-travel-plan/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`
        },
        body:JSON.stringify(data)
    })
    const dataRes = await response.json();
    if(!response.ok){
        throw new Error(dataRes.msg || "Failed to update travel plan");
        
    } 
return dataRes
    
    } catch (error) {
       console.log(error);
        
    }

 

}

const deleteTravelPlan = async(id: string)=>{
try {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${import.meta.env.VITE_API_URL}/delete-travel-plan/${id}`,{
     method: "DELETE",
    headers: {
     "Content-Type":"application/json",
     authorization: `Bearer ${token}`
    }
  })
  
  const data = await response.json();
  if(!response.ok){
    throw new Error(data.msg || "Failed to delete travel plan");
    
  }
  console.log(data);
  
} catch (error) { 
       throw new Error(
        error instanceof Error ? error.message : "Something went wrong",
        { cause: error }
    );
}
}

export {createTravelPlan,getTravelPlans,updateTravelPlan,deleteTravelPlan}
export type CreateTravelPlanData = Omit<TravelPlan, "_id">