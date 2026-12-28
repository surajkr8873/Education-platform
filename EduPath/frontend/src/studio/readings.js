// Each reading pairs a worked example with a small task and a typed knowledge check.
export const foundations = [
  {
    id: "13",
    description:
      "Build your first web page with headings, links, images and forms.",
    lessons: [
      "Your first HTML page",
      "Headings and lists",
      "Links and images",
      "Forms and labels",
    ],
    content: [
      [
        "HTML describes what each part of a page means. A tag is a name inside angle brackets. Most elements have a start tag, content and an end tag.",
        '<!doctype html>\n<html lang="en">\n  <head><title>My notebook</title></head>\n  <body><h1>Hello, learner!</h1></body>\n</html>',
        "Save the example as index.html. Open it in a browser. Change the greeting and refresh.",
      ],
      [
        "Use one main heading to name the page. Use smaller headings to introduce topics. A list keeps related items together.",
        "<h1>Study plan</h1>\n<h2>Today</h2>\n<ul>\n  <li>Read a lesson</li>\n  <li>Try a quiz</li>\n</ul>",
        "Add a paragraph below Today. Change the unordered list to an ordered list using ol.",
      ],
      [
        "A link takes the reader somewhere. An image displays a picture. Attributes give the browser extra details.",
        '<a href="notes.html">Read my notes</a>\n<img src="plant.jpg" alt="Two green leaves">',
        "Create a second file called notes.html and link to it. Use a photo from the same folder.",
      ],
      [
        "A form groups inputs. A label tells a person what to enter. The label and input must point to the same identifier.",
        '<form>\n  <label for="topic">Study topic</label>\n  <input id="topic" name="topic" required>\n  <button type="submit">Save</button>\n</form>',
        "Click the label and watch the input receive focus. Submit an empty form to test required.",
      ],
    ],
  },
  {
    id: "14",
    description:
      "Style a web page with color, spacing and layouts that fit any screen.",
    lessons: [
      "Your first style rule",
      "Inside the box model",
      "A row with Flexbox",
      "Responsive layouts",
    ],
    content: [
      [
        "CSS changes how HTML looks. A selector chooses an element. Inside the braces, each property sets one part of its appearance.",
        "<style>\n  h1 { color: coral; }\n</style>\n<h1>Study notes</h1>",
        "Save the example in an HTML file. Change coral to skyblue and reload the page.",
      ],
      [
        "Every element takes up a box. Its content sits inside padding. The border wraps that space. Margin leaves room outside the border.",
        ".card {\n  padding: 16px;\n  border: 1px solid gray;\n  margin: 24px;\n}",
        "Apply the class to a paragraph. Double only the padding and compare the space inside the border.",
      ],
      [
        "Flexbox helps line up items in one direction. Set display on the parent and its children become flex items.",
        ".topics {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}",
        "Put three buttons in a div with class topics. Narrow the browser and watch the buttons move to a new line.",
      ],
      [
        "Start with one column for a phone. A media query can add a second column when there is enough space.",
        ".lessons { display: grid; gap: 16px; }\n@media (min-width: 700px) {\n  .lessons { grid-template-columns: 1fr 1fr; }\n}",
        "Add four paragraphs inside a lessons div. Test widths above and below 700 pixels.",
      ],
    ],
  },
  {
    id: "15",
    description: "Use variables, decisions and events to make a page respond.",
    lessons: [
      "Values and variables",
      "Making a decision",
      "Lists and loops",
      "Responding to a click",
    ],
    content: [
      [
        "JavaScript gives instructions to the browser. A variable names a value so you can use it again.",
        "let minutes = 10;\nminutes = minutes + 5;\nconsole.log(minutes);",
        "Open the browser console. Type the three lines. Try starting with 20 instead.",
      ],
      [
        "An if statement runs a block when a condition is true. The else block handles the other case.",
        'const score = 7;\nif (score >= 6) {\n  console.log("Passed");\n} else {\n  console.log("Try again");\n}',
        "Predict the result for scores of 5, 6 and 9. Check each prediction in the console.",
      ],
      [
        "An array stores several values in order. A loop lets you use each value without copying the instruction.",
        'const topics = ["HTML", "CSS"];\nfor (const topic of topics) {\n  console.log(topic);\n}',
        "Add a third topic. Check that the loop prints it after CSS.",
      ],
      [
        "An event is something that happens, such as a click. A listener runs a function when that event happens.",
        '<button id="save">Save lesson</button>\n<script>\nconst button = document.querySelector("#save");\nbutton.addEventListener("click", () => {\n  button.textContent = "Saved";\n});\n</script>',
        "Save the example as an HTML file and click the button. Change the message and try again.",
      ],
    ],
  },
];
export const readingChecks = {
  13: [
    [
      "Read the opening and closing h1 tags together. The slash ends the heading. The body holds what you see on the page. The title inside head appears on the browser tab.",
      "Which tag holds the visible page content?",
      "body|<body>",
    ],
    [
      "The h2 starts a section under the main title. Each li becomes one bullet. Both li elements sit inside the same ul.",
      "Which tag marks one list item?",
      "li|<li>",
    ],
    [
      "The words inside the a element are clickable. href gives their destination. If the picture cannot load, its alt text still describes it.",
      "Which attribute gives a link its destination?",
      "href",
    ],
    [
      'The label uses for="topic" because the input has id="topic". Required stops an empty submission. Saving an answer permanently also needs storage.',
      "Which input attribute asks the browser to reject an empty field?",
      "required",
    ],
  ],
  14: [
    [
      "h1 is the selector. color is the property. coral is the value. The browser applies this rule to every h1 on the page.",
      "Which CSS property changes text color?",
      "color",
    ],
    [
      "Read the box from the inside out. With 16px padding, text starts 16 pixels inside the border. Margin moves nearby boxes farther away.",
      "What is the space between content and border called?",
      "padding",
    ],
    [
      "With the default row direction, buttons appear next to one another. Gap creates the same space between neighbors without extra space at either end.",
      "Which property adds space between flex items?",
      "gap",
    ],
    [
      "The first rule always applies. At 700 pixels and above, two fractions share the available space equally. Below that width the grid has one column.",
      "At what minimum width does this example switch to two columns?",
      "700|700px|700 pixels",
    ],
  ],
  15: [
    [
      "The first line stores 10. The second reads 10, adds 5 and stores 15 under the same name. The last line shows the new value.",
      "What number does this example print?",
      "15",
    ],
    [
      "The >= sign means greater than or equal to. A score right on the boundary still passes. Only one of the two messages appears.",
      "What message appears for a score of 6?",
      "passed",
    ],
    [
      "The first time through the loop, topic holds HTML. The second time it holds CSS. The loop stops when the array ends.",
      "What is the second value printed?",
      "css",
    ],
    [
      "querySelector finds the button by its id. The function between braces waits until a click. textContent replaces the visible words on the button.",
      "Which event does this listener wait for?",
      "click",
    ],
  ],
  3: [
    [
      "A list holds several values in square brackets. Here each value is the length of one study session. sum adds 15 + 30 + 20. Add print(total) on the next line to see 65. To find the average, divide total by len(minutes), the number of entries.",
      "What total do the three sessions give?",
      "65|65 minutes",
    ],
    [
      "The loop checks each value in turn. The if line asks whether the value is None. Only that case adds one to missing. Zero is a real measurement, so the program leaves it alone.",
      "Which Python value marks the missing session here?",
      "none",
    ],
    [
      "Each pair holds a subject and its hours. Multiplying a string repeats it. Five # signs make a longer bar than three. To show change across days, a line chart can join the daily values. For separate subjects, use one bar per subject.",
      "Which chart uses separate bars to compare subjects?",
      "bar chart|bar",
    ],
    [
      "A trend is a pattern across time. The two averages are 25 and 30 minutes. Subtracting 25 from 30 shows an increase of 5 minutes. Compare the same group of learners in both months. If the number of beginners changes, a class average alone can give a misleading picture.",
      "What do we call a pattern across time?",
      "trend|a trend",
    ],
  ],
  1: [
    [
      'Badge is the name of a component. label is an input. When you write <Badge label="Math" />, the text Math appears in the span. Use the same Badge again with another label.',
      'What text appears for label="Math"?',
      "math",
    ],
    [
      "saved starts as false. Calling setSaved(true) changes the value and React draws the button again. A parent can still pass in the button title as a prop.",
      "Which function changes saved in the example?",
      "setsaved",
    ],
    [
      "When someone types, onChange reads the new text from the event. setTitle saves that text. value shows it in the input again. Trim spaces before deciding whether a title is empty.",
      "Which event handler receives typed changes here?",
      "onchange",
    ],
    [
      "A hook is a function that can use React state. In this example usePreference would read and save a setting. Both the toolbar and a settings screen can call the same hook.",
      "Which prefix starts a custom React hook name?",
      "use",
    ],
  ],
  2: [
    [
      "Look at the largest words first. They should tell you the purpose of the page. Put related controls close together. Give the main button more contrast so a reader can find the next step.",
      "What term means the difference between light and dark?",
      "contrast",
    ],
    [
      "A type scale is a short list of text sizes. Use the same size for all lesson titles so they feel related. In the example a caption is smaller than the description.",
      "How many pixels is the example description?",
      "16|16px|16 pixels",
    ],
    [
      "A token is a named design value, such as spacing-small. A component uses these values. Document the focus outline so a keyboard user can see which button will respond.",
      "Which outline shows the control selected with a keyboard?",
      "focus|focus outline",
    ],
    [
      "Give one clear task. Watch without pointing to the button. Write what the learner actually did, then change one part of the design and try the task again.",
      "How many learners looked in the profile menu in the example?",
      "3|three",
    ],
  ],
  4: [
    [
      "A class describes one kind of item. Each habit has a title and a complete flag. Boolean means one of two values, true or false. A habit called Read can start with complete set to false.",
      "Which Kotlin type holds true or false?",
      "boolean",
    ],
    [
      "Put two Text items inside Column and the second appears below the first. Use Row to place them side by side. These layouts decide where child items go.",
      "Which layout puts items side by side?",
      "row",
    ],
    [
      "State is a value that can change. Let the parent own the completion flag. When a learner taps the checkbox, send the change back to that parent and redraw the habit.",
      "What do we call a changing value that the screen remembers?",
      "state",
    ],
    [
      "If Read changes to Read daily, the title changes but id 42 stays the same. Store the record after each edit and load it when the app starts again.",
      "Which field stays the same when the title changes?",
      "id|identifier",
    ],
  ],
  5: [
    [
      "Read the time on each line before linking events. An account must exist before a role can be assigned. Note the source of each line so another person can check the order.",
      "At what time was the role assigned?",
      "09:18|9:18",
    ],
    [
      "Identity says who a person is. Permission says what they may do. A learner needs to read lessons. Giving only the rights needed for a task is called least privilege.",
      "What principle gives only the rights needed?",
      "least privilege",
    ],
    [
      "Triage means deciding what needs attention first. Ask how many learners were affected and whether the report has evidence. Record the time before drawing a conclusion.",
      "Which detail tells you when a report happened?",
      "timestamp|time",
    ],
    [
      "Start with what happened. Next say who was affected and for how long. End with the action taken and the next check. Keep guesses separate from things you observed.",
      "How many minutes were reminders interrupted?",
      "20|20 minutes",
    ],
  ],
  6: [
    [
      "Scope is the boundary of the review. Name the team, time period and records covered. Check with the owner before examining records. Stay inside the agreed scope.",
      "What word means the boundary of a review?",
      "scope",
    ],
    [
      "Read the approved rule, then compare it with the staff list. A retired editor no longer needs publishing access. Record which row differs from the approved rule.",
      "Which role can publish under this example policy?",
      "editor|editors",
    ],
    [
      "Evidence lets someone else check a statement. Record the date and the exact record you reviewed. Explain why the difference matters in one short sentence.",
      "How many dormant accounts are in the example?",
      "2|two",
    ],
    [
      "An owner is the person responsible for the fix. A deadline says when it is due. Check a fresh roster afterwards so the action can be marked complete with evidence.",
      "Who is responsible for a corrective action?",
      "owner|the owner",
    ],
  ],
  7: [
    [
      "A label is the category you want the model to return. Read a message about a forgotten password. In this example it belongs to account help. Decide your category names before collecting examples.",
      "What is the name for the category a model predicts?",
      "label|a label",
    ],
    [
      "Write a rule for common cases. Apply it to every example. If two people choose different labels for the same message, compare their reasons and improve the rule.",
      "Which label fits a missing receipt in the example?",
      "billing",
    ],
    [
      "The reference is the correct label a person has checked. Compare it to the model's answer for each row. Count matches and look at the kinds of mistakes.",
      "What do we call the checked label used for comparison?",
      "reference|reference label",
    ],
    [
      "Suppose there are ten actual account-help messages and the classifier finds eight. Recall is 8 divided by 10, or 80 percent. The two missed messages matter even if other categories do well.",
      "What percentage is 8 out of 10?",
      "80|80%|80 percent",
    ],
  ],
  8: [
    [
      "Training examples teach the model. Validation examples check its predictions. Keep future sessions out of training when the job is to predict what happens next.",
      "What is the held-out set used to check predictions called?",
      "validation|validation set|validation data",
    ],
    [
      "If the training sessions last 10, 20 and 30 minutes, their mean is 20. Predicting 20 every time gives a simple starting point that another model can try to improve.",
      "What is the mean of 10, 20 and 30?",
      "20",
    ],
    [
      "Ignore the sign of each error. Add the sizes of the errors, then divide by their count. Here 2 + 4 + 6 gives 12, and 12 divided by 3 gives 4.",
      "What is the mean absolute error in this example?",
      "4|4 minutes",
    ],
    [
      "List the question, your evidence and the limits. Compare performance for different groups. Include one prediction that failed and explain what you would measure next.",
      "What do we call a simple starting prediction for comparison?",
      "baseline|a baseline",
    ],
  ],
  9: [
    [
      "A data dictionary explains each column. Write the name, unit and meaning of an empty cell. Keep the original sheet so you can check every change later.",
      "What unit does weekly_minutes use?",
      "minutes",
    ],
    [
      "Put 10, 12, 15, 18 and 80 in order. The middle value is 15. That middle value is the median. It is less affected by one unusually long session than the mean.",
      "What is the median of the five durations?",
      "15|15 minutes",
    ],
    [
      "If 8 out of 10 learners finish, the rate is 80 percent. A second group with 20 finishes out of 40 has a 50 percent rate. Raw counts alone can hide that difference.",
      "What is the completion rate for 20 of 40 learners?",
      "50|50%|50 percent",
    ],
    [
      "State what the numbers show first. Longer evening sessions could reflect available time or different learners. Name these possibilities and gather more evidence before explaining a cause.",
      "Which cohort recorded longer sessions in the example?",
      "evening|evening cohort",
    ],
  ],
  10: [
    [
      "Trace one request from the browser to the API. The API reads the records it needs and returns a response. A diagram with arrows makes these steps easier to follow.",
      "Which component receives the browser's lesson request here?",
      "api|the api",
    ],
    [
      "Relationships are connections between records. A database can connect learners to courses by id. An object store keeps a large file under a key that you can look up.",
      "What kind of storage suits large individual files here?",
      "object storage|object store",
    ],
    [
      "A metric is a number measured over time. A log describes one event. A trace follows the steps of one request and shows where the time was spent.",
      "Which signal follows one request across services?",
      "trace|a trace",
    ],
    [
      "A unit price tells you the cost of one item. For 10 GB at 2 units per GB per month, multiply 10 by 2. Add the estimates for each resource to get the total.",
      "At 2 units per GB, what is the cost of 10 GB?",
      "20|20 units",
    ],
  ],
  11: [
    [
      "An entity is a kind of thing you keep records about. One member can borrow many books. A loan joins one member to one book on a certain date.",
      "Which record connects a member to a borrowed book?",
      "loan|a loan",
    ],
    [
      "A primary key identifies one row. A foreign key points to a row in another table. A loan with a member_id must point to a member who exists.",
      "Which kind of key points to another table?",
      "foreign key",
    ],
    [
      "books.id identifies a book. loans.book_id points back to it. ON tells the database which values must match. SELECT asks for the title from each matching record.",
      "Which SQL keyword introduces the match condition in this join?",
      "on",
    ],
    [
      "GROUP BY makes a group of rows for each member. COUNT(*) counts the rows inside each group. The result gives one total per member who borrowed a book.",
      "Which SQL function counts rows?",
      "count|count()|count(*)",
    ],
  ],
  12: [
    [
      "Put the request first so the reader knows the decision. Follow with the reason and the next step. Replace vague words such as soon with a specific date or duration.",
      "How many extra days does the example request?",
      "2|two|two days|2 days",
    ],
    [
      "Listen for the goal behind the request. Restate it in your own words. Ask the speaker if you understood before offering a fix.",
      "What kind of listening checks your understanding with the speaker?",
      "active listening",
    ],
    [
      "Point to one thing you observed. Say how it affects the reader. Suggest a change they can actually try. In this case, fewer date labels will create more space.",
      "Which chart details overlap in the example?",
      "labels|chart labels|date labels",
    ],
    [
      "Start with the problem your project solves. Demonstrate one action and its result. End with a question that helps the audience decide what to do next.",
      "How many minutes does the example demo take?",
      "2|two|2 minutes|two minutes",
    ],
  ],
};
