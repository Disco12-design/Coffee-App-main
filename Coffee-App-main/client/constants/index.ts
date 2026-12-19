export const COLORS = {
  primary: "#4A2C1D",     
  secondary: "#8B5A3C",   
  background: "#FFFDF9",  
  surface: "#F6F0E8",    
  accent: "#D4A574",      
  border: "#E7DDD1",     
  error: "#D64545",       
};


export const PROFILE_MENU = [
    { id: 1, title: "My Orders", icon: "receipt-outline", route: "/orders/order" },
    { id: 2, title: "Shipping Addresses", icon: "location-outline", route: "/address/address" },
    { id: 4, title: "My Reviews", icon: "star-outline", route: "/" },
    { id: 5, title: "Settings", icon: "settings-outline", route: "/" },
];

export const getStatusColor = (status: string) => {
    switch (status) {
        case "placed":
            return "bg-yellow-50 text-yellow-900";
        case "processing":
            return "bg-indigo-50 text-indigo-900";
        case "shipped":
            return "bg-purple-50 text-purple-900";
        case "delivered":
            return "bg-green-50 text-green-900";
        case "cancelled":
            return "bg-red-50 text-red-900";
        default:
            return "bg-gray-50 text-gray-900";
    }
};
