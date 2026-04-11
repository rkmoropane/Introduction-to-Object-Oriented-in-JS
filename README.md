# Introduction to Object-Oriented in Javascript:

## Pro Tip
- This is an interactive experience — follow along with the videos and practice as you learn.

## Guidelines:
- Try the challenges yourself before looking at the solutions
- Answer the “Check your knowledge” questions throughout the course
- Celebrate your progress when you see how much you’ve learned

## Whats cooking?

- What & Why OOP?
- Constructors
- Prototype chain
- Sharing features between classes
- get and set methods to simplify classes
- Fix “this” problems with .bind()
- Encapsulation
- Inheritance
- Polymorphism
- Google Keep App class

## What is OOP?
- Objected-oriented programming is a programming paradigm based on the concept of "objects", which can contain data and code: data in the form of fields, and code, in the form of procedures.
- A class is basically a blueprint for creating an instances of objects. 
- Class naming convention - start with capital letter.


## Why do OOP?
- Often asked in technical interviews
- Modularity for easier troubleshooting
- Reuse of code through
- Effective problem solving

## The prototype chain
All Javascript objects inherit properties and methods of prototype:
 - Date objects inherit from Date.prototype
 - Array objects inherit from Array.prototype

The Object.prototype is on the top of the prototype inheritance chain
 > Date objects, Array objects and Student objects inherit from Object.prototype

## Polymorphism:
- Is one of the tenets of Object Oriented Programming. It helps to design objects in such a way that they can share or override any behavior with the specific provided objects. Polymorphism takes advantage of inheritance in order to make this happen.

## Encapsulation

- The process of wrapping property and function within a single unit is known as encapsulation.

- Sometimes encapsulation refers to hiding of data or data Abstraction which means representing essential features hiding the background detail. Most of the OOP languages provide access modifiers to restrict the scope of a variable, but their are no such access modifiers in JavaScript but their are certain way by which we can restrict the scope of variable within the Class/Object.

## Questions and Answers!
- **What is inheritance in Javascript OOP?**
 > Inheritance is a concept in JavaScript OOP where one class (child/subclass) can inherit properties and methods from another class (parent/superclass).
 > It allows you to reuse code, avoid repetition, and create a relationship between classes.


- ****What does OOP stand for in JavaScript?
 > Object-Oriented Programming

- **Why should we use OOP in JavaScript?**
 > It allows for better organization and reusability of code

- **How does OOP promote code modularity in JavaScript?**
 > By allowing the creation of reusable and independent objects

- **Which of the following is NOT a valid use of the spread operator with objects in JavaScript?**
 > Adding new properties to an object

- **How can you use the spread operator to merge two objects, obj1 and obj2, into a new object in JavaScript?**
 > `const mergedObj = {...obj1, ...obj2};`

- **What is a function constructor in JavaScript used for?**
 > To create instances of objects with shared properties and methods

- **How can you add a method to all instances created by a function constructor in JavaScript?**
 > Use the this keyword inside the constructor

- **Which of the following is a valid way to create an instance of an object using a function constructor?**
 > `const newObj = new myConstructor();`

- **What is a JavaScript class primarily used for?**
 > To create objects with shared properties and methods

- **Which keyword is used to declare a class in JavaScript?**
 > class

- **Which keyword is used to declare a class in JavaScript?**
 > Classes are a new way to define objects in JavaScript introduced in ES6

- **What is the purpose of a JavaScript function constructor?**
 > To create a new instance of a function

- **Which keyword is used to create a new instance of a function constructor in JavaScript?**
 > new

- **What does the JavaScript spread operator (...) do?**
 > Merges two arrays into a single array

- **What is inheritance in JavaScript?**
 > The process of creating new objects based on existing objects

- **Which keyword is used to establish inheritance in JavaScript?**
 > prototype

- **What is the relationship between a constructor function and its prototype in JavaScript inheritance?**
 > The constructor function's prototype is shared by all instances created with that constructor

- **What is JavaScript inheritance primarily used for?**
 > Sharing and reusing code among objects

- **Which keyword is used to establish inheritance in JavaScript classes?**
 > extends

- **In JavaScript, which object-oriented programming (OOP) concept does inheritance relate to?**
 > Encapsulation

- **What is polymorphism in JavaScript primarily concerned with?**
 > Object types and method dispatch

- **In JavaScript, which feature enables polymorphism by allowing objects of different classes to share the same method name?**
 > Inheritance

- **Which of the following best defines method overriding in the context of polymorphism in JavaScript?**
 > Redefining a method in the child class with the same name as in the parent class

- **Which of the following statements is true regarding polymorphism and method overriding in JavaScript**
  > Method overriding is achieved through polymorphism
  
- **What is polymorphism in JavaScript?**
 > The ability of an object to take on multiple forms

- **In JavaScript, can you achieve method overloading by defining multiple functions with the same name but different parameter types?**
 > No, JavaScript does not support method overloading

- **What is the purpose of a setter in JavaScript?**
 > To set the value of a property

- **Which keyword is used to define a setter in JavaScript?**
 > set

- **When using a getter, which keyword is used to access the property's value?**
 > this

- **Which method is used to explicitly set the value of this for a function in JavaScript?**
 > `this.bind()`

- **When would you typically use the bind() method?**
 > To fix the value of this for a function

- **What is the primary benefit of using the bind() method in JavaScript?**
 > It controls the value of this in the function

- **What does the "this" keyword refer to in JavaScript?**
 > The current object or context in which a function is executed

- **Which of the following statements about the "new" keyword in JavaScript is true?**
 > It creates a new instance of a function constructor.

- **Which of the following statements regarding the "this" keyword in JavaScript is true?**
 > The "this" keyword can change its value depending on how a function is called

- **What does the Date.now() method in JavaScript return?**
 > The current time in milliseconds since January 1, 1970 (UTC)

- **In JavaScript, what is the primary purpose of a class?**
 > To define and create objects with shared properties and methods

- **What does the map() function do in JavaScript?**
 > It creates a new array with the same elements as the original array

- **What is the purpose of the setTimeout() function in JavaScript?**
 > It sets a function to run after a specified delay

- **Which of the following statements is true about the map() function in JavaScript?**
 > It returns a new array without modifying the original array

- **What does the filter() function do in JavaScript?**
 > It creates a new array with all elements that pass a provided test

- **In JavaScript, what does the != operator represent?**
 > Inequality operator (not equal).

- **What is the purpose of the setTimeout() function in JavaScript?**
 > It sets a function to run after a specified delay

- **What is the purpose of the map() function in JavaScript?**
 > It creates a new array with the same elements as the original array

- **In JavaScript, what does the this keyword refer to when used inside an object's method?**
 > It refers to the object itself, where the method is called

- **Which of the following is a valid template literal in JavaScript?**
 > ``const greeting = `Hello, ${name}!`;``



## Certificate:

![Object-oriented Programming in JS Certificate](Introduction-to-Object-Oriented-in-JS-certificate.png)