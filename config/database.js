// Load modules
const mongoose = require("mongoose");


module.exports = class Database {
  static async connect() {
    console.log("on database class connect");

    try {
    //   if (mongoose.connection.readyState === 2) {
    //     return; 
    //   }

    //   await mongoose.connection.close();

      await mongoose.connect("mongodb+srv://med236589:plUB1xtmjUjCXyou@cluster0.1rap7bt.mongodb.net/All-DATA?retryWrites=true&w=majority&appName=Cluster0", { 
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
      });
      console.log(
        "** Connection to database has been established successfully **"
      );

      mongoose.connection.on("disconnected", () => {
        console.log("** Database disconnected **");

        if (mongoose.connection.readyState !== 2) {
        // debug("** Retrying connection in 10 seconds **");
          setTimeout(async () => {
            await Database.connect();
          }, 10000);
        }
      });
    } catch (error) {
    //   debug(`Unable to connect to database: ${error.message.split("\n")[0]}`);
      if (mongoose.connection.readyState !== 2) {
        // debug("** Retrying connection in 10 seconds **");
         console.log("** Retrying connection in 10 seconds **");
        setTimeout(async () => {
          await Database.connect();
        }, 10000);
      }
    }
  }
};
