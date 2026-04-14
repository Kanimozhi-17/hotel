import { useEffect } from "react"
import socket from "../../../socket/socket"

const ViewOrders = () => {

    useEffect(() => {
        const handleNewOrder = (order: any) => {
            console.log(order, "orders");
        };

        socket.on("newOrder", handleNewOrder);

        return () => {
            socket.off("newOrder", handleNewOrder); // ✅ cleanup
        };
    }, []);

    return (
        <div>

        </div>
    )
}

export default ViewOrders