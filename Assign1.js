function sendOTP(phoneNumber, callback) {
    console.log("📱 Sending OTP to " + phoneNumber);
    
    setTimeout(function() {
        let otp = 1234;
        callback(otp);
    }, 2000);
}

sendOTP("+91 9390292688", function(receivedOTP) {
    console.log(" Your OTP is: " + receivedOTP);
});