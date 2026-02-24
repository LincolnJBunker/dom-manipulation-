/**
 * Author: Lincoln Bunker
 * Date: 23 February 2026
 * Purpose: DOM Manipulation Assignment
 */

"use strict";

//Task 1: Modify Text Content
const TASK1DIV = document.getElementById('task1');
TASK1DIV.firstElementChild.textContent = 'This text has been modified by JavaScript'; //replace the text conent

//Task 2: Add a New List Item
const TASK2DIV = document.getElementById('task2');
const NEWLISTITEM = document.createElement('li'); //create a new li element
NEWLISTITEM.textContent = 'List Item 4';
TASK2DIV.firstElementChild.lastElementChild.append(NEWLISTITEM); //add the new li element to the end of the list

//Task 3: Swap Paragraphs
const TASK3DIV = document.getElementById('task3');
let firstP = TASK3DIV.firstElementChild;
let secondP = TASK3DIV.lastElementChild;
TASK3DIV.insertBefore(secondP, firstP); //use insertBefore to place secondP before firstP

//Task 4: Change Class Name
const TASK4DIV = document.getElementById('task4');
TASK4DIV.className = 'highlight'; //changes an elements className

//Task 5: Remove an Element
const TASK5DIV = document.getElementById('task5');
let task5P = TASK5DIV.firstElementChild; //get the element to be removed
TASK5DIV.remove(task5P); //remove the element

//Task 6: Change Element Style
const TASK6P = document.getElementById('task6-para');
TASK6P.style.backgroundColor = 'yellow'; //style the background
TASK6P.style.color = 'red'; //style the text color

//Task 7: Insert an Element After
const TASK7DIV = document.getElementById('task7');
const PARAGRAPHAFTER = document.createElement('p'); //create a new p element
PARAGRAPHAFTER.textContent = 'New paragraph inserted after.';
TASK7DIV.append(PARAGRAPHAFTER); //add the new p element afterwards

//Task 8: Insert an Element Before
const TASK8DIV = document.getElementById('task8');
const PARAGRAPHBEFORE = document.createElement('p'); //create a new p element
PARAGRAPHBEFORE.textContent = 'New paragraph inserted before.'
TASK8DIV.insertBefore(PARAGRAPHBEFORE, TASK8DIV.firstElementChild) //insert the new p element before 

//Task 9: Replace Child Element
const TASK9DIV = document.getElementById('task9');
const TASK9CONTAINER = TASK9DIV.firstElementChild;
const NEWPARAGRAPH = document.createElement('p');
NEWPARAGRAPH.textContent = 'New content';
TASK9CONTAINER.replaceChild(NEWPARAGRAPH, TASK9CONTAINER.firstElementChild); //replaces the old child with the new child

//Task 10: Move Element to Another Div:
const TASK10DIV = document.getElementById('task10');
const TASK10PARAGRAPH = TASK10DIV.firstElementChild;
const DESTINATIONDIV = document.getElementById('destination');
DESTINATIONDIV.appendChild(TASK10PARAGRAPH); //removes from TASK10DIV and appends TASK10PARAGRAPH to DESTINATIONDIV

