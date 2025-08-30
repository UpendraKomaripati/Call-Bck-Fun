function checkUserBalance(userId, requiredAmount, callback) {
    console.log("💳 Checking balance for user " + userId);
    
    setTimeout(function() {
        let userBalance = 300; 
        
        if (userBalance >= requiredAmount) {
            callback(userBalance, "Transaction approved! Balance is enough."); 
        } else {
            callback("Unsuffient money in your account", userBalance); 
        }
    }, 1500);
}


checkUserBalance("USER123", 50, function(error, message) {
    if (error) {
        console.log("❌ Error:", error);
    } else {
        console.log("✅ Success:", message);
    }
});

checkUserBalance("USER123", 500, function(error, message) {
    if (error) {
        console.log("❌ Error:", error);
    } else {
        console.log("✅ Success:", message);
    }
});