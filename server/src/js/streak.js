// Local date as YYYY-MM-DD, optionally offset by a number of days
export function day(offset = 0){
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return date.toLocaleDateString('en-CA');
}

// A streak only counts if the last win was today or yesterday
export function currentStreak(row){
    const alive = row.last_correct_day === day() || row.last_correct_day === day(-1);
    return alive ? row.streak : 0;
}
