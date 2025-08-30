function GetBikeDetails(BikeId,callback){
    console.log("Get give me back deatils:"+ BikeId);
    setTimeout  (function(){
        let BikeInfo={
            name:"Pulsar",
            Number:"3886",
            color:"Blue"
        }
        callback( BikeInfo.color,BikeInfo.Number)

    },3000);
}
    GetBikeDetails ("BIKE001", function(color,Number) {
        console.log("Bike Color:" + color)
        console.log("Bike Number: "+Number)

    });