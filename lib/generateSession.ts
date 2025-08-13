export function generateSessions() { 
    const startYear = 2016
    const endYear = new Date().getFullYear();
    let sessions = [];
    for (let year = endYear; year >= startYear; year--) {
        sessions.push({label : `${year}-${year + 4}`, value : `${year}-${year + 4}`});
    }
    return sessions;
}

export function generateCurrentSessions() { 
    const startYear = new Date().getFullYear() - 4; 
    let sessions = [];
    for (let year = startYear; year <= startYear+4; year++) {
        sessions.push({label : `${year}-${year + 4}`, value : `${year}-${year + 4}`});
    }
    return sessions;
}
