var questions = [
 
  {
    title: "Q5. Write a program to find the character at 3rd index in the word 'Pakistani' and display the result in your browser.",
    run: function(id) {
      var word = "Pakistani";
      var char = word.charAt(3);
      show(id, "String: " + word + "<br>Character at index 3: " + char);
    }
  },
  {
    title: "Q6. Repeat Q1 using string concat() method.",
    run: function(id) {
      var firstName = prompt("Enter first name:");
      var lastName = prompt("Enter last name:");
      var fullName = firstName.concat(" ", lastName);
      show(id, "Hello " + fullName);
    }
  },
  {
    title: "Q7. Write a program to replace the 'Hyder' to 'Islam' in the word 'Hyderabad' and display the result in your browser.",
    run: function(id) {
      var city = "Hyderabad";
      var newCity = city.replace("Hyder", "Islam");
      show(id, "City: " + city + "<br>After replacement: " + newCity);
    }
  },
  {
    title: "Q8. Write a program to replace all occurrences of 'and' in the string with '&' and display the result in your browser.",
    run: function(id) {
      var message = "Ali and Sami are best friends. They play cricket and football together.";
      var newMessage = message.replace(/and/g, "&");
      show(id, "Original: " + message + "<br><br>After replace: " + newMessage);
    }
  },
  {
    title: "Q9. Write a program that converts a string '472' to a number 472. Display the values & types in your browser.",
    run: function(id) {
      var str = "472";
      var num = Number(str);
      show(id, "Value: " + str + "<br>Type: " + typeof str + "<br>Value: " + num + "<br>Type: " + typeof num);
    }
  },
  {
    title: "Q10. Write a program that takes user input. Convert and show the input in capital letters.",
    run: function(id) {
      var input = prompt("Enter text:");
      show(id, "User input: " + input + "<br>Upper case: " + input.toUpperCase());
    }
  },
  {
    title: "Q11. Write a program that takes user input. Convert and show the input in title case.",
    run: function(id) {
      var input = prompt("Enter text:");
      var titleCase = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
      show(id, "User input: " + input + "<br>Title case: " + titleCase);
    }
  },
  {
    title: "Q12. Write a program that converts the variable num to string. var num = 35.36 ; Remove the dot to display '3536' display in your browser.",
    run: function(id) {
      var num = 35.36;
      var str = num.toString().replace(".", "");
      show(id, "Number: " + num + "<br>Result: " + str);
    }
  }
];

var container = document.getElementById("container");

for (var i = 0; i < questions.length; i++) {
  var div = document.createElement("div");
  div.className = "box";
  div.innerHTML = '<h3>' + questions[i].title + '</h3>' +
    '<button class="btn" onclick="questions[' + i + '].run(' + i + ')">Run Code</button>' +
    '<div class="out" id="out' + i + '"></div>';
  container.appendChild(div);
}

function show(id, text) {
  var outDiv = document.getElementById("out" + id);
  outDiv.innerHTML = text;
  outDiv.style.display = "block";
}