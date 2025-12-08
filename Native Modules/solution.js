const fs = require("fs");

// Step1: Run the write code. You can see the message.txt will create.
fs.writeFile("message.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("The file has been saved!");
});

// Step2: Comment the write code. Run the read code.
// Step3: Add lines in message.txt
fs.readFile("./message.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
