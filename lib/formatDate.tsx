const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
]
export function formatDate(date :Date){
    if(!date){
        return ""
    }
    const formatedDate = new Date(date);
   
    
    return `${months[formatedDate.getMonth()]} ${formatedDate.getDate()}, ${formatedDate.getFullYear()}`
}