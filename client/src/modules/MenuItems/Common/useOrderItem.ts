import { useMutation } from "@tanstack/react-query"
import { createOrderfn } from "../../../API/apiOrderFn/orderApiFn"
import type { OrderPayload } from "../../../types/orderTypes/orderTypes";

export const useCreateOrder = () => {

    return useMutation({
        mutationFn : (body: OrderPayload) => createOrderfn(body),
        onSuccess : () => {

        },
        onError: () => {

        }
    })
}