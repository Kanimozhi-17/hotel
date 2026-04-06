import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { editFoodItem, getAllFoodItems } from "../../../API/apiFoodFn/foodapiFn"
import type { foodTypes } from "../../../types/foodTypes/foodItemType"

export const useGetFoodItem = () => {
    const {data : allFood, isFetching} = useQuery({
    queryKey:["allFood"],
    queryFn : getAllFoodItems
  })
  return {allFood, isFetching}
}

export const usePostApifn = (callBackfn : () => void) => {
  const queryClient = useQueryClient()
   return useMutation({
    mutationFn: ({ id, body }: { id: string; body: any }) =>
      editFoodItem(id, body),
    onSuccess: (data) => {
      const { data: updatedFood } = data || {};
      callBackfn()
      queryClient.setQueryData(["allFood"], (oldData : foodTypes[]) => {
      return oldData?.map((item) => item?._id == updatedFood?._id ? updatedFood : item) || []
      })
    },
  });
}