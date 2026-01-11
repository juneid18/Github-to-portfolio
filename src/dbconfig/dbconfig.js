import mongoose from "mongoose";

let isConnected = false;

export async function connect() {
    if (isConnected) return;
    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        const connection = mongoose.connection;

        connection.on('connected', () =>{
            console.log('Connection is Successful');
        });

        connection.on('error', (err)=>{
            console.log('Error in Connection '+ err);
            process.exit(1)
        })

    } catch (error) {
        console.log("Something went wrong in Database" + error);
        // process.exit(1)
    }
}