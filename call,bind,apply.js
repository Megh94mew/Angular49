// Object 1
const person1 = {
  firstname: "John",
  lastname: "Doe",

  fullname: function(prefix, suffix) {
    console.log(prefix + " " + this.firstname + " " + this.lastname + " " + suffix);
  }
};

// Object 2
const person2 = {
  firstname: "Jane",
  lastname: "Smith"
};


// Using CALL
person1.fullname.call(person2, "Mr.", "PhD");

// Using APPLY
person1.fullname.apply(person2, ["Dr.", "MD"]);

// Using BIND
const boundFunction = person1.fullname.bind(person2, "Ms.", "MBA");
boundFunction();

// Output:
// Mr. Jane Smith PhD
// Dr. Jane Smith MD
// Ms. Jane Smith MBA
