export const formatIDR = (value: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(value);

export const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "";
    
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
};

export const toSentenceCase = (str: string) => {
    if (!str || typeof str !== 'string') {
        return "";
    }

    const lowercasedStr = str.toLowerCase();
    const firstChar = lowercasedStr.charAt(0).toUpperCase();
    const restOfString = lowercasedStr.slice(1);

    return firstChar + restOfString;
}

export const getStatusColor = (status: string) => {
    if(!status) return;
    switch (status.toLowerCase()) {
        case "delivered":
        return "green";
        case "processing":
        return "blue";
        case "cancelled":
        return "red";
        case "pending":
        return "orange";
        default:
        return "gray";
    }
};