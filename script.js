// --- CONFIGURATION ---
const supabaseUrl = 'https://okcurfqptwbiykgwrrdx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rY3VyZnFwdHdiaXlrZ3dycmR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3MjIwNzEsImV4cCI6MjA4MTI5ODA3MX0.WLe71HkJpqoYkA3OJfCK8Pk4RM99jTp0GkwdEj4OpEw';

// Initialize the client
// Note: 'supabase' is available globally because we loaded the CDN in the HTML file
const db = supabase.createClient(supabaseUrl, supabaseKey);

// --- FUNCTION 1: ADD DATA ---
// --- FUNCTION 1: ADD DATA ---
async function addScore(userId, score) {
    if (!userId) {
        console.error("No user ID provided for saving score.");
        return;
    }

    /* 
       We are assuming the table 'user_data' has:
       - id (text): Stores the Firebase UID
       - numbers (int[]): Stores array of scores
    */

    try {
        // 1. Check if user exists
        const { data, error } = await db
            .from('user_data')
            .select('numbers')
            .eq('id', userId)
            .maybeSingle(); // Use maybeSingle to avoid 406 error on no rows

        if (error) throw error; // Now we only throw real errors

        if (data) {
            // CASE A: User exists -> Append new score
            // Handle potentially null 'numbers' column
            const currentScores = data.numbers || [];
            const updatedList = [...currentScores, score];

            const { error: updateError } = await db
                .from('user_data')
                .update({ numbers: updatedList })
                .eq('id', userId);

            if (updateError) throw updateError;
            console.log(`Score ${score} added for user ${userId}`);

        } else {
            // CASE B: User is new -> Create new row
            const { error: insertError } = await db
                .from('user_data')
                .insert([{ id: userId, numbers: [score] }]);

            if (insertError) throw insertError;
            console.log(`Created new record for user ${userId} with score ${score}`);
        }

    } catch (err) {
        console.error("Error saving score:", err);
        alert("স্কোর সেভ করতে সমস্যা হয়েছে: " + err.message);
    }
}

// --- FUNCTION 2: VIEW DATA (GET SCORES) ---
async function getScores(userId) {
    if (!userId) {
        console.warn("No user ID provided to fetch scores.");
        return;
    }

    console.log("Fetching scores for:", userId);

    try {
        const { data, error } = await db
            .from('user_data')
            .select('numbers')
            .eq('id', userId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                console.log("No data found for this user (new user?).");
                // Calling receiveData with empty array so chart clears/initializes empty
                if (typeof receiveData === 'function') {
                    receiveData([]);
                }
                return;
            }
            throw error;
        }

        // Success
        const scores = data.numbers || [];
        console.log("Scores retrieved:", scores);

        // Send to chart-logic.js
        if (typeof receiveData === 'function') {
            receiveData(scores);
        } else {
            console.error("receiveData function not found! Is chart-logic.js loaded?");
        }

    } catch (err) {
        console.error("Error fetching scores:", err);
    }
}
