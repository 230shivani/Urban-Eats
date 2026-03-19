 export function formatDate(dateString: string){
    if(!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-us",{
        year:"numeric",
        month:"long",
        day:"numeric"
    })
}