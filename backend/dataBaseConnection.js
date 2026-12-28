import mongose from "mongoose";

export default function Connect(connection_string) {
    try {
        mongose.connect(connection_string);
        console.log("DataBase connection sucessfull")
    } catch (error) {
        console.log("Wrong connection string");
        console.log(error);
    }
}
