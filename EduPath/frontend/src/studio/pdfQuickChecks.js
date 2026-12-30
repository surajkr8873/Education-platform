// Direct Easy Quick-Check Questions from All 216 EduPath Study Notes PDFs (Sections 01–16)
// Format per item: [question, correctAnswer, [wrong1, wrong2, wrong3], shortSampleForSubjective]

export const PDF_QUICK_CHECKS = {
  // === 01. COMPUTER FUNDAMENTALS ===
  "basic-computer-knowledge": [
    [
      "What is the difference between data and information?",
      "Data is raw input; information is data processed into a meaningful result.",
      [
        "Data and information mean the exact same thing.",
        "Information is raw numbers; data is the final printed report.",
        "Data is only images; information is only text.",
      ],
      "Data is raw input; information is processed meaning",
    ],
    [
      "Is a touchscreen only an input device?",
      "No — it displays output and also accepts touch input.",
      [
        "Yes — it can only send touch clicks to the CPU.",
        "No — it is only an output device like a speaker.",
        "Yes — it replaces RAM inside the computer.",
      ],
      "No, both input and output",
    ],
    [
      "Where should a document be saved so it survives a restart?",
      "On persistent storage, such as an SSD, hard drive, or cloud storage.",
      [
        "Inside RAM memory only.",
        "Inside the clipboard using Ctrl + C.",
        "Inside the CPU cache.",
      ],
      "SSD, hard drive, or cloud storage",
    ],
    [
      "How many bits are normally in one byte?",
      "8 bits",
      ["4 bits", "16 bits", "2 bits"],
      "8 bits",
    ],
    [
      "What happens if an application is closed without saving changes?",
      "Unsaved changes may be lost (unless the app offers auto-recovery).",
      [
        "The computer permanently deletes the entire hard drive.",
        "All unsaved changes are automatically printed.",
        "RAM saves everything permanently after shutdown.",
      ],
      "Unsaved changes may be lost",
    ],
    [
      "Why is a backup better than simply saving a file once?",
      "A separate copy helps recover work after accidental deletion or device failure.",
      [
        "Backups make the computer screen brighter.",
        "Backups double your internet speed.",
        "Saving once removes the file extension.",
      ],
      "Separate copy recovers lost work",
    ],
  ],
  "computer-hardware-and-software": [
    [
      "Is a device driver hardware or software?",
      "Software",
      ["Hardware", "A power cable", "A physical memory chip"],
      "Software",
    ],
    [
      "Does a higher CPU clock speed always mean better overall performance?",
      "No — cores, architecture, memory, and workload also matter.",
      [
        "Yes — clock speed is the only thing that affects speed.",
        "Yes — higher clock speed replaces the need for RAM.",
        "No — CPU speed has nothing to do with running apps.",
      ],
      "No, cores and architecture also matter",
    ],
    [
      "Which component holds open application data temporarily while the PC is on?",
      "RAM",
      ["Printer", "Power Supply Unit (PSU)", "HDMI cable"],
      "RAM",
    ],
    [
      "Which port commonly connects a computer to an external monitor?",
      "HDMI, DisplayPort, or USB-C video",
      ["3.5mm audio jack only", "Ethernet (RJ45) port", "Power wall socket"],
      "HDMI",
    ],
    [
      "Why are device drivers needed on a computer?",
      "They allow the operating system to communicate with hardware devices.",
      [
        "They physically cool down the CPU fan.",
        "They increase monitor screen size.",
        "They replace the motherboard.",
      ],
      "Allow OS to operate hardware",
    ],
    [
      "What should you do before restarting or performing major PC maintenance?",
      "Save your work and back up important files.",
      [
        "Unplug the power cable while saving.",
        "Delete the operating system folder.",
        "Close your eyes and format the SSD.",
      ],
      "Save work and back up files",
    ],
  ],
  "windows-operating-system": [
    [
      "What is the difference between minimizing and closing a window?",
      "Minimizing hides the window while keeping it open; closing exits it.",
      [
        "Both minimizing and closing delete the app from the PC.",
        "Closing hides the app on the taskbar; minimizing uninstalls it.",
        "Minimizing shuts down Windows immediately.",
      ],
      "Minimize hides; close exits",
    ],
    [
      "Which keyboard shortcut copies a selected file or text in Windows?",
      "Ctrl + C",
      ["Ctrl + V", "Alt + F4", "Win + L"],
      "Ctrl + C",
    ],
    [
      "Where do you normally uninstall an application in Windows?",
      "Settings > Apps (or the app's official uninstaller)",
      ["Recycle Bin > Empty", "Taskbar Clock", "Display Wallpaper settings"],
      "Settings > Apps",
    ],
    [
      "Which Windows shortcut locks the screen immediately?",
      "Windows + L",
      ["Ctrl + L", "Win + E", "Ctrl + Z"],
      "Windows + L",
    ],
    [
      "Why is a standard Windows user account useful for everyday work?",
      "It has fewer system privileges, reducing accidental system-wide changes.",
      [
        "It prevents you from saving documents.",
        "It turns off the internet completely.",
        "It deletes File Explorer.",
      ],
      "Fewer privileges, safer daily use",
    ],
    [
      "Why should unknown system processes not be ended casually in Task Manager?",
      "They may be essential for Windows stability or security.",
      [
        "Ending a process turns off the keyboard permanently.",
        "Task Manager cannot close any app.",
        "System processes only control desktop wallpaper color.",
      ],
      "Essential for stability or security",
    ],
  ],
  "linux-operating-system": [
    [
      "What is the difference between the Linux kernel and a distribution?",
      "The kernel is the core; a distribution adds apps and tools to form a complete OS.",
      [
        "A distribution is hardware; the kernel is a browser.",
        "They are two completely unrelated operating systems.",
        "A distribution only runs on Windows.",
      ],
      "Kernel is core; distro is complete OS",
    ],
    [
      "What does the Linux command 'cd ..' do?",
      "Moves up one level to the parent directory.",
      [
        "Deletes the current folder permanently.",
        "Copies all files to the desktop.",
        "Restarts the computer.",
      ],
      "Moves to parent directory",
    ],
    [
      "Which Linux command copies a file while keeping the original?",
      "cp",
      ["rm", "mv", "pwd"],
      "cp",
    ],
    [
      "Why must you be careful with the '>' output redirection operator in Linux?",
      "It can overwrite the contents of an existing file.",
      [
        "It always shuts down the terminal.",
        "It deletes every folder on the disk.",
        "It disconnects Wi-Fi.",
      ],
      "Overwrites existing file contents",
    ],
    [
      "What is the purpose of Linux file permissions?",
      "To control which users or groups can read, write, or execute files.",
      [
        "To change the font size inside a document.",
        "To speed up monitor refresh rate.",
        "To compress images automatically.",
      ],
      "Control who can read, write, or run files",
    ],
    [
      "Why should Linux software be installed from a trusted repository?",
      "To reduce the risk of malicious, unverified, or broken software.",
      [
        "Because repositories are only for text files.",
        "To disable file permissions.",
        "Because trusted repos never require updates.",
      ],
      "Avoid malicious or unverified software",
    ],
  ],
  "file-and-folder-management": [
    [
      "Can a folder contain another folder inside it?",
      "Yes — a folder inside another folder is called a subfolder.",
      [
        "No — folders can only hold text files.",
        "Only on macOS, never on Windows or Linux.",
        "Only after compressing it into a ZIP file.",
      ],
      "Yes, subfolder",
    ],
    [
      "Does simply renaming a file from .jpg to .png actually convert the image?",
      "No — proper image conversion in an editor or tool is required.",
      [
        "Yes — renaming the extension always converts any file format.",
        "Yes — it also shrinks the file size by half.",
        "No — it converts the image into a PDF instead.",
      ],
      "No, proper conversion is required",
    ],
    [
      "How does moving a file differ from copying a file?",
      "Moving changes the file's location; copying creates a second duplicate.",
      [
        "Moving deletes the file permanently; copying renames it.",
        "Copying removes the original; moving leaves two copies.",
        "There is no difference between moving and copying.",
      ],
      "Move relocates; copy duplicates",
    ],
    [
      "Why is YYYY-MM-DD (like 2026-04-15) recommended in filenames?",
      "It sorts files cleanly in chronological date order without confusion.",
      [
        "Operating systems block files without dates.",
        "It automatically encrypts the document.",
        "It reduces the file size to 0 KB.",
      ],
      "Sortable chronological date format",
    ],
    [
      "Does compressing a file into a ZIP guarantee it becomes much smaller?",
      "No — size reduction depends on the file's format and contents.",
      [
        "Yes — every file always shrinks by 90%.",
        "Yes — ZIP removes half the text inside a file.",
        "No — ZIP always makes files 10 times larger.",
      ],
      "No, depends on format and content",
    ],
    [
      "Why is cloud file sync alone not always a complete backup?",
      "Sync can copy accidental deletions or bad edits everywhere immediately.",
      [
        "Cloud sync only works for audio files.",
        "Cloud sync deletes local files after 1 minute.",
        "Sync cannot handle folders.",
      ],
      "Sync replicates accidental deletions",
    ],
  ],
  "internet-and-email": [
    [
      "Is email the same thing as the World Wide Web?",
      "No — email is a separate internet service (though webmail opens in a browser).",
      [
        "Yes — email and websites are identical protocols.",
        "Yes — you cannot send email without creating a website.",
        "No — email works without the Internet.",
      ],
      "No, email is a separate internet service",
    ],
    [
      "What does HTTPS protect when you visit a website?",
      "It encrypts the connection in transit between your browser and the server.",
      [
        "It guarantees the website is 100% honest and never a scam.",
        "It automatically fixes typos in your email.",
        "It removes all ads from the internet.",
      ],
      "Encrypts connection in transit",
    ],
    [
      "Why should you compare more than one source when searching online?",
      "It helps spot mistakes, missing context, or outdated information.",
      [
        "Search engines only show 1 result unless you compare.",
        "Comparing sources increases Wi-Fi signal strength.",
        "Because every website always copies the first result.",
      ],
      "Spot mistakes or outdated info",
    ],
    [
      "Which email field hides recipients' addresses from other recipients?",
      "Bcc",
      ["To", "Cc", "Subject"],
      "Bcc",
    ],
    [
      "Why should you double-check attachments before clicking Send on an email?",
      "To avoid sending a missing, wrong, or unintentionally private file.",
      [
        "Because email cannot send PDF files.",
        "Because attachments delete themselves from your PC.",
        "To change the recipient's email address.",
      ],
      "Avoid wrong or missing files",
    ],
    [
      "Should you share a one-time sign-in code (OTP) with an unexpected caller?",
      "No — never share OTP codes with unexpected callers.",
      [
        "Yes — if they claim to be from customer support.",
        "Yes — as long as they ask politely.",
        "Only if they already know your first name.",
      ],
      "No",
    ],
  ],
  "networking-fundamentals": [
    [
      "What type of network usually connects devices inside a home or classroom?",
      "A LAN (Local Area Network)",
      ["A global WAN", "A satellite orbit", "A USB flash drive"],
      "LAN",
    ],
    [
      "Which network device forwards data packets between different networks (like home to Internet)?",
      "A router",
      ["A monitor", "A keyboard", "A printer"],
      "Router",
    ],
    [
      "What is a default gateway used for in a network?",
      "Forwarding traffic to destinations outside the local network.",
      [
        "Storing passwords for websites.",
        "Printing PDF documents wirelessly.",
        "Formatting a hard drive.",
      ],
      "Forward traffic beyond local network",
    ],
    [
      "Which network service translates a website domain name into an IP address?",
      "DNS",
      ["HTML", "PDF", "USB"],
      "DNS",
    ],
    [
      "Which OSI model layer is associated with IP addressing?",
      "Layer 3 (Network layer)",
      ["Layer 1 (Physical layer)", "Layer 7 (Application layer)", "Layer 2 (MAC only)"],
      "Layer 3",
    ],
    [
      "Does a successful loopback ping (127.0.0.1) prove the Internet is working?",
      "No — it only tests your own device's local networking stack.",
      [
        "Yes — it confirms every website on Earth is reachable.",
        "Yes — it measures your Wi-Fi router's download speed.",
        "No — ping is only used for printing files.",
      ],
      "No, only tests local stack",
    ],
  ],

  // === 02. OFFICE & PRODUCTIVITY TOOLS ===
  "microsoft-word": [
    [
      "What is the difference between Save and Save As in Microsoft Word?",
      "Save updates the current file; Save As creates a new copy or saves to a new location.",
      [
        "Save deletes the document; Save As prints it.",
        "Save As only works for PDF files.",
        "There is no difference between them.",
      ],
      "Save updates file; Save As makes new copy",
    ],
    [
      "Why are Heading Styles better than manually bolding every heading?",
      "They keep formatting consistent and power navigation and Table of Contents.",
      [
        "They automatically translate the document.",
        "Manual bolding is disabled in Word.",
        "Heading styles remove all page numbers.",
      ],
      "Consistent formatting and automatic TOC",
    ],
    [
      "How does a Page Break differ from pressing Enter many times?",
      "A page break cleanly starts a new page even when earlier text changes.",
      [
        "Pressing Enter creates a PDF automatically.",
        "A page break deletes the previous page.",
        "They work identically when text is added above.",
      ],
      "Cleanly starts a new page",
    ],
    [
      "Which Word feature powers an automatic Table of Contents?",
      "Built-in Heading styles",
      ["Track Changes", "Bold text only", "Page Margins"],
      "Heading styles",
    ],
    [
      "What is the purpose of Track Changes in Microsoft Word?",
      "To record edits so reviewers can easily accept or reject them.",
      [
        "To change the document font automatically.",
        "To count how many pages are printed.",
        "To lock the keyboard.",
      ],
      "Record edits for accept or reject",
    ],
    [
      "Why should you inspect an exported PDF after saving from Word?",
      "To verify that layout, page breaks, and text look clean as intended.",
      [
        "Because PDF files delete all headings.",
        "Because Word cannot export more than 1 page.",
        "To convert the PDF back into a video.",
      ],
      "Verify layout and pages",
    ],
  ],
  "microsoft-excel-basic-to-advanced": [
    [
      "In Microsoft Excel, what does the cell address B3 refer to?",
      "Column B, Row 3",
      ["Column 3, Row B", "Sheet B, File 3", "Row 2, Column 3"],
      "Column B, Row 3",
    ],
    [
      "Which Excel function totals all numbers in a selected range?",
      "SUM",
      ["MAX", "COUNT", "IF"],
      "SUM",
    ],
    [
      "What does the absolute reference $F$1 mean in an Excel formula?",
      "Cell F1 stays fixed and does not shift when the formula is copied.",
      [
        "Cell F1 is formatted as US dollars only.",
        "Cell F1 is hidden from the sheet.",
        "Cell F1 gets deleted after copying.",
      ],
      "Absolute reference that stays fixed",
    ],
    [
      "Why do we use FALSE in =VLOOKUP(A2, Table, 2, FALSE) when matching IDs?",
      "It requests an exact match instead of an approximate match.",
      [
        "It hides the formula result.",
        "It deletes duplicate rows automatically.",
        "It converts numbers to text.",
      ],
      "Exact match",
    ],
    [
      "When is the SUMIFS function useful in Excel?",
      "When you want to sum values that meet multiple conditions at once.",
      [
        "When you only want the smallest number.",
        "When you want to draw a pie chart.",
        "When you want to delete blank rows.",
      ],
      "Sum with multiple criteria",
    ],
    [
      "Which chart type generally shows monthly trends over time most clearly?",
      "A line chart",
      ["A blank table", "A text box", "A scatter of random words"],
      "Line chart",
    ],
  ],
  "microsoft-powerpoint": [
    [
      "Which file format preserves editable PowerPoint slides?",
      "PPTX",
      ["JPG", "MP3", "TXT"],
      "PPTX",
    ],
    [
      "Why should a presentation use one consistent theme across slides?",
      "It creates a clear visual hierarchy and avoids distracting the audience.",
      [
        "PowerPoint crashes if two slides have different colors.",
        "Consistent themes hide all text on slides.",
        "Themes automatically shorten the talk.",
      ],
      "Clear unified visual hierarchy",
    ],
    [
      "What is the difference between Transitions and Animations in PowerPoint?",
      "Transitions happen between slides; Animations move objects on a slide.",
      [
        "Transitions are for text; Animations are for saving files.",
        "Animations happen between slides; Transitions print handouts.",
        "They are two names for the exact same feature.",
      ],
      "Transitions between slides; animations on objects",
    ],
    [
      "Which chart type is best for displaying a trend over time on a slide?",
      "A line chart",
      ["A bullet paragraph", "A shape arrow", "Speaker notes"],
      "Line chart",
    ],
    [
      "Do standard PDF exports from PowerPoint keep slide animations?",
      "No — standard PDFs show static slide content without animations.",
      [
        "Yes — all 3D transitions play automatically inside PDFs.",
        "Yes — PDFs also play background music.",
        "No — PDFs export blank white pages.",
      ],
      "No, static slide content",
    ],
    [
      "What should a process arrow communicate in a slide diagram?",
      "A clear direction or relationship between steps.",
      [
        "Random decoration with no meaning.",
        "The total file size of the slide.",
        "The speaker's private notes.",
      ],
      "Direction or relationship between steps",
    ],
  ],
  "microsoft-access": [
    [
      "What is a record in a Microsoft Access table?",
      "One complete row representing an individual item, person, or event.",
      [
        "The title of the whole database file.",
        "A single font setting on a report.",
        "A chart pasted from PowerPoint.",
      ],
      "One row in a table",
    ],
    [
      "Why must a Primary Key uniquely identify every record?",
      "So each row can be found and linked to other tables without confusion.",
      [
        "So every row has the exact same ID number.",
        "To make all text bold in the table.",
        "To prevent creating queries.",
      ],
      "Uniquely identify and link records",
    ],
    [
      "What is a Foreign Key in Microsoft Access?",
      "A field in one table that references the Primary Key of another table.",
      [
        "A password used to open Microsoft Access.",
        "A column stored in a different language.",
        "A deleted table row.",
      ],
      "Field referencing another table's key",
    ],
    [
      "What does the WHERE clause do in an Access SQL query?",
      "It filters records based on a specific condition.",
      [
        "It deletes the entire database.",
        "It changes the font of the report.",
        "It exports the file to PowerPoint.",
      ],
      "Filters records by condition",
    ],
    [
      "What is a Report mainly used for in Microsoft Access?",
      "Presenting database records in a clean, organized, printable format.",
      [
        "Typing raw table schemas.",
        "Connecting to Wi-Fi networks.",
        "Recording audio clips.",
      ],
      "Printable organized summary",
    ],
    [
      "Why should you test major Access database changes on a copy first?",
      "It protects your original records from accidental loss or corruption.",
      [
        "Access only allows edits on copied files.",
        "Copies automatically double the number of rows.",
        "Original files cannot run queries.",
      ],
      "Protects original records",
    ],
  ],
  "google-docs": [
    [
      "Where are Google Docs files saved automatically as you type?",
      "In your online Google Drive cloud storage.",
      [
        "Only inside the Recycle Bin.",
        "On a physical CD drive.",
        "They are never saved until printed.",
      ],
      "Google Drive",
    ],
    [
      "Which Google Docs sharing role allows feedback without directly changing the text?",
      "Commenter",
      ["Editor", "Owner", "Admin"],
      "Commenter",
    ],
    [
      "How does Suggesting Mode differ from Editing Mode in Google Docs?",
      "Suggestions are tracked so the owner can accept or reject each change.",
      [
        "Suggesting mode deletes all comments immediately.",
        "Editing mode prevents typing any text.",
        "Suggesting mode prints the page automatically.",
      ],
      "Suggestions can be accepted or rejected",
    ],
    [
      "Why should you use built-in Heading Styles in Google Docs?",
      "They keep structure clean and generate the Document Outline automatically.",
      [
        "They lock the file so no one can read it.",
        "They disable real-time collaboration.",
        "They convert the document into a spreadsheet.",
      ],
      "Structure and Document Outline",
    ],
    [
      "Why should you preview page layout before exporting a Google Doc?",
      "To catch awkward page breaks, clipped tables, or misplaced images.",
      [
        "To erase version history.",
        "To turn off cloud auto-save.",
        "Because exporting deletes the online copy.",
      ],
      "Catch layout or page-break issues",
    ],
    [
      "Why check an exported DOCX copy as well as a PDF?",
      "Different word processors may display fonts or spacing slightly differently.",
      [
        "Because PDF files cannot contain text.",
        "Because DOCX removes all paragraphs.",
        "Because Google Docs cannot open DOCX.",
      ],
      "Apps may render layout differently",
    ],
  ],
  "google-sheets": [
    [
      "What is a cell range in Google Sheets?",
      "A selected group of cells, such as A2:C10.",
      [
        "The total number of tabs in a browser.",
        "A single font color.",
        "An internet download speed.",
      ],
      "Group of cells like A2:C10",
    ],
    [
      "Which Google Sheets function finds the largest number in a range?",
      "MAX",
      ["MIN", "COUNT", "SUM"],
      "MAX",
    ],
    [
      "What does FALSE do at the end of a VLOOKUP formula in Google Sheets?",
      "It searches for an exact match.",
      [
        "It skips the formula completely.",
        "It deletes unmatched rows.",
        "It sorts the sheet alphabetically.",
      ],
      "Exact match",
    ],
    [
      "Why should you keep a copy of raw data before cleaning a sheet?",
      "So you can verify changes and recover original values if a mistake happens.",
      [
        "Google Sheets requires two identical tabs to run SUM.",
        "Cleaning automatically formats the hard drive.",
        "Raw data cannot be read in browsers.",
      ],
      "Recovery and verification",
    ],
    [
      "What is a Pivot Table used for in Google Sheets?",
      "Grouping and summarizing structured rows into clear totals or averages.",
      [
        "Changing slide transitions.",
        "Drawing freehand cartoons.",
        "Sending bulk emails.",
      ],
      "Grouping and summarizing records",
    ],
    [
      "Why does exporting to CSV not keep everything from a Google Sheet?",
      "CSV stores only plain table values—not formulas, formatting, charts, or extra tabs.",
      [
        "CSV deletes all numbers over 100.",
        "CSV only saves chart images.",
        "CSV cannot be opened in Excel.",
      ],
      "Plain tabular data only, no formulas or charts",
    ],
  ],
  "google-slides": [
    [
      "Why should you plan the order of slides before designing?",
      "It helps the audience follow your explanation smoothly from start to finish.",
      [
        "Google Slides locks slide order after 5 minutes.",
        "Slide order changes your internet speed.",
        "Audiences only read the last slide.",
      ],
      "Helps audience follow clearly",
    ],
    [
      "What is the purpose of strong color contrast on a slide?",
      "To keep text and key visuals clear and easy to read.",
      [
        "To make slides harder to see from the back.",
        "To hide chart labels.",
        "To increase file size.",
      ],
      "Keep text clearly readable",
    ],
    [
      "When is a diagram better than a long paragraph on a slide?",
      "When it shows a process or relationship faster and more clearly.",
      [
        "Never — paragraphs are always better on slides.",
        "Only when there are no words in the deck.",
        "When you want to hide information.",
      ],
      "Communicates process or relationship clearly",
    ],
    [
      "Why is it important to label a chart's units on a slide?",
      "So viewers immediately know what the numbers actually measure.",
      [
        "Charts refuse to display without units.",
        "Units change the slide theme color.",
        "Units remove speaker notes.",
      ],
      "Shows what values measure",
    ],
    [
      "Where should confidential speaker notes NOT appear?",
      "In public or shared copies unless intentionally included.",
      [
        "In your private presenter view.",
        "In your personal preparation draft.",
        "In your own study notes.",
      ],
      "Not in public or shared copies",
    ],
    [
      "What should you check after exporting Google Slides to PDF or PPTX?",
      "Slide layout, fonts, charts, page count, and readability.",
      [
        "Only the file creation date.",
        "Your Wi-Fi password.",
        "Nothing — exported files never change.",
      ],
      "Check layout, fonts, and charts",
    ],
  ],
  "google-forms": [
    [
      "Which Google Forms question type allows picking MORE than one answer?",
      "Checkboxes",
      ["Multiple choice", "Dropdown", "Linear scale"],
      "Checkboxes",
    ],
    [
      "Why should a form avoid asking for unnecessary personal details?",
      "It protects privacy and makes the form faster and easier to complete.",
      [
        "Google Forms only allows 2 questions total.",
        "Personal details break Google Sheets.",
        "Short forms cannot be shared by link.",
      ],
      "Reduces privacy risk and easier to fill",
    ],
    [
      "Why should you test every section branch in Preview before sharing a form?",
      "To make sure respondents reach the right questions and can submit smoothly.",
      [
        "Preview deletes old responses.",
        "Branching disables quiz mode.",
        "Forms cannot open unless previewed 10 times.",
      ],
      "Confirm every path works",
    ],
    [
      "What is an Answer Key used for in Google Forms Quiz mode?",
      "Setting expected correct answers and points for automatic grading.",
      [
        "Locking the form with a password.",
        "Changing the header image.",
        "Exporting slides to PDF.",
      ],
      "Expected answers for scoring",
    ],
    [
      "Why report the total number of responses alongside percentages in summaries?",
      "It gives proper context (e.g., 50% of 2 people is very different from 50% of 200).",
      [
        "Percentages cannot be calculated without 1000 replies.",
        "It hides the summary charts.",
        "Google Forms deletes percentages otherwise.",
      ],
      "Provides context for summaries",
    ],
    [
      "Should a course feedback form ever ask for passwords or OTP codes?",
      "No — those details are sensitive and completely unnecessary.",
      [
        "Yes — to confirm the student's identity.",
        "Yes — if the form is marked Required.",
        "Only in Multiple Choice questions.",
      ],
      "No",
    ],
  ],
  "libreoffice": [
    [
      "Which LibreOffice program is used for spreadsheets?",
      "Calc",
      ["Writer", "Impress", "Draw"],
      "Calc",
    ],
    [
      "What benefit do paragraph styles give in LibreOffice Writer?",
      "Consistent formatting and clean document structure.",
      [
        "They turn a document into a slideshow.",
        "They delete tables automatically.",
        "They require a paid monthly subscription.",
      ],
      "Consistent structure and formatting",
    ],
    [
      "Which Calc function adds up all numbers in a cell range?",
      "SUM",
      ["MIN", "COUNT", "IF"],
      "SUM",
    ],
    [
      "Which native format keeps LibreOffice Impress slides editable?",
      "ODP",
      ["MP4", "PNG", "TXT"],
      "ODP",
    ],
    [
      "Which LibreOffice component helps write formatted mathematical equations?",
      "Math",
      ["Calc", "Impress", "Base"],
      "Math",
    ],
    [
      "Why keep a native ODF copy (.odt/.ods/.odp) when exporting to other formats?",
      "It preserves the original editable source if conversion changes layout.",
      [
        "ODF files cannot be opened in LibreOffice.",
        "Exporting automatically deletes the original file.",
        "ODF files only store plain text.",
      ],
      "Preserves original editable source",
    ],
  ],
  "data-entry": [
    [
      "What is a field in structured data entry?",
      "One single column or attribute of a record, such as Name or Quantity.",
      [
        "The entire Excel workbook file.",
        "A keyboard shortcut for saving.",
        "A printed invoice folder.",
      ],
      "One attribute of a record",
    ],
    [
      "Why should a product code with leading zeros (like 0045) be stored as Text?",
      "To keep the exact leading zeros instead of turning 0045 into 45.",
      [
        "So you can multiply the code by 10.",
        "Text columns take up zero memory.",
        "Numbers cannot contain the digit 4.",
      ],
      "Keep exact leading zeros",
    ],
    [
      "Why must you sort the ENTIRE table instead of sorting just one column?",
      "To keep every row's related fields aligned together without mixing records.",
      [
        "Spreadsheets refuse to sort one column.",
        "Sorting one column changes the font color.",
        "Sorting the whole table deletes headers.",
      ],
      "Keep row fields aligned",
    ],
    [
      "What does reconciliation mean in data entry?",
      "Checking entered records and totals against the source document to spot errors.",
      [
        "Typing as fast as possible without looking back.",
        "Deleting duplicate columns randomly.",
        "Renaming a file from .xlsx to .csv.",
      ],
      "Compare records and totals with source",
    ],
    [
      "What common problem happens when a CSV imports ID codes as numbers?",
      "Leading zeros (like 0012) get dropped.",
      [
        "All text turns uppercase.",
        "The file turns into a PDF.",
        "Dates disappear permanently.",
      ],
      "Leading zeros may be lost",
    ],
    [
      "In professional data entry, what matters even more than raw speed?",
      "Accuracy, completeness, and safe handling of private data.",
      [
        "Using fancy fonts on every cell.",
        "Skipping duplicate checks to save time.",
        "Leaving blank fields empty without checking.",
      ],
      "Accuracy and completeness",
    ],
  ],
  "tally-and-gst-fundamentals": [
    [
      "Why must total Debits equal total Credits for every accounting entry?",
      "Double-entry bookkeeping records equal balancing effects on both sides.",
      [
        "Because Tally only allows positive sales.",
        "To skip creating ledgers.",
        "Because GST is always 50%.",
      ],
      "Double-entry keeps books balanced",
    ],
    [
      "What is a Ledger in TallyPrime?",
      "An individual account used to track transactions for a specific category or party.",
      [
        "A printed barcode scanner.",
        "The company's Wi-Fi password.",
        "A slideshow presentation.",
      ],
      "Individual financial account",
    ],
    [
      "Which voucher is used in Tally to record money paid out?",
      "Payment voucher (F5)",
      ["Receipt voucher (F6)", "Sales voucher (F8)", "Stock journal"],
      "Payment voucher",
    ],
    [
      "Does a balanced Trial Balance guarantee there are zero accounting mistakes?",
      "No — entries could still use the wrong account or miss a transaction.",
      [
        "Yes — a balanced total means every entry is 100% error-free.",
        "Yes — Tally automatically audits bank statements.",
        "No — Trial Balance never balances.",
      ],
      "No, wrong accounts or omissions can still exist",
    ],
    [
      "What does IGST stand for?",
      "Integrated Goods and Services Tax",
      [
        "Internal General Sales Total",
        "Instant Government Stock Transfer",
        "Income & Gross Salary Tax",
      ],
      "Integrated Goods and Services Tax",
    ],
    [
      "Is every GST tax paid on purchases automatically eligible for Input Tax Credit (ITC)?",
      "No — eligibility depends on GST rules and legal conditions.",
      [
        "Yes — every personal expense qualifies for ITC.",
        "Yes — even without a valid invoice.",
        "No — ITC is never allowed for any business.",
      ],
      "No, depends on GST eligibility rules",
    ],
  ],

  // === 03. PROGRAMMING LANGUAGES ===
  "c": [
    [
      "What is the purpose of #include <stdio.h> in a C program?",
      "It gives access to standard input/output functions like printf and scanf.",
      [
        "It adds graphic animations to C.",
        "It connects the program to a database.",
        "It is a comment ignored by the compiler.",
      ],
      "Standard I/O declarations like printf",
    ],
    [
      "What does integer division 17 / 4 produce in C?",
      "4",
      ["4.25", "5", "1"],
      "4",
    ],
    [
      "Which operator checks equality in C rather than assigning a value?",
      "==",
      ["=", "+=", "!"],
      "==",
    ],
    [
      "How does C normally pass arguments into a function?",
      "By value (passing a copy)",
      ["By cloud link", "By deleting the caller variable", "Always as strings"],
      "By value",
    ],
    [
      "Why must an ordinary C string end with a null terminator ('\\0')?",
      "It marks the exact end of the character string in memory.",
      [
        "It turns all letters into uppercase.",
        "It deletes the string after printing.",
        "It converts the string into an integer.",
      ],
      "Marks the end of the string",
    ],
    [
      "What does a struct allow you to group together in C?",
      "Named fields of different data types inside one record.",
      [
        "Only identical integers like an array.",
        "Only comments and whitespace.",
        "Only compiler warning flags.",
      ],
      "Named fields of different types",
    ],
  ],
  "c-plus-plus": [
    [
      "What does std::cout do in C++?",
      "Writes formatted output to the console (standard output).",
      [
        "Reads a file from the Internet.",
        "Sorts a vector in ascending order.",
        "Declares a constant integer.",
      ],
      "Writes output to console",
    ],
    [
      "How does the 'auto' keyword determine a variable's type in C++?",
      "From its initializer value at compile time.",
      [
        "Randomly while the program is running.",
        "It always makes the variable a string.",
        "By asking the user to type the type.",
      ],
      "From its initializer at compile time",
    ],
    [
      "What is a key benefit of using a const reference parameter (const T&) in C++?",
      "It avoids copying large objects while preventing accidental changes.",
      [
        "It automatically deletes the object after reading.",
        "It makes the variable global.",
        "It converts numbers to text.",
      ],
      "Avoids copying and prevents modification",
    ],
    [
      "Which C++ STL container gives a dynamically resizable array?",
      "std::vector",
      ["int[5] fixed array", "std::cout", "char"],
      "std::vector",
    ],
    [
      "What does making class fields 'private' help enforce in C++?",
      "Encapsulation—protecting internal details from direct outside edits.",
      [
        "Hiding the source file on GitHub.",
        "Making the program run twice as slowly.",
        "Preventing constructors from running.",
      ],
      "Encapsulation",
    ],
    [
      "What does RAII connect resource cleanup to in C++?",
      "The lifetime of an owning object (auto-cleaned when it leaves scope).",
      [
        "Pressing Ctrl + C manually.",
        "Restarting the operating system.",
        "Commenting out all destructors.",
      ],
      "Lifetime of an owning object",
    ],
  ],
  "python": [
    [
      "Why is indentation important in Python?",
      "It defines code blocks inside if, for, while, and def.",
      [
        "It is only decorative and ignored by Python.",
        "It makes print() output bold text.",
        "It turns lines into comments.",
      ],
      "Defines code blocks",
    ],
    [
      "What data type does Python's input() function always return?",
      "A string (str)",
      ["An integer (int)", "A float", "A boolean"],
      "string",
    ],
    [
      "What is the difference between print() and return in Python?",
      "print() displays output on screen; return sends a value back to the caller.",
      [
        "return prints text; print() exits the program.",
        "They do the exact same thing.",
        "print() can only show numbers; return only shows text.",
      ],
      "print displays; return passes value back",
    ],
    [
      "Which Python collection maps keys to values?",
      "Dictionary (dict)",
      ["Tuple", "Set", "Integer"],
      "Dictionary",
    ],
    [
      "Why is it good practice to catch specific exceptions (like ValueError) in Python?",
      "It handles expected errors cleanly without hiding unrelated bugs.",
      [
        "Python does not allow naming exceptions.",
        "It skips running the try block.",
        "It automatically fixes syntax errors.",
      ],
      "Handles expected errors without hiding bugs",
    ],
    [
      "What does the 'with open(...)' statement guarantee for a file in Python?",
      "It automatically closes the file when the block ends, even if an error happens.",
      [
        "It deletes the file after reading.",
        "It uploads the file to the Internet.",
        "It keeps the file open forever.",
      ],
      "Automatically closes the file",
    ],
  ],
  "java": [
    [
      "Which command compiles Main.java into Java bytecode?",
      "javac Main.java",
      ["java Main.java only", "python Main.java", "gcc Main.java"],
      "javac Main.java",
    ],
    [
      "How should you compare the text contents of two Strings in Java?",
      "Using .equals() (with null safety)",
      ["Using =", "Using +", "Using length()"],
      "equals",
    ],
    [
      "What does an array's .length field represent in Java?",
      "Its fixed number of elements.",
      [
        "The largest number inside the array.",
        "The memory address of the CPU.",
        "The number of classes in the project.",
      ],
      "Fixed number of elements",
    ],
    [
      "Why make class fields 'private' in Java?",
      "To control how internal state is read or updated (encapsulation).",
      [
        "So methods inside the same class cannot use them.",
        "So Java skips compiling the class.",
        "To make every field equal to 0.",
      ],
      "Control access to state",
    ],
    [
      "Which Java collection stores key-value pairs?",
      "HashMap (Map)",
      ["ArrayList", "int[]", "Scanner"],
      "HashMap",
    ],
    [
      "Which exception can Integer.parseInt() throw if given invalid text like \"abc\"?",
      "NumberFormatException",
      ["FileNotFoundException", "OutOfMemoryError", "NullPrintException"],
      "NumberFormatException",
    ],
  ],
  "javascript": [
    [
      "What does 'const' prevent in JavaScript?",
      "Reassigning the variable binding to a different value.",
      [
        "Reading the variable inside a function.",
        "Printing the variable with console.log().",
        "Using the variable inside an if statement.",
      ],
      "Reassigning the binding",
    ],
    [
      "Why should you prefer === over == in ordinary JavaScript comparisons?",
      "=== checks both value and type without unexpected automatic type conversion.",
      [
        "== is not valid JavaScript syntax.",
        "=== only works with strings.",
        "== always returns false.",
      ],
      "Avoids implicit type coercion",
    ],
    [
      "What value does a regular JavaScript function return if it finishes without a return statement?",
      "undefined",
      ["0", "false", "\"\""],
      "undefined",
    ],
    [
      "Which JavaScript array method creates a new array with only matching items?",
      "filter",
      ["push", "pop", "join"],
      "filter",
    ],
    [
      "Which DOM property safely displays plain user text without executing HTML?",
      "textContent",
      ["eval", "document.write", "window.location"],
      "textContent",
    ],
    [
      "What does an 'async' function ALWAYS return in JavaScript?",
      "A Promise",
      ["A number", "An array", "null"],
      "Promise",
    ],
  ],
  "typescript": [
    [
      "What language does TypeScript compile into so browsers and Node can run it?",
      "JavaScript",
      ["Python", "C++", "SQL"],
      "JavaScript",
    ],
    [
      "Why should you narrow a union type (like string | number) before calling type-specific methods?",
      "Because only the matching member type supports that method.",
      [
        "Union types cannot be used in functions.",
        "TypeScript deletes union variables at runtime.",
        "Narrowing turns every value into a boolean.",
      ],
      "Only matching type supports those methods",
    ],
    [
      "What does a question mark (?) on an interface property mean in TypeScript?",
      "The property is optional.",
      [
        "The property is private.",
        "The property must be a number.",
        "The property causes a compiler error.",
      ],
      "Optional property",
    ],
    [
      "Why is a Generic type (<T>) better than using 'any'?",
      "It keeps exact type safety and relationships at compile time.",
      [
        "Generics disable all type checking.",
        "Generics only work for booleans.",
        "any is stricter than Generics.",
      ],
      "Preserves type checking",
    ],
    [
      "Why is 'unknown' safer than 'any' for external data in TypeScript?",
      "It requires checking or narrowing the type before using it.",
      [
        "unknown lets you call any method without checking.",
        "unknown automatically fixes bad JSON.",
        "any is only for numbers.",
      ],
      "Requires checking or narrowing first",
    ],
    [
      "Why are runtime tests still needed in a TypeScript project?",
      "Types check structure at compile time, not all runtime logic or external inputs.",
      [
        "TypeScript does not check types at all.",
        "Browsers refuse to run TypeScript output without tests.",
        "Runtime tests replace the compiler.",
      ],
      "Types do not verify every runtime behavior",
    ],
  ],
  "c-sharp": [
    [
      "Which command builds and runs a .NET C# console project?",
      "dotnet run",
      ["npm start", "javac run", "python main.cs"],
      "dotnet run",
    ],
    [
      "Does using 'var' make a C# variable dynamically typed?",
      "No — C# still infers its exact static type at compile time.",
      [
        "Yes — it can switch between int and string later.",
        "Yes — var disables the C# compiler.",
        "No — var can only hold strings.",
      ],
      "No, type inferred at compile time",
    ],
    [
      "What is a main difference between a C# array and List<T>?",
      "An array has fixed length; List<T> can grow or shrink.",
      [
        "List<T> can only hold 10 items.",
        "Arrays automatically grow forever.",
        "List<T> cannot store integers.",
      ],
      "Array fixed length; List can grow or shrink",
    ],
    [
      "What does '{ get; private set; }' allow on a C# property?",
      "Outside code can read the value, while only the class itself can change it.",
      [
        "Nobody can read or write the value.",
        "Any external file can overwrite the value.",
        "The property is deleted after reading.",
      ],
      "Public read, private write",
    ],
    [
      "What does .Where(...) do in C# LINQ?",
      "Selects elements that satisfy a given condition.",
      [
        "Adds all numbers together.",
        "Deletes the database table.",
        "Prints a file to the printer.",
      ],
      "Selects elements matching condition",
    ],
    [
      "What does Task<int> represent in C#?",
      "An asynchronous operation that will produce an integer result.",
      [
        "A list of integer errors.",
        "A synchronous for loop.",
        "A fixed-size integer array.",
      ],
      "Async operation returning an int",
    ],
  ],
  "go": [
    [
      "Which package name defines an executable Go program?",
      "package main",
      ["package run", "package start", "package app"],
      "package main",
    ],
    [
      "Which short syntax declares and infers a local variable in Go?",
      ":=",
      ["=>", "===", "::"],
      ":=",
    ],
    [
      "In Go's map lookup (val, ok := m[k]), what does the second result 'ok' tell you?",
      "Whether the key actually exists in the map.",
      [
        "The total number of keys in the map.",
        "Whether the map is sorted.",
        "The memory size in bytes.",
      ],
      "Whether the key exists",
    ],
    [
      "Do you need an explicit 'implements' keyword to satisfy an interface in Go?",
      "No — simply having the required methods satisfies the interface automatically.",
      [
        "Yes — Go requires 'implements InterfaceName'.",
        "Go does not support interfaces.",
        "Only inside package test.",
      ],
      "No, implicit via matching methods",
    ],
    [
      "How does Go commonly signal a recoverable error from a function?",
      "By returning an explicit error value.",
      [
        "By throwing a Java-style exception.",
        "By shutting down the computer.",
        "By printing nothing and returning 0.",
      ],
      "Returning an error value",
    ],
    [
      "Why might receiving from a Go channel block?",
      "It waits until a sender sends a value or buffered data is available.",
      [
        "Because channels can only send strings.",
        "Because Go has no loops.",
        "Because channels always crash after 1 second.",
      ],
      "Waits for a sender or buffered value",
    ],
  ],
  "rust": [
    [
      "What does Cargo help manage in Rust?",
      "Rust projects, builds, dependencies, and tests.",
      [
        "Only HTML stylesheets.",
        "Only SQL databases.",
        "Operating system desktop wallpapers.",
      ],
      "Projects, builds, dependencies, tests",
    ],
    [
      "How do you make a variable binding mutable in Rust?",
      "Use let mut",
      ["Use var", "Use const mut", "Use change"],
      "let mut",
    ],
    [
      "Why borrow a String (&String / &str) instead of moving it into a function?",
      "So the function can read it without taking ownership away from the caller.",
      [
        "Because Rust cannot pass strings by value.",
        "Borrowing makes the string shorter.",
        "Moving always deletes the program.",
      ],
      "Read without taking ownership",
    ],
    [
      "What does String::len() count in Rust?",
      "The number of UTF-8 bytes in the string.",
      [
        "The number of words separated by spaces.",
        "Always the number of visual emojis.",
        "The number of lines in the file.",
      ],
      "UTF-8 bytes",
    ],
    [
      "Which Rust type represents a value that may be present or absent?",
      "Option<T>",
      ["null", "Void", "Empty"],
      "Option<T>",
    ],
    [
      "What does Err(...) represent inside Rust's Result<T, E>?",
      "A recoverable failure value.",
      [
        "A successful return value.",
        "An empty vector.",
        "A compile-time comment.",
      ],
      "Recoverable failure",
    ],
  ],
  "kotlin": [
    [
      "Which keyword declares a function in Kotlin?",
      "fun",
      ["def", "function", "fn"],
      "fun",
    ],
    [
      "How does 'val' differ from 'var' in Kotlin?",
      "val cannot be reassigned; var can be reassigned.",
      [
        "var cannot be reassigned; val can.",
        "val is only for numbers; var is only for text.",
        "There is no difference.",
      ],
      "val read-only; var mutable",
    ],
    [
      "Which Kotlin collection function transforms every element into a new list?",
      "map",
      ["println", "var", "null"],
      "map",
    ],
    [
      "What does the Elvis operator (?:) do in Kotlin?",
      "Provides a default fallback value when the left side is null.",
      [
        "Multiplies two integers.",
        "Declares a new class.",
        "Loops 10 times.",
      ],
      "Fallback when left side is null",
    ],
    [
      "What does \"abc\".toIntOrNull() return in Kotlin?",
      "null",
      ["0", "-1", "Crashes immediately"],
      "null",
    ],
    [
      "Which keyword marks a suspending coroutine function in Kotlin?",
      "suspend",
      ["async_fn", "wait", "thread"],
      "suspend",
    ],
  ],
  "swift": [
    [
      "Which keyword declares a constant in Swift?",
      "let",
      ["var", "final", "def"],
      "let",
    ],
    [
      "Which numbers does the Swift half-open range 1..<3 produce?",
      "1 and 2",
      ["1, 2, and 3", "0, 1, and 2", "2 and 3"],
      "1 and 2",
    ],
    [
      "Why do Swift dictionary lookups return an Optional?",
      "Because the requested key might not exist in the dictionary.",
      [
        "Because dictionaries cannot store strings.",
        "Because Swift has no arrays.",
        "To make every value equal to 0.",
      ],
      "Key may not be present",
    ],
    [
      "What does the ?? operator provide in Swift?",
      "A fallback default value when an Optional is nil.",
      [
        "A division remainder.",
        "A comment line.",
        "A loop counter.",
      ],
      "Fallback for nil optional",
    ],
    [
      "What is a main difference between a struct and a class in Swift?",
      "Structs are value types (copied); classes are reference types (shared).",
      [
        "Structs cannot have properties.",
        "Classes cannot have methods.",
        "Structs only exist in Objective-C.",
      ],
      "Structs are value types; classes are reference types",
    ],
    [
      "What must the 'else' branch of a Swift 'guard' statement do?",
      "Exit the current scope (for example using return or throw).",
      [
        "Continue running the very next line.",
        "Print \"OK\" and keep going.",
        "Declare a new struct.",
      ],
      "Exit current scope with return or throw",
    ],
  ],
  "dart": [
    [
      "What is the usual entry function of a Dart program?",
      "main()",
      ["start()", "init()", "runApp() only"],
      "main",
    ],
    [
      "What does the type 'String?' mean in Dart?",
      "Either a String value or null.",
      [
        "A string that cannot be empty.",
        "A list of strings.",
        "A boolean true/false value.",
      ],
      "String or null",
    ],
    [
      "Which Dart collection stores only unique elements with no duplicates?",
      "Set",
      ["List", "int", "String"],
      "Set",
    ],
    [
      "What is the purpose of ?? in Dart?",
      "It supplies a fallback default value when the left side is null.",
      [
        "It adds two lists together.",
        "It declares a class constructor.",
        "It comments out code.",
      ],
      "Fallback when null",
    ],
    [
      "How does a Dart Stream differ from a Future?",
      "A Stream can emit multiple events over time; a Future completes once.",
      [
        "A Future emits multiple values; a Stream emits none.",
        "Streams only work offline.",
        "They are identical classes.",
      ],
      "Stream delivers multiple events over time",
    ],
    [
      "What does int.tryParse(\"hello\") return in Dart?",
      "null",
      ["0", "Throws fatal crash", "\"hello\""],
      "null",
    ],
  ],
  "flutter": [
    [
      "Which programming language does Flutter use?",
      "Dart",
      ["PHP", "Ruby", "C"],
      "Dart",
    ],
    [
      "Which Flutter widget arranges child widgets vertically top-to-bottom?",
      "Column",
      ["Row", "Text", "Icon"],
      "Column",
    ],
    [
      "What does setState() tell Flutter to do?",
      "Schedule rebuilding the widget to reflect updated state on screen.",
      [
        "Close the mobile app.",
        "Delete pubspec.yaml.",
        "Uninstall Dart.",
      ],
      "Rebuild widget with updated state",
    ],
    [
      "Why should a Flutter form validate empty text before saving?",
      "To prevent saving incomplete or meaningless records.",
      [
        "Because TextField crashes if text is not empty.",
        "Validation changes the app icon.",
        "Forms only accept numbers.",
      ],
      "Prevent incomplete records",
    ],
    [
      "What should an async Flutter UI display when loading fails?",
      "A clear error message and a helpful recovery/retry option.",
      [
        "A permanently frozen blank screen.",
        "Raw internal memory addresses.",
        "Nothing at all.",
      ],
      "Clear error state and recovery action",
    ],
    [
      "Why are widget tests useful in Flutter?",
      "They verify UI behavior and button taps automatically in a test environment.",
      [
        "They replace the need for Dart.",
        "They upload screenshots to social media.",
        "They disable Hot Reload.",
      ],
      "Verify UI behavior and interactions",
    ],
  ],
  "php": [
    [
      "Which CLI command runs a PHP file named main.php?",
      "php main.php",
      ["run main.php", "javac main.php", "node main.php"],
      "php main.php",
    ],
    [
      "Which operator joins (concatenates) two strings in PHP?",
      "The dot operator (.)",
      ["The & operator", "The * operator", "The -> operator"],
      ".",
    ],
    [
      "What does array_filter() do in PHP?",
      "Keeps only array entries that match a callback condition.",
      [
        "Sorts the array in reverse.",
        "Deletes the PHP file.",
        "Converts an array into an integer.",
      ],
      "Keeps matching entries",
    ],
    [
      "Which expression refers to the current object inside a PHP class method?",
      "$this",
      ["self()", "me", "@this"],
      "$this",
    ],
    [
      "Why should you escape untrusted plain text before displaying it in HTML?",
      "To stop it from being interpreted as unsafe HTML or scripts (XSS).",
      [
        "To make the text invisible.",
        "Because PHP cannot print strings.",
        "To convert HTML into SQL.",
      ],
      "Prevent unsafe HTML/XSS",
    ],
    [
      "Why validate data after decoding JSON in PHP?",
      "Valid JSON syntax might still be missing expected fields or have wrong types.",
      [
        "Because json_decode() never returns arrays.",
        "JSON can only hold booleans.",
        "To re-encode it into XML.",
      ],
      "Verify expected structure and types",
    ],
  ],
  "ruby": [
    [
      "Which syntax inserts a variable or expression inside a double-quoted Ruby string?",
      "#{expression}",
      ["${expression}", "{{expression}}", "%(expression)"],
      "#{expression}",
    ],
    [
      "Which two values are falsey in Ruby conditions?",
      "false and nil",
      ["0 and empty string \"\"", "false and 0", "nil and []"],
      "false and nil",
    ],
    [
      "Which Ruby array method returns a new transformed array?",
      "map",
      ["puts", "def", "end"],
      "map",
    ],
    [
      "Which symbol prefix marks an instance variable inside a Ruby class?",
      "@",
      ["$", "#", "&"],
      "@",
    ],
    [
      "Why practice file writing inside a dedicated practice folder?",
      "To avoid accidentally overwriting important existing files.",
      [
        "Ruby refuses to write outside Desktop.",
        "Practice folders double execution speed.",
        "To disable JSON parsing.",
      ],
      "Avoid overwriting important files",
    ],
    [
      "What does a unit test help confirm in Ruby?",
      "That expected behavior holds for the checked inputs.",
      [
        "That the code has zero comments.",
        "That the program never needs updates.",
        "That Ruby runs inside HTML.",
      ],
      "Expected behavior holds",
    ],
  ],
  "r": [
    [
      "Which R function combines multiple values into a vector?",
      "c()",
      ["vec()", "list_only()", "sum()"],
      "c",
    ],
    [
      "What is the first positive index of a vector in R?",
      "1",
      ["0", "-1", "2"],
      "1",
    ],
    [
      "Which R function checks which entries are missing (NA)?",
      "is.na()",
      ["mean()", "barplot()", "c()"],
      "is.na",
    ],
    [
      "What does the median represent in statistics and R?",
      "The middle value in ordered data (or midpoint of the two middle values).",
      [
        "The largest number in the dataset.",
        "The total sum of all rows.",
        "The count of missing NA values.",
      ],
      "Middle value in ordered data",
    ],
    [
      "Which R plot is best for comparing category totals like study minutes per subject?",
      "A bar chart (barplot)",
      ["A single number", "A blank CSV", "An NA vector"],
      "Bar chart",
    ],
    [
      "Why separate training data from evaluation/test data when modeling in R?",
      "To fairly measure how well the model works on unseen data.",
      [
        "Because R cannot fit more than 10 rows.",
        "To make accuracy always 100%.",
        "To delete missing values automatically.",
      ],
      "Measure performance on unseen data",
    ],
  ],
  "scala": [
    [
      "Which keyword creates a non-reassignable value binding in Scala?",
      "val",
      ["var", "mut", "let"],
      "val",
    ],
    [
      "What does an 'if' expression return in Scala?",
      "The value of the selected branch.",
      [
        "Always nothing (void).",
        "Always a boolean false.",
        "A compiler warning.",
      ],
      "Value of selected branch",
    ],
    [
      "What does .filter(...) return on a Scala collection?",
      "A new collection containing only elements matching the condition.",
      [
        "The original list deleted in place.",
        "Only the first index number.",
        "A string error.",
      ],
      "Collection of matching elements",
    ],
    [
      "What does a Scala case class's .copy() method let you do?",
      "Create a modified copy while keeping the other fields unchanged.",
      [
        "Mutate global variables.",
        "Delete the class file.",
        "Convert Scala to Python.",
      ],
      "Create modified copy keeping other fields",
    ],
    [
      "What are the two variants of Scala's Option type?",
      "Some and None",
      ["True and False", "Yes and No", "Null and Empty"],
      "Some and None",
    ],
    [
      "Why separate pure calculations from I/O in Scala?",
      "Pure functions are much easier to test, reason about, and reuse.",
      [
        "Scala cannot print to the console.",
        "Pure functions never take arguments.",
        "I/O is forbidden in JVM languages.",
      ],
      "Easier to test and reuse",
    ],
  ],
  "bash-and-shell": [
    [
      "Which shell command prints your current working directory?",
      "pwd",
      ["rm", "mv", "cat"],
      "pwd",
    ],
    [
      "Why should shell variable expansions usually be double-quoted (\"$var\")?",
      "To preserve spaces and prevent unwanted word splitting or wildcard expansion.",
      [
        "Because Bash ignores unquoted variables completely.",
        "Double quotes make the variable read-only.",
        "Double quotes convert numbers to PDFs.",
      ],
      "Preserve spaces and prevent splitting",
    ],
    [
      "Which exit status number normally means a shell command succeeded?",
      "0",
      ["1", "404", "-1"],
      "0",
    ],
    [
      "What does command substitution $(...) capture in Bash?",
      "The standard output text printed by the command inside.",
      [
        "The user's login password.",
        "Only deleted filenames.",
        "The CPU temperature.",
      ],
      "Command standard output",
    ],
    [
      "Why should you be careful with single '>' redirection in a shell script?",
      "It overwrites the entire contents of an existing target file.",
      [
        "It always fails on Linux.",
        "It shuts down the terminal.",
        "It only works on folders.",
      ],
      "Overwrites existing file",
    ],
    [
      "What does 'bash -n script.sh' check?",
      "Checks shell script syntax without executing any commands.",
      [
        "Runs the script with root privileges.",
        "Deletes all empty lines in script.sh.",
        "Compresses script.sh into a ZIP.",
      ],
      "Checks syntax without running",
    ],
  ],
  "solidity": [
    [
      "What does a Solidity 'pragma' line specify?",
      "Compatible Solidity compiler versions.",
      [
        "The user's wallet password.",
        "The total supply of Bitcoin.",
        "The webpage CSS color.",
      ],
      "Compatible compiler versions",
    ],
    [
      "What does the 'pure' keyword mean on a Solidity function?",
      "The function neither reads nor modifies contract state.",
      [
        "The function deletes all contract balances.",
        "The function can only be called once.",
        "The function skips compiler checks.",
      ],
      "Neither reads nor modifies state",
    ],
    [
      "Does marking a state variable 'private' keep it secret on a public blockchain?",
      "No — blockchain storage can still be inspected publicly.",
      [
        "Yes — it encrypts the value automatically with AES.",
        "Yes — nobody on Earth can view it.",
        "No — private variables cannot hold numbers.",
      ],
      "No",
    ],
    [
      "Why can an extra 'exists' flag be helpful alongside a Solidity mapping?",
      "Because a missing key returns default zero values, just like a real zero entry.",
      [
        "Because mappings can only store 1 key.",
        "To make the contract compile faster.",
        "Mappings do not support uint keys.",
      ],
      "Missing keys return default values",
    ],
    [
      "Why should Solidity tests also check rejected/invalid inputs?",
      "To confirm validation rules (like require) properly block bad values.",
      [
        "To make every transaction fail on mainnet.",
        "Because valid inputs cannot be tested.",
        "To turn off compiler version checks.",
      ],
      "Confirm validation rejects invalid inputs",
    ],
    [
      "Which Solidity data location stores temporary data only during execution?",
      "memory",
      ["storage", "blockchain", "disk"],
      "memory",
    ],
  ],
  "blood": [
    [
      "Why should Blood learners always check the latest official documentation?",
      "Because Blood and its toolchain are still experimental and evolving.",
      [
        "Because Blood has not changed since 1985.",
        "Because Blood runs only inside Microsoft Word.",
        "Because Blood has no functions.",
      ],
      "Language and toolchain are still evolving",
    ],
    [
      "In Blood function syntax 'pub fn add(a: i32, b: i32) -> i32', what does '-> i32' describe?",
      "The function's signed 32-bit integer return type.",
      [
        "A comment ignored by the compiler.",
        "The file name of the source code.",
        "A loop running 32 times.",
      ],
      "Signed 32-bit integer return type",
    ],
    [
      "What is a struct useful for in Blood?",
      "Grouping related named fields into a single custom type.",
      [
        "Deleting unused namespaces.",
        "Connecting directly to Wi-Fi.",
        "Printing HTML web pages.",
      ],
      "Grouping related named fields",
    ],
    [
      "Which kind of borrow is used when a Blood function needs to write to a borrowed value?",
      "An exclusive mutable borrow.",
      [
        "A read-only constant string.",
        "A namespace declaration.",
        "A comment line.",
      ],
      "Exclusive mutable borrow",
    ],
    [
      "What is an advantage of declaring explicit effects/service requirements in Blood?",
      "Dependencies become visible in signatures and easier to control in tests.",
      [
        "It hides all errors from the developer.",
        "It removes all data types from the program.",
        "It turns Blood into a spreadsheet.",
      ],
      "Visible dependencies, easier testing",
    ],
    [
      "Should unexecuted experimental Blood examples be treated as production-ready?",
      "No — verify them against a compatible toolchain and current documentation.",
      [
        "Yes — deploy them immediately to banking servers.",
        "Yes — experimental code never changes.",
        "No — Blood cannot define functions.",
      ],
      "No, verify with compatible toolchain",
    ],
  ],
  "rattle": [
    [
      "Is Rattle itself a standalone programming language?",
      "No — it is a graphical data science and data mining tool built on R.",
      [
        "Yes — it is a compiled C replacement.",
        "Yes — it is a mobile game engine.",
        "No — it is a web browser for Linux.",
      ],
      "No, graphical data science tool using R",
    ],
    [
      "Why should you exclude an arbitrary record ID column from model predictors in Rattle?",
      "It has no real predictive meaning and can cause spurious patterns or leakage.",
      [
        "Rattle cannot load CSV files with ID columns.",
        "ID columns make charts invisible.",
        "ID columns always improve test accuracy.",
      ],
      "Avoid meaningless patterns or leakage",
    ],
    [
      "Why inspect missing values before fitting a model in Rattle?",
      "Missing data can bias results or disrupt model fitting.",
      [
        "Missing values automatically convert CSV to PDF.",
        "Models always ignore all columns if one value is missing.",
        "To rename the Dataset tab.",
      ],
      "Missing data can bias or disrupt models",
    ],
    [
      "Why should scaling and preprocessing rules be learned ONLY from training data?",
      "To keep evaluation/test data independent and prevent data leakage.",
      [
        "Because test data cannot be stored in R.",
        "To make training slower.",
        "So boxplots look taller.",
      ],
      "Keep evaluation data independent",
    ],
    [
      "What is the difference between Regression and Classification?",
      "Regression predicts a numeric value; Classification predicts categories/classes.",
      [
        "Classification predicts continuous numbers; Regression predicts colors.",
        "They are two names for CSV loading.",
        "Neither can be run in Rattle.",
      ],
      "Regression predicts numbers; classification predicts categories",
    ],
    [
      "In the Rattle PDF evaluation example where 3 of 4 predictions match actual values, what is the accuracy?",
      "75% (3 of 4)",
      ["25% (1 of 4)", "50% (2 of 4)", "100% (4 of 4)"],
      "75%",
    ],
  ],

  // === 04. DATA STRUCTURES & ALGORITHMS ===
  "programming-logic": [
    [
      "Why is a loop invariant useful when writing algorithms?",
      "It connects each step to the desired result and helps prove the code is correct.",
      [
        "It forces the loop to run forever.",
        "It deletes all variables after each pass.",
        "It replaces the need for functions.",
      ],
      "Connects steps to prove correctness",
    ],
    [
      "In Python DSA logic, what is the difference between / and //?",
      "/ returns decimal (true) division; // returns whole-number floor division.",
      [
        "// multiplies numbers; / subtracts them.",
        "/ is a comment; // is addition.",
        "They always return the exact same integer.",
      ],
      "/ is true division; // is floor division",
    ],
    [
      "What should your function do when an empty list [] is allowed as input?",
      "Define and test a clear return value or explicit error for the empty case.",
      [
        "Ignore empty lists and hope it never happens.",
        "Always crash with an index error.",
        "Return a random string.",
      ],
      "Specify and test defined result",
    ],
    [
      "Why compare a fast algorithm against a simple brute-force oracle on small inputs?",
      "It quickly catches hidden bugs or edge-case mismatches.",
      [
        "Brute force is always faster than optimized code.",
        "Oracles automatically deploy your code.",
        "To increase the time complexity to O(n²).",
      ],
      "Expose discrepancies on small inputs",
    ],
  ],
  "time-and-space-complexity": [
    [
      "Why is Big-O not the exact same thing as 'worst case'?",
      "Big-O is an upper bound that can describe any cost function (best, average, or worst).",
      [
        "Big-O only measures memory, never time.",
        "Big-O means the exact count of lines of code.",
        "Big-O only applies to O(1) functions.",
      ],
      "Upper bound on any cost function",
    ],
    [
      "What is the stack space cost of n active recursive calls (with O(1) state each)?",
      "O(n) stack space",
      ["O(1) stack space", "O(log n) always", "O(n²) always"],
      "O(n)",
    ],
    [
      "What does amortized O(1) append mean for a dynamic array/list?",
      "A sequence of n appends takes O(n) total time, averaging O(1) per append.",
      [
        "Every single append can never trigger a resize.",
        "Each append takes O(n) time.",
        "Appending deletes the first element.",
      ],
      "n appends cost O(n) total",
    ],
    [
      "When analyzing graph algorithms, why do both V and E appear in complexity like O(V + E)?",
      "Because graph runtime depends on both the number of vertices (V) and edges (E).",
      [
        "V stands for variables and E stands for errors.",
        "Graphs only have edges and no vertices.",
        "Because every graph has V = E.",
      ],
      "Depends on both vertices and edges",
    ],
  ],
  "arrays-and-strings": [
    [
      "When is a Prefix Sum array better than summing a range directly in a loop?",
      "When you need to answer many static range-sum queries quickly in O(1) each.",
      [
        "When you never need any sums.",
        "When the array is empty.",
        "Prefix sums only work on strings of letters.",
      ],
      "Many static range sum queries",
    ],
    [
      "Why must the Two Pointers technique preserve a clear invariant?",
      "So you know moving a pointer safely skips candidates without missing the answer.",
      [
        "So both pointers stay stuck at index 0.",
        "To convert the array into a linked list.",
        "Two pointers only work in O(n²) time.",
      ],
      "Safely discard candidates without missing answer",
    ],
    [
      "In Kadane's Algorithm, why start cur and best from a[0] instead of 0?",
      "Because the subarray must be non-empty, which still works if all numbers are negative.",
      [
        "Because Python arrays start at index 1.",
        "Starting from 0 causes a syntax error.",
        "Kadane's algorithm only works on positive numbers.",
      ],
      "Nonempty subarray, handles all negatives",
    ],
    [
      "Why must Rabin-Karp verify exact characters when two substring hashes match?",
      "Because hash collisions can give two different strings the same hash.",
      [
        "Because hashing reverses the string.",
        "To make the algorithm slower.",
        "Because strings cannot be compared.",
      ],
      "Hash collisions can cause false positives",
    ],
  ],
  "searching-and-sorting": [
    [
      "What must be true about an array before running ordinary Binary Search?",
      "The array must already be sorted.",
      [
        "The array must have an even length.",
        "All values must be negative.",
        "The array must contain no integers.",
      ],
      "Input must be sorted",
    ],
    [
      "What position does upper_bound(x) return on a sorted array of length n?",
      "The first index with a value strictly greater than x (or n if none).",
      [
        "Always index 0.",
        "The smallest value in the array.",
        "The index of the last duplicate equal to x.",
      ],
      "First position greater than x",
    ],
    [
      "Which sorting algorithm guarantees Θ(n log n) time even in the worst case?",
      "Merge Sort",
      ["Bubble Sort", "Selection Sort", "Insertion Sort"],
      "Merge Sort",
    ],
    [
      "Why can Counting Sort run in linear time O(n + k)?",
      "It counts frequencies over a bounded range of keys instead of comparing pairs.",
      [
        "It skips half of the input array.",
        "It uses nested loops of O(n²).",
        "It only sorts arrays of length 2.",
      ],
      "Bounded key domain instead of comparisons",
    ],
  ],
  "linked-lists": [
    [
      "Why does accessing index k in a Linked List cost O(n) time?",
      "You must walk link by link from the head node to reach position k.",
      [
        "Linked lists store nodes in alphabetical order.",
        "Each node has 100 pointers.",
        "Linked lists cannot hold integers.",
      ],
      "Must follow links from head",
    ],
    [
      "When reversing a linked list iteratively, what must you save BEFORE changing curr.next?",
      "The original next node reference (nxt = curr.next).",
      [
        "The memory size of the array.",
        "The last node's value only.",
        "Nothing—overwriting curr.next keeps the rest attached.",
      ],
      "Original next reference",
    ],
    [
      "In Floyd's cycle detection (slow & fast pointers), what confirms a cycle?",
      "slow and fast point to the exact same node object in memory.",
      [
        "Two different nodes happen to have the same number.",
        "fast reaches None.",
        "head equals None.",
      ],
      "Same node object",
    ],
    [
      "Why does an LRU Cache combine a HashMap (dictionary) with a Doubly Linked List?",
      "Fast O(1) key lookup plus O(1) moving recently used items to the front.",
      [
        "Because dictionaries cannot store numbers.",
        "To sort keys alphabetically.",
        "To increase memory usage on purpose.",
      ],
      "Fast lookup plus O(1) recency reordering",
    ],
  ],
  "stack-and-queue": [
    [
      "What does LIFO stand for in a Stack?",
      "Last In, First Out",
      ["Last In, Forever Out", "Linear Input, Fast Output", "Left In, Forward Out"],
      "Last In, First Out",
    ],
    [
      "Why should you avoid Python's list.pop(0) to implement a Queue?",
      "Removing index 0 shifts every remaining element left, costing O(n) time.",
      [
        "list.pop(0) deletes the whole list.",
        "list.pop(0) removes the last item instead.",
        "Python lists cannot store integers.",
      ],
      "Shifts elements, taking O(n)",
    ],
    [
      "Why does a Monotonic Stack algorithm run in linear O(n) time?",
      "Each index is pushed onto the stack once and popped at most once.",
      [
        "Because it skips half the array.",
        "Because stacks have maximum size 5.",
        "Because it sorts the array first.",
      ],
      "Each index enters and exits at most once",
    ],
    [
      "In a valid non-empty Min-Heap array, what does heap[0] represent?",
      "The smallest (minimum priority) element.",
      [
        "The largest element.",
        "The middle element.",
        "The last element inserted.",
      ],
      "Smallest priority element",
    ],
  ],
  "hashing": [
    [
      "What rule must always hold for two equal keys in a hash table?",
      "Equal keys must produce equal hash values.",
      [
        "Equal keys must produce different hashes.",
        "Keys must always be mutable lists.",
        "Hash values must always be negative.",
      ],
      "Equal hashes",
    ],
    [
      "Why is dictionary lookup called 'expected O(1)' rather than guaranteed O(1)?",
      "Speed depends on good hash distribution and keeping collisions low.",
      [
        "Because dictionaries scan every key linearly every time.",
        "Because O(1) means 1 second.",
        "Dictionaries can only store 10 keys.",
      ],
      "Depends on hash distribution and collisions",
    ],
    [
      "In Prefix Sum + Hashing (Subarray Sum Equals K), why initialize counts = {0: 1}?",
      "It represents the empty prefix sum of 0 before index 0.",
      [
        "Because index 0 always holds the value 1.",
        "To skip the first element.",
        "Python dictionaries cannot start empty.",
      ],
      "Empty prefix before index 0",
    ],
    [
      "Why use an immutable tuple (like (row, col)) as a dictionary key instead of a list?",
      "Tuples are fixed/hashable and preserve order safely without breaking hash buckets.",
      [
        "Lists cannot hold numbers.",
        "Tuples are automatically sorted.",
        "Dictionaries only accept 2-letter strings.",
      ],
      "Fixed ordered hashable key",
    ],
  ],
  "recursion": [
    [
      "What two things ensure a recursive function stops cleanly?",
      "A clear base case and recursive steps moving closer to that base case.",
      [
        "A global variable and a print statement.",
        "An infinite while loop.",
        "Calling the function with the exact same input.",
      ],
      "Base case and progress toward it",
    ],
    [
      "Why must you save a COPY of path (like path[:]) when recording answers in Backtracking?",
      "Otherwise later pushes and pops on path will modify the saved answer.",
      [
        "Python refuses to append lists without copying.",
        "Copying makes recursion O(1) space.",
        "It deletes duplicates automatically.",
      ],
      "Later mutations would modify stored answers",
    ],
    [
      "What does 'pruning' do in backtracking problems like N-Queens?",
      "Stops exploring branches early once they are known to be invalid.",
      [
        "Adds extra invalid combinations to check.",
        "Sorts the board alphabetically.",
        "Converts recursion into a hash map.",
      ],
      "Removes invalid branches early",
    ],
    [
      "Why must Memoization use a complete state key?",
      "So two different subproblems never accidentally share the same cached answer.",
      [
        "To make the cache hold only 1 value.",
        "Because dictionaries cannot store tuples.",
        "To avoid writing a base case.",
      ],
      "Different states must not share a cache entry",
    ],
  ],
  "trees-and-graphs": [
    [
      "When does BFS guarantee finding the shortest path in a graph?",
      "When the graph is unweighted (or all edges have equal cost).",
      [
        "When edges have negative weights.",
        "Only on disconnected single nodes.",
        "Never—BFS only works on linked lists.",
      ],
      "Unweighted graphs or equal edge costs",
    ],
    [
      "Why does Dijkstra's algorithm NOT work with negative edge weights?",
      "Its greedy assumption that a settled node's shortest distance cannot shrink breaks.",
      [
        "Min-heaps cannot store negative numbers.",
        "Graphs cannot have weights.",
        "Dijkstra only traverses binary trees.",
      ],
      "Greedy guarantee requires nonnegative weights",
    ],
    [
      "How does a Minimum Spanning Tree (MST) differ from a shortest-path tree?",
      "MST minimizes total edge weight connecting all nodes; shortest-path minimizes distances from one source.",
      [
        "They are always 100% identical.",
        "MST only connects 2 nodes.",
        "Shortest-path trees ignore edge weights.",
      ],
      "MST minimizes total weight; shortest-path minimizes source distances",
    ],
    [
      "What kind of graph is required for a valid Topological Sort?",
      "A Directed Acyclic Graph (DAG — directed with no cycles).",
      [
        "Any graph with many cycles.",
        "An undirected tree only.",
        "A graph with negative weights.",
      ],
      "Directed Acyclic Graph (DAG)",
    ],
  ],
  "greedy-algorithms": [
    [
      "How do we verify that a greedy choice is actually safe and optimal?",
      "With a proof technique like the exchange argument, stays-ahead, or cut property.",
      [
        "By assuming greedy works on every problem.",
        "By only checking n = 1.",
        "By using nested O(n³) loops.",
      ],
      "Exchange or stays-ahead proof",
    ],
    [
      "Why does sorting by value/weight ratio work for Fractional Knapsack?",
      "Because fractions are allowed, swapping in higher value-per-weight always improves total value.",
      [
        "Because every item has weight 1.",
        "Because items cannot be split.",
        "It does not work for Fractional Knapsack.",
      ],
      "Higher density mass improves total value",
    ],
    [
      "Does picking earliest finish time always maximize profit for WEIGHTED intervals?",
      "No — weighted interval scheduling requires Dynamic Programming.",
      [
        "Yes — earliest finish always gives the highest money.",
        "Yes — as long as weights are positive.",
        "No — it requires Bubble Sort.",
      ],
      "No, weighted intervals need DP",
    ],
    [
      "Which algorithm repeatedly merges the two smallest weights using a min-heap?",
      "Huffman Coding / Optimal Merge Pattern",
      ["Binary Search", "Quick Sort", "Floyd's Cycle Detection"],
      "Huffman / Optimal Merge",
    ],
  ],
  "dynamic-programming": [
    [
      "What makes a Dynamic Programming state definition sufficient?",
      "The answer depends ONLY on the information stored inside that state.",
      [
        "It uses at least 5 nested loops.",
        "It never stores base cases.",
        "It ignores previous subproblems.",
      ],
      "Result depends only on state info",
    ],
    [
      "In 1D 0/1 Knapsack DP, why do we loop capacity downward (from W down to weight)?",
      "To make sure each item is used at most once instead of being reused multiple times.",
      [
        "Because downward loops are faster in Python.",
        "To allow using the same item infinitely.",
        "Upward loops cause a syntax error.",
      ],
      "Prevent using current item twice",
    ],
    [
      "What is the difference between Longest Common Subsequence (LCS) and Common Substring?",
      "A subsequence allows gaps between matching characters; a substring must be contiguous.",
      [
        "A substring allows gaps; a subsequence must be adjacent.",
        "They mean the exact same thing.",
        "LCS only works on numbers.",
      ],
      "Subsequence allows gaps; substring is contiguous",
    ],
    [
      "Why is Bitmask DP only practical when n is small (like n <= 20)?",
      "Because the number of possible subsets grows exponentially as 2^n.",
      [
        "Because integers only hold 2 bits.",
        "Because bitmasks cannot be stored in arrays.",
        "Because DP tables must be strings.",
      ],
      "Subsets grow as 2^n",
    ],
  ],
  "coding-challenges": [
    [
      "If input size n is 100,000, is an O(n²) all-pairs nested loop usually acceptable?",
      "No — look for an O(n) or O(n log n) approach instead.",
      [
        "Yes — O(n²) runs instantly for n = 100,000.",
        "Yes — O(2^n) is even faster.",
        "Input size n never affects runtime.",
      ],
      "No, aim for O(n) or O(n log n)",
    ],
    [
      "What should you clarify BEFORE writing code in a coding challenge?",
      "Input constraints, edge/empty cases, duplicates, expected output, and mutation rules.",
      [
        "Only what color theme the editor uses.",
        "Nothing—start typing immediately without reading constraints.",
        "Only the variable names of helper functions.",
      ],
      "Constraints, edge cases, duplicates, output",
    ],
    [
      "When should you test your fast solution against a simple brute-force reference?",
      "On many small inputs during testing to catch hidden edge-case bugs.",
      [
        "Only after deploying to production.",
        "Never—brute force is useless.",
        "Only on inputs of size 10,000,000.",
      ],
      "On small inputs during testing",
    ],
    [
      "What should you do if you find a small counterexample that breaks your greedy approach?",
      "Reject or revise the greedy idea and switch to DP, graph search, or another proven method.",
      [
        "Ignore that test case and submit anyway.",
        "Hardcode that one input with an if statement.",
        "Add more print statements until it passes.",
      ],
      "Revise or switch to DP/proven method",
    ],
  ],

  // === 05. WEB DEVELOPMENT (23 PDFs: Frontend, Backend, Full Stack) ===
  html: [
    [
      "What is the difference between the <title> tag and the <h1> tag in HTML?",
      "<title> names the browser tab/document, while <h1> is the visible main heading on the page.",
      [
        "<title> creates a button and <h1> adds an image.",
        "Both <title> and <h1> are invisible to users.",
        "<h1> only works inside <head> and <title> only works inside <body>.",
      ],
      "title names the tab; h1 is the visible main heading",
    ],
    [
      "Why should you use <nav> instead of a generic <div> for navigation links?",
      "It gives meaningful navigation semantics for browsers, SEO, and screen readers.",
      [
        "It automatically changes all text to green.",
        "<div> tags cannot hold <a> links.",
        "<nav> makes the internet download faster.",
      ],
      "Gives meaningful navigation semantics",
    ],
    [
      "What should an image's alt attribute describe?",
      "The image's purpose or important information in that page context.",
      [
        "The exact file size in kilobytes only.",
        "The website's secret database password.",
        "The CSS background color of the page.",
      ],
      "Image purpose or relevant information",
    ],
    [
      "When an HTML form is submitted, what is sent from an <input> element?",
      "Its name and value attributes (not just its id).",
      [
        "Only its CSS class name.",
        "Only its placeholder color.",
        "Its font family and border width.",
      ],
      "Its name and value",
    ],
    [
      "When should you use a <button> instead of an <a> link?",
      "Use <button> for on-page actions, and <a> for navigating to another page or URL.",
      [
        "Use <button> only for images and <a> only for forms.",
        "Always use <div> instead of <button> or <a>.",
        "Use <button> only inside the <head> section.",
      ],
      "For actions, not page navigation",
    ],
    [
      "Why is textContent safer than innerHTML when inserting plain user text?",
      "It inserts plain text without interpreting HTML tags or running scripts.",
      [
        "It automatically compresses images into PNGs.",
        "It makes text bold and underlined automatically.",
        "innerHTML cannot display English letters.",
      ],
      "Inserts plain text without parsing HTML",
    ],
  ],
  css: [
    [
      "Why should you avoid overusing !important in CSS?",
      "It makes the CSS cascade harder to understand, maintain, and override later.",
      [
        "Browsers completely ignore any rule with !important.",
        "It deletes all HTML headings from the page.",
        "It only works on black-and-white monitors.",
      ],
      "Makes the cascade harder to override and maintain",
    ],
    [
      "What does justify-content control in CSS Flexbox?",
      "How flex items are spaced and aligned along the main axis.",
      [
        "The font file downloaded from Google Fonts.",
        "Whether an HTML image has an alt attribute.",
        "The browser tab title shown at the top.",
      ],
      "Alignment along the flex main axis",
    ],
    [
      "Why is minmax(0, 1fr) useful in CSS Grid columns?",
      "It lets grid tracks shrink below their intrinsic content width without overflowing.",
      [
        "It hides every column on desktop screens.",
        "It forces all text to become uppercase.",
        "It converts a Grid layout into an HTML table.",
      ],
      "Allows grid tracks to shrink without overflow",
    ],
    [
      "Why should you NOT remove focus outlines without replacing them?",
      "Keyboard users rely on a visible focus indicator to see which control is selected.",
      [
        "Removing outlines disables JavaScript completely.",
        "Browsers refuse to load images without outlines.",
        "Outlines are required to store cookies.",
      ],
      "Keyboard users need a visible focus indicator",
    ],
    [
      "How are CSS variables (--custom-property) better than repeating hex colors everywhere?",
      "They store theme values in one central place and inherit cleanly across components.",
      [
        "They automatically translate text into other languages.",
        "CSS variables do not work with colors.",
        "Hard-coded hex colors cannot be used in browsers.",
      ],
      "Centralize and inherit reusable theme values",
    ],
    [
      "What is required for a CSS size container query (@container) to work?",
      "An ancestor element defined as a query container (container-type).",
      [
        "A database table named containers.",
        "At least ten <table> elements on the page.",
        "Inline JavaScript inside every CSS rule.",
      ],
      "An ancestor query container",
    ],
  ],
  "web-development::javascript": [
    [
      "Why should you prefer strict equality (===) over loose equality (==) in JavaScript?",
      "=== avoids automatic hidden type conversions when comparing values.",
      [
        "=== makes strings automatically turn into numbers.",
        "== is a syntax error in all modern browsers.",
        "=== only compares HTML tag names.",
      ],
      "Avoids implicit type conversion",
    ],
    [
      "Does the spread syntax ({ ...obj }) deeply clone nested objects in JavaScript?",
      "No — it performs a shallow copy of top-level properties only.",
      [
        "Yes — it clones every nested object to infinite depth.",
        "No — spread syntax only works on numbers.",
        "Yes — it also saves the object into a database.",
      ],
      "No, shallow top-level copy only",
    ],
    [
      "Does fetch() automatically reject its Promise on an HTTP 404 or 500 error?",
      "No — fetch resolves on HTTP errors, so you must check response.ok.",
      [
        "Yes — fetch always throws on every status code except 200.",
        "No — fetch only works with local text files.",
        "Yes — fetch automatically reloads the browser page.",
      ],
      "No, check response.ok",
    ],
    [
      "Why should you avoid storing passwords or sensitive tokens in localStorage?",
      "Any JavaScript running on the page can read localStorage, and it stays persisted.",
      [
        "localStorage deletes itself every 1 second.",
        "localStorage can only store PNG images.",
        "Browsers refuse to run JavaScript if localStorage is used.",
      ],
      "JavaScript access and persistent exposure risk",
    ],
    [
      "What problem does debouncing solve in web UI events like search inputs?",
      "It waits until rapid typing pauses so expensive work does not fire on every keystroke.",
      [
        "It blocks the user from typing spaces.",
        "It doubles the number of network calls per second.",
        "It clears the form after every letter.",
      ],
      "Prevents expensive work on every rapid input",
    ],
    [
      "What is a regression test in JavaScript development?",
      "A test that makes sure a previously fixed bug does not come back later.",
      [
        "A test that deletes old source files automatically.",
        "A test that slows down page animations.",
        "A CSS rule that hides error messages.",
      ],
      "Ensures a fixed bug does not return",
    ],
  ],
  bootstrap: [
    [
      "Why do you need Bootstrap's JavaScript bundle in addition to its CSS?",
      "Interactive components like modals, dropdowns, and collapse panels need JS behavior.",
      [
        "CSS cannot apply colors without Bootstrap JS.",
        "HTML headings only render when Bootstrap JS is loaded.",
        "Bootstrap JS replaces the need for a web browser.",
      ],
      "Modals and collapse components need JS behavior",
    ],
    [
      "In Bootstrap's grid, what happens to an element with class 'col-12 col-md-6' on small mobile screens below md?",
      "col-12 keeps it full width until the md breakpoint is reached.",
      [
        "The element is deleted from the page.",
        "It stays 6 columns wide on every screen size.",
        "It switches into a fixed popup modal.",
      ],
      "col-12 keeps it full width below md",
    ],
    [
      "What does adding Bootstrap's 'h5' utility class to a <p> or <div> do?",
      "It styles the text to look like an h5 visually without changing its HTML semantic level.",
      [
        "It turns the element into a clickable hyperlink.",
        "It automatically adds five new paragraphs.",
        "It changes the browser tab title.",
      ],
      "Visual heading size only, not semantic tag",
    ],
    [
      "Why must a Bootstrap toggle button's data-bs-target match the collapsible element's id?",
      "Bootstrap uses that selector to know which exact panel to open or close.",
      [
        "Without matching IDs, CSS colors disappear globally.",
        "The browser requires every button to have an identical id.",
        "It is only used to count total page visitors.",
      ],
      "Toggle targets the intended panel by ID",
    ],
    [
      "Even when Bootstrap form validation is enabled in the browser, what must the server still do?",
      "Re-verify every submitted input and enforce business rules on the server.",
      [
        "Skip all validation because browser checks cannot be bypassed.",
        "Turn off HTTPS for faster form submission.",
        "Store form fields only in CSS variables.",
      ],
      "Verify input and rules on the server",
    ],
    [
      "What is a common reason a Bootstrap collapse navbar fails to open?",
      "Missing or incompatible Bootstrap JS, or a mismatched data-bs-target and panel ID.",
      [
        "Using too many short paragraphs on the page.",
        "Having a <title> tag inside <head>.",
        "Writing valid semantic HTML5 tags.",
      ],
      "Missing JS or mismatched target ID",
    ],
  ],
  "tailwind-css": [
    [
      "Why does Tailwind CSS compile styles during a build?",
      "So the final production CSS only includes utility classes actually used in your source files.",
      [
        "Because browsers cannot read standard CSS files.",
        "To include every possible unused class and make CSS huge.",
        "To remove all HTML attributes from buttons.",
      ],
      "Generates production CSS from used source classes",
    ],
    [
      "What does the responsive Tailwind class 'md:grid-cols-2' do?",
      "Applies a 2-column grid layout once the screen reaches the md breakpoint and wider.",
      [
        "Hides the grid on medium and large screens.",
        "Creates 2 columns only on tiny smartwatch screens.",
        "Adds 2 pixels of margin around images.",
      ],
      "Two grid columns at md breakpoint and above",
    ],
    [
      "How is Tailwind's 'disabled:' variant different from the HTML disabled attribute?",
      "'disabled:' only styles the disabled visual state; the HTML disabled attribute actually disables interaction.",
      [
        "'disabled:' deletes the button from the DOM.",
        "They both disable clicks without needing any HTML attribute.",
        "HTML has no disabled attribute for buttons.",
      ],
      "disabled: styles the state; attribute controls behavior",
    ],
    [
      "Why should you centralize brand theme tokens in Tailwind instead of hard-coding random colors?",
      "Meaningful token names stay consistent and let you update brand colors from one place.",
      [
        "Tailwind blocks more than 3 colors per project.",
        "Tokens automatically write backend SQL queries.",
        "Hard-coded colors break HTML links.",
      ],
      "Consistent names and easy central updates",
    ],
    [
      "Why is a static variant lookup map preferred over dynamic template strings like `bg-${color}-500` in Tailwind?",
      "Static full class names are discoverable by Tailwind's compiler during scanning.",
      [
        "JavaScript does not support template strings.",
        "Static maps make fonts larger automatically.",
        "Dynamic strings run faster inside SQL databases.",
      ],
      "Compiler can discover full static class names",
    ],
    [
      "What is the main advantage of a Tailwind container query over a viewport media query?",
      "The component adapts to its own parent container's space rather than the full window width.",
      [
        "Container queries only work when the user is offline.",
        "They remove the need for any HTML elements.",
        "They replace JavaScript click handlers.",
      ],
      "Responds to component's own container space",
    ],
  ],
  "react-js": [
    [
      "Why must React component names start with a capital letter (like CourseCard)?",
      "JSX treats lowercase names as built-in HTML tags and capitalized names as custom components.",
      [
        "Lowercase functions cannot return anything in JavaScript.",
        "Capital letters make components load twice as fast.",
        "React only supports single-letter component names.",
      ],
      "JSX treats lowercase names as built-in HTML tags",
    ],
    [
      "Why should you avoid using array index as a React key in lists that can be edited or reordered?",
      "Inserting or reordering items shifts indexes and can mix up component state and DOM identity.",
      [
        "React crashes if a key is a number.",
        "Array indexes cannot be passed inside JSX.",
        "Using index keys deletes every second item.",
      ],
      "Reordering shifts indexes and breaks item identity",
    ],
    [
      "Why should you NOT mutate React state arrays directly with tasks.push()?",
      "Direct mutation keeps the same array reference, so React may not detect the change and re-render cleanly.",
      [
        "JavaScript arrays do not have a push method.",
        "push() permanently freezes the browser window.",
        "React requires every array to have at most 3 items.",
      ],
      "Mutation keeps same reference and breaks renders",
    ],
    [
      "When should you use React's useEffect hook?",
      "To synchronize a component with external systems (APIs, timers, listeners), not for simple derived values.",
      [
        "For every single math addition inside a component.",
        "To replace all CSS stylesheets.",
        "Only to render static <h1> headings.",
      ],
      "Synchronize with external systems",
    ],
    [
      "Why should you cancel or ignore an in-flight fetch when a React component unmounts?",
      "It avoids wasted work and prevents stale responses from updating an unmounted component.",
      [
        "Otherwise the browser uninstalls React.",
        "Fetch cannot return JSON without unmounting.",
        "It clears the user's browser bookmarks.",
      ],
      "Avoids wasted work and stale updates",
    ],
    [
      "Why is hiding an admin button in React UI NOT enough for security?",
      "Browser clients can be modified; the backend server must always enforce real permissions.",
      [
        "React cannot render conditional buttons.",
        "CSS hides buttons only on Fridays.",
        "Backend servers cannot check user roles.",
      ],
      "Client UI can be modified; backend must enforce access",
    ],
  ],
  "next-js": [
    [
      "In the Next.js App Router, how do layout.tsx and page.tsx differ?",
      "layout.tsx wraps and stays shared across nested routes, while page.tsx renders that route segment's UI.",
      [
        "layout.tsx is only for CSS and page.tsx is only for images.",
        "page.tsx wraps every route and layout.tsx runs only on 404.",
        "They are identical files with different spellings.",
      ],
      "layout wraps nested routes; page is the segment UI",
    ],
    [
      "Which Next.js component type is allowed to use browser event handlers like onClick and useState?",
      "A Client Component (marked with 'use client').",
      [
        "A Server Component only.",
        "A SQL database migration file.",
        "A static robots.txt file.",
      ],
      "Client Component",
    ],
    [
      "Where must permissions for protected resources be enforced in a Next.js app?",
      "Inside the server handler, Server Action, or data layer — not only in the UI.",
      [
        "Only inside CSS classes.",
        "Only by hiding a <Link> tag on the homepage.",
        "Inside the browser's favicon file.",
      ],
      "In the server handler or data layer",
    ],
    [
      "Can a Next.js Server Action blindly trust that a browser form enforced the 'required' attribute?",
      "No — you must always validate submitted inputs again on the server.",
      [
        "Yes — HTML attributes can never be bypassed.",
        "Yes — Server Actions cannot read form inputs.",
        "No — HTML forms do not support a required attribute.",
      ],
      "No, validate again on the server",
    ],
    [
      "What can go wrong if private user data shares the same Next.js cache key?",
      "One user could accidentally receive private data belonging to another user.",
      [
        "The site's background color turns white.",
        "Fonts stop loading in Chrome.",
        "Images become twice as wide.",
      ],
      "Users may receive another user's private data",
    ],
    [
      "Why can't every Next.js app simply be statically exported as pure HTML files?",
      "Features like Server Actions, dynamic runtime data, and server routes require a running server.",
      [
        "Next.js does not support HTML output at all.",
        "Static files cannot include CSS stylesheets.",
        "Browsers refuse to open static HTML pages.",
      ],
      "Server actions and runtime features need a server",
    ],
  ],
  angular: [
    [
      "What does 'standalone: true' mean on an Angular component?",
      "The component declares its own template imports directly without needing an NgModule.",
      [
        "The component runs without HTML or CSS.",
        "The component cannot talk to any service.",
        "The app can only have one page total.",
      ],
      "Component declares its own template dependencies",
    ],
    [
      "Why should you use 'track course.id' inside Angular's @for loop?",
      "It gives Angular a stable item identity so it updates DOM nodes accurately and efficiently.",
      [
        "It sorts the array alphabetically automatically.",
        "It saves the list to a remote SQL database.",
        "It prevents the loop from showing more than 5 items.",
      ],
      "Associates DOM nodes with stable record identity",
    ],
    [
      "Why use Angular's computed() signal instead of storing derived percent values manually?",
      "computed() automatically stays in sync with the single underlying signal state.",
      [
        "computed() disables TypeScript checking.",
        "Normal numbers cannot be divided in TypeScript.",
        "computed() automatically sends HTTP POST requests.",
      ],
      "Derives cleanly from single source of truth",
    ],
    [
      "Why expose a readonly signal (asReadonly()) from an Angular service?",
      "Components can read reactive state without being able to mutate the service's internal state directly.",
      [
        "Readonly signals never update when data changes.",
        "Only readonly signals can display text in HTML.",
        "It blocks the service from making HTTP calls.",
      ],
      "Consumers observe state without mutating it",
    ],
    [
      "Why is RxJS switchMap helpful for live search boxes in Angular?",
      "When a new search request starts, switchMap cancels the older one so stale results don't win.",
      [
        "switchMap turns off the user's keyboard during typing.",
        "switchMap merges every outdated result onto the screen forever.",
        "switchMap replaces HTML input boxes with buttons.",
      ],
      "Cancels older requests so stale results don't win",
    ],
    [
      "Why shouldn't an Angular route guard be your only authorization check?",
      "Frontend browser code is untrusted; real access control must always be enforced on the backend.",
      [
        "Angular route guards never run on Chrome.",
        "Route guards only check CSS font sizes.",
        "Backend APIs cannot verify logged-in users.",
      ],
      "Clients are untrusted; backend must enforce access",
    ],
  ],
  "vue-js": [
    [
      "What is '<style scoped>' used for in a Vue Single-File Component (.vue)?",
      "It limits those CSS styles to that specific component so they do not leak globally.",
      [
        "It hides the component completely from users.",
        "It turns CSS rules into JavaScript functions.",
        "It automatically loads Bootstrap from a CDN.",
      ],
      "Limits CSS rules to the component scope",
    ],
    [
      "In Vue, when should you prefer computed() over watch()?",
      "Use computed() for pure derived values calculated from reactive state.",
      [
        "Use computed() only for making network POST calls.",
        "Use watch() for every single string concatenation.",
        "computed() and watch() cannot read refs.",
      ],
      "For pure derived values",
    ],
    [
      "Why should you pass a unique :key when using v-for in Vue?",
      "So Vue can track and reuse the exact right DOM element when list items change.",
      [
        "Without :key, Vue deletes all CSS files.",
        ":key encrypts the text inside each list item.",
        ":key automatically adds bullet icons.",
      ],
      "Helps Vue reuse the right element on list changes",
    ],
    [
      "Why should a child Vue component emit an event instead of directly mutating a prop?",
      "Because the parent owns that state; emitting keeps data flow predictable and traceable.",
      [
        "Child components cannot read props at all.",
        "Emitting events automatically saves to PostgreSQL.",
        "Vue prohibits parent components from having state.",
      ],
      "Parent remains the owner of the state",
    ],
    [
      "Why should you unregister timers or window listeners in onUnmounted()?",
      "Otherwise removed components can keep running listeners in the background and leak memory.",
      [
        "Because timers stop working after 5 seconds anyway.",
        "onUnmounted() is required to compile CSS.",
        "Unregistering deletes localStorage data.",
      ],
      "Prevents memory leaks and background work",
    ],
    [
      "Why should you prefer Vue text interpolation ({{ msg }}) over v-html for user input?",
      "Text interpolation safely displays plain text instead of interpreting untrusted HTML/scripts.",
      [
        "v-html only works with numbers.",
        "Text interpolation makes text render in 3D.",
        "{{ msg }} automatically styles text as a button.",
      ],
      "Does not interpret user text as HTML markup",
    ],
  ],
  "node-js": [
    [
      "What is the purpose of package-lock.json in a Node.js project?",
      "It records the exact resolved dependency versions so installs are consistent across machines.",
      [
        "It stores the user's login password in plain text.",
        "It locks the computer screen after 5 minutes.",
        "It replaces all JavaScript source files.",
      ],
      "Records exact dependency versions for reproducible installs",
    ],
    [
      "Why should you avoid running a long synchronous CPU loop inside a Node.js request handler?",
      "It blocks the single event loop and delays all other incoming requests.",
      [
        "Node.js does not support for-loops.",
        "It automatically uninstalls npm packages.",
        "It changes HTTP responses into PDF files.",
      ],
      "Blocks event loop and delays other requests",
    ],
    [
      "Why is path.join() safer than manually gluing paths with '/' or '\\\\'?",
      "It builds file paths cleanly using the current operating system's path conventions.",
      [
        "path.join() downloads missing files from the internet.",
        "JavaScript strings cannot contain slashes.",
        "path.join() compresses folders into ZIP archives.",
      ],
      "Assembles paths cleanly across operating systems",
    ],
    [
      "In an HTTP request handled by Node.js, what is the difference between method and path?",
      "The method describes the action (GET, POST), while the path identifies the target resource.",
      [
        "Method is the URL and path is the response status code.",
        "Both method and path only store JSON payloads.",
        "Method is optional and path is always a number.",
      ],
      "Method describes action; path identifies target",
    ],
    [
      "What is backpressure in Node.js streams?",
      "A flow-control mechanism that slows data production to match what the consumer can handle.",
      [
        "A hardware error when RAM is unplugged.",
        "A CSS rule for scrolling web pages backward.",
        "A way to skip error handling in callbacks.",
      ],
      "Matches data production rate to consumer capacity",
    ],
    [
      "Why shouldn't a Node.js server call process.exit(0) immediately on SIGTERM?",
      "Exiting abruptly can cut off active in-flight requests and skip clean DB/resource shutdown.",
      [
        "SIGTERM means a new user just signed up.",
        "process.exit() never stops a Node.js process.",
        "Calling process.exit() deletes package.json.",
      ],
      "Can interrupt active requests and cleanup",
    ],
  ],
  "express-js": [
    [
      "Why does middleware registration order matter in Express.js?",
      "Express runs middleware top-to-bottom, so earlier middleware can transform or finish a request first.",
      [
        "Express always runs middleware in random order.",
        "Order only affects CSS colors.",
        "Express only allows one middleware function per app.",
      ],
      "Earlier middleware runs first and can end request",
    ],
    [
      "Why should Express error-handling middleware (err, req, res, next) be defined last?",
      "So it catches errors forwarded from all routes and middleware registered above it.",
      [
        "Because Express ignores any route placed before it.",
        "Defining it first makes JSON responses faster.",
        "Error middleware only works for GET /.",
      ],
      "Catches errors propagated from earlier routes",
    ],
    [
      "Why should you validate request params and bodies before querying the database?",
      "Invalid inputs get fast, clear 400 error responses without wasting database work.",
      [
        "Databases cannot return results if inputs are valid.",
        "Validation automatically encrypts CSS files.",
        "Express crashes whenever req.body is valid JSON.",
      ],
      "Gives clear feedback on invalid input early",
    ],
    [
      "Why should paginated Express API endpoints sort results in a deterministic order?",
      "Without a stable sort order, records can shift or duplicate unpredictably across pages.",
      [
        "Sorting is required only for single-item responses.",
        "Deterministic sorting deletes the last page.",
        "JSON arrays cannot hold more than 10 objects.",
      ],
      "Prevents items shifting unpredictably across pages",
    ],
    [
      "Why is CORS NOT a substitute for backend authentication?",
      "CORS is only a browser restriction; non-browser tools like curl can still call your API directly.",
      [
        "CORS automatically logs every user in as admin.",
        "Browsers never send CORS headers.",
        "CORS blocks database queries inside Express.",
      ],
      "Non-browser clients bypass CORS; server must authorize",
    ],
    [
      "Why should Express health endpoints distinguish liveness from readiness?",
      "A server process can be alive while still unable to serve traffic (e.g., database unavailable).",
      [
        "Liveness checks CSS while readiness checks images.",
        "They are required to enable CORS.",
        "Readiness restarts the user's browser.",
      ],
      "Process can be alive even when dependencies aren't ready",
    ],
  ],
  django: [
    [
      "Why does Django organize features into separate apps inside a project?",
      "Apps group related models, views, and URLs into clean, reusable feature modules.",
      [
        "Each app requires buying a separate web domain.",
        "Django only allows one Python file per project.",
        "Apps are used only for storing PNG icons.",
      ],
      "Organize reusable feature responsibilities",
    ],
    [
      "Why should Django migration files be committed to Git?",
      "So every team member and server can recreate and evolve the database schema consistently.",
      [
        "Migrations store user passwords.",
        "Git deletes models.py if migrations aren't committed.",
        "Migrations make HTML templates load faster.",
      ],
      "Recreate and evolve schema consistently",
    ],
    [
      "Why is Django template autoescaping important?",
      "It renders untrusted user text safely as text instead of letting it run as HTML/JavaScript.",
      [
        "It automatically translates templates into Hindi.",
        "It removes spaces between words.",
        "It speeds up SQL joins.",
      ],
      "Renders untrusted text safely without running HTML",
    ],
    [
      "Why should a Django ModelForm specify explicit fields instead of accepting every field blindly?",
      "To avoid accidentally letting users submit and overwrite sensitive model fields.",
      [
        "Django forbids forms with more than 2 fields.",
        "Explicit fields disable CSRF protection.",
        "Forms cannot save to SQLite without hiding all fields.",
      ],
      "Prevents accepting unexpected sensitive fields",
    ],
    [
      "Why is @login_required alone NOT enough before letting a user edit a record?",
      "Being logged in proves identity, not that the user owns or has permission to edit that record.",
      [
        "@login_required only works on the admin homepage.",
        "Logged-in users can never edit their own records.",
        "@login_required turns off database transactions.",
      ],
      "Identity does not imply permission on the record",
    ],
    [
      "When should you use transaction.atomic() in Django?",
      "When multiple database changes must either all succeed together or all roll back on error.",
      [
        "Whenever rendering a static CSS file.",
        "Only when running python manage.py runserver.",
        "To disable primary keys on a model.",
      ],
      "Multiple DB writes must succeed or fail together",
    ],
  ],
  flask: [
    [
      "What does a Flask route converter like '<int:course_id>' do?",
      "It matches that URL segment and converts it into a Python integer automatically.",
      [
        "It creates a new HTML button named course_id.",
        "It deletes the route after one visit.",
        "It encrypts the entire response body.",
      ],
      "Matches and converts a URL segment",
    ],
    [
      "Why is url_for('courses.detail', ...) better than hard-coding URLs in Flask?",
      "If route paths change later, url_for still builds the correct URL from the endpoint name.",
      [
        "Hard-coded URLs cannot open in Firefox.",
        "url_for automatically creates database tables.",
        "url_for compresses images into WebP.",
      ],
      "Builds links dynamically even if routes rename",
    ],
    [
      "Why use a Flask application factory function like create_app(config)?",
      "It lets you create clean, isolated app instances for testing, development, and production.",
      [
        "Flask cannot run any routes without 5 separate apps.",
        "Application factories disable Jinja2 templates.",
        "It automatically deploys code to GitHub.",
      ],
      "Supports isolated config and modular setup",
    ],
    [
      "When running SQL in Flask, why pass query parameters like (title,) separately instead of string concatenation?",
      "Parameterized queries bind values safely as data, preventing SQL injection.",
      [
        "Python strings cannot be joined with +.",
        "Passing tuples turns SQL into JSON.",
        "Concatenation makes database columns disappear.",
      ],
      "Binds values as data to prevent SQL injection",
    ],
    [
      "Does a Flask signed session cookie hide its contents from being read by the user?",
      "No — signing detects tampering, but the cookie payload is still readable (not secret).",
      [
        "Yes — signed cookies are completely unreadable and encrypted by default.",
        "No — signed cookies are stored inside CSS files.",
        "Yes — signed cookies never travel over HTTP.",
      ],
      "No, signing detects tampering, not confidentiality",
    ],
    [
      "Why must Flask debug mode be disabled on a public production server?",
      "Debug mode exposes detailed internals and an interactive debugger that attackers could abuse.",
      [
        "Debug mode makes the site completely blank.",
        "Flask refuses to return JSON when debug is off.",
        "Debug mode turns off all URL routes.",
      ],
      "Exposes internals and debugger publicly",
    ],
  ],
  fastapi: [
    [
      "What does a Python type hint like 'lesson_id: int' enable in a FastAPI route?",
      "Automatic request parsing, type validation, and OpenAPI schema documentation.",
      [
        "It converts the response into a PDF document.",
        "It disables JSON responses on that route.",
        "It creates a new database server automatically.",
      ],
      "Parsing, validation, and OpenAPI docs",
    ],
    [
      "What is the benefit of using a separate response_model (output model) in FastAPI?",
      "It documents the exact API shape and prevents accidentally leaking internal fields like password hashes.",
      [
        "It skips all input validation on POST requests.",
        "It slows down responses intentionally.",
        "It hides the /docs Swagger page.",
      ],
      "Prevents exposing private fields and documents shape",
    ],
    [
      "Why is FastAPI's Depends() dependency injection useful?",
      "Shared logic like auth or DB sessions can be reused cleanly across routes and swapped during tests.",
      [
        "Depends() replaces Python functions with HTML.",
        "FastAPI routes cannot return dicts without Depends().",
        "Depends() installs pip packages at runtime.",
      ],
      "Reuses shared logic and swaps cleanly in tests",
    ],
    [
      "Why should you avoid calling blocking database I/O directly inside an 'async def' FastAPI endpoint?",
      "Blocking calls stall the async event loop and delay other concurrent requests.",
      [
        "FastAPI forbids databases in Python.",
        "async def endpoints cannot return HTTP 200.",
        "Blocking calls delete OpenAPI docs.",
      ],
      "Stalls event loop and delays other async requests",
    ],
    [
      "Why should you write negative permission tests (403/401) for FastAPI endpoints?",
      "Testing only the happy path does not prove that unauthorized users are actually blocked.",
      [
        "Negative tests make routes run without auth.",
        "pytest cannot test 200 OK responses.",
        "403 errors are automatically fixed by Swagger UI.",
      ],
      "Success path alone doesn't prove forbidden access is denied",
    ],
    [
      "Why should you avoid running Uvicorn with '--reload' in production?",
      "--reload is a development file-watching feature, not meant for stable production serving.",
      [
        "--reload stops FastAPI from accepting JSON.",
        "--reload deletes uploaded files every minute.",
        "Uvicorn cannot listen on port 8000 with --reload.",
      ],
      "Development file watcher, not for production",
    ],
  ],
  "web-development::php": [
    [
      "Why should you escape dynamic user text with htmlspecialchars() before echoing it into HTML in PHP?",
      "It prevents user text from being interpreted as HTML tags or malicious scripts (XSS).",
      [
        "PHP cannot print strings without htmlspecialchars().",
        "It converts HTML pages into JSON automatically.",
        "It compresses text to save disk space.",
      ],
      "Prevents user text from executing as HTML",
    ],
    [
      "What does PHP's null coalescing operator (??) do?",
      "Returns the right-hand fallback value when the left-hand value is null or not set.",
      [
        "Divides two numbers and rounds down.",
        "Connects directly to a MySQL database.",
        "Starts a new PHP session automatically.",
      ],
      "Returns fallback when left value is null or unset",
    ],
    [
      "Why use placeholders in PDO prepared statements in PHP?",
      "Bound values are treated safely as data rather than executable SQL code.",
      [
        "PDO cannot run SELECT queries without HTML forms.",
        "Placeholders automatically translate SQL into CSS.",
        "Placeholders disable table primary keys.",
      ],
      "Bound values treated as data, not SQL code",
    ],
    [
      "Why should passwords in PHP use password_hash() rather than reversible encryption?",
      "One-way hashing verifies passwords safely with password_verify() without ever needing to decrypt plaintext.",
      [
        "PHP does not support strings longer than 8 characters.",
        "Encryption cannot be used with letters.",
        "password_hash() stores the password visibly in the URL.",
      ],
      "Verifies safely without recovering plaintext",
    ],
    [
      "Why should a PHP JSON API set the 'Content-Type: application/json' header?",
      "So clients and browsers know how to parse and interpret the response body accurately.",
      [
        "Without it, PHP cannot run arrays.",
        "It automatically enables user login.",
        "It hides HTTP status codes.",
      ],
      "Tells clients how to interpret the response",
    ],
    [
      "Why should a PHP web app serve only its public/ folder as the web server document root?",
      "So private config files, source code, and secrets outside public/ cannot be requested directly.",
      [
        "Because PHP files cannot live in subfolders.",
        "To make CSS styles load only on mobile.",
        "Web servers forbid more than one folder.",
      ],
      "Only intended public files stay web-accessible",
    ],
  ],
  laravel: [
    [
      "Why is it helpful to give Laravel routes names using ->name('courses.show')?",
      "Links and redirects can reference stable route names even if the URL path changes later.",
      [
        "Unnamed routes cannot handle GET requests.",
        "Named routes automatically create MySQL tables.",
        "Route names set the page's background color.",
      ],
      "Stable link references even when URLs change",
    ],
    [
      "Why should you avoid raw Blade output ({!! $text !!}) with untrusted user input?",
      "Raw output does not escape HTML, so untrusted markup or scripts could execute in the browser.",
      [
        "{!! !!} deletes the variable from the database.",
        "Blade only supports {{ }} inside CSS files.",
        "Raw output cannot display spaces.",
      ],
      "Can execute untrusted HTML markup",
    ],
    [
      "Why should you save $request->validated() instead of $request->all() in Laravel?",
      "Using only validated fields stops attackers from mass-assigning unexpected sensitive columns.",
      [
        "$request->all() always returns an empty array.",
        "$request->validated() skips database saving.",
        "Laravel forbids saving more than one field.",
      ],
      "Prevents mass-assigning unexpected fields",
    ],
    [
      "What is the N+1 query problem in Laravel Eloquent?",
      "Running 1 query for a list of records plus 1 extra query per record to load a relation (fix with eager loading).",
      [
        "Adding 1 to a user's age during signup.",
        "Having more than 1 Blade template in a project.",
        "Running PHP on two CPU cores.",
      ],
      "One initial query plus repeated relation queries",
    ],
    [
      "Why should retryable Laravel queue jobs be idempotent?",
      "So if a job retries after a partial failure, it does not create duplicate side effects or charges.",
      [
        "Because queue jobs can never run more than once.",
        "Idempotent jobs run without a database.",
        "It makes Artisan commands run offline.",
      ],
      "Retries should not cause duplicate side effects",
    ],
    [
      "Why must APP_DEBUG be set to false in a production Laravel environment?",
      "It prevents exposing stack traces, environment variables, and sensitive internal details on errors.",
      [
        "Setting APP_DEBUG=false turns off all routes.",
        "Laravel refuses to use Eloquent when debug is true.",
        "APP_DEBUG controls the user's dark mode theme.",
      ],
      "Prevents exposing sensitive error details",
    ],
  ],
  "rest-api": [
    [
      "Why should REST API URL paths use plural resource nouns (like /courses) instead of verbs?",
      "The HTTP method (GET, POST, DELETE) expresses the action while the path identifies the resource.",
      [
        "HTTP URLs cannot contain action words.",
        "Verbs cause browsers to crash immediately.",
        "REST APIs only allow the GET method.",
      ],
      "Method expresses action; path identifies resource",
    ],
    [
      "Does HTTP idempotency mean every repeated request must return the exact same response body?",
      "No — it means repeating the request produces the same intended server state without extra side effects.",
      [
        "Yes — even timestamps and error codes must stay frozen forever.",
        "No — idempotency means the server ignores the request.",
        "Idempotency only applies to CSS files.",
      ],
      "Same intended effect on server state",
    ],
    [
      "Why should REST API error responses include stable machine-readable error codes?",
      "Clients can handle specific errors reliably without breaking if human message wording changes.",
      [
        "Error codes automatically retry failed logins forever.",
        "JSON cannot contain normal English sentences.",
        "Stable codes hide HTTP 4xx status numbers.",
      ],
      "Clients handle failures without parsing text",
    ],
    [
      "Why should a REST API never trust an 'isAdmin' or 'role' field sent in the request body?",
      "Request bodies are user-controlled; roles must come from verified server-side auth.",
      [
        "JSON booleans cannot be parsed by servers.",
        "HTTP bodies are only allowed on GET requests.",
        "REST APIs do not support user roles.",
      ],
      "Body is user-controlled, not verified identity",
    ],
    [
      "Why add a tie-breaker column (like id) when sorting paginated REST API lists?",
      "When two items share the same sort value, a tie-breaker keeps page order stable and consistent.",
      [
        "Without it, SQL cannot count rows.",
        "A tie-breaker deletes duplicate pages.",
        "It disables query string parameters.",
      ],
      "Stable order when sort values tie",
    ],
    [
      "Why should clients avoid blindly auto-retrying every failed POST request?",
      "A previous POST attempt may have already created the record, causing duplicate entries.",
      [
        "POST requests can never reach a server.",
        "Retrying a POST converts it into a DELETE.",
        "HTTP forbids sending more than one POST per day.",
      ],
      "Previous attempt may have already created a record",
    ],
  ],
  "authentication-and-authorization": [
    [
      "Why is authentication alone NOT all of application security?",
      "Authentication only verifies who you are; authorization is still needed to check what you are allowed to do.",
      [
        "Authentication deletes user passwords automatically.",
        "Once logged in, every user should have full admin access.",
        "Authorization only styles login buttons.",
      ],
      "Verified users still need permission checks",
    ],
    [
      "Why should you use standard built-in password hashing (like Argon2, bcrypt, or scrypt)?",
      "They automatically handle unique salts and slow one-way hashing safely.",
      [
        "They let admins read every user's original password easily.",
        "They make passwords shorter to type.",
        "They store passwords inside browser cookies.",
      ],
      "Handles salts and safe one-way verification",
    ],
    [
      "Does setting the HttpOnly flag on a session cookie stop every web attack?",
      "No — it blocks JavaScript from reading the cookie, but you still need CSRF, HTTPS, and auth checks.",
      [
        "Yes — HttpOnly prevents all SQL injection and CSRF automatically.",
        "No — HttpOnly stops the browser from sending the cookie at all.",
        "Yes — HttpOnly replaces password hashing.",
      ],
      "Reduces JS cookie theft, doesn't replace other defenses",
    ],
    [
      "Why must the backend still check resource ownership even after confirming the user is logged in?",
      "Being authenticated does not grant permission to view or edit another user's private records.",
      [
        "Because login sessions expire after 1 millisecond.",
        "Databases cannot store an owner_id column.",
        "Only guest users have resource IDs.",
      ],
      "Identity alone does not grant access to every record",
    ],
    [
      "Why is simply decoding a JWT payload NOT enough to trust it?",
      "Anyone can base64-decode or forge claims; you must verify the cryptographic signature and expiry.",
      [
        "JWT payloads are always empty strings.",
        "Decoding a JWT deletes the user's account.",
        "JWTs can only be decoded in CSS.",
      ],
      "Decoding reads data without proving authenticity",
    ],
    [
      "What does OpenID Connect (OIDC) add on top of OAuth 2.0?",
      "A standardized identity layer that provides verified user identity info (ID token).",
      [
        "A new SQL database engine.",
        "Automatic CSS dark mode.",
        "Client-side password storage in localStorage.",
      ],
      "Verified user identity layer on top of OAuth",
    ],
  ],
  "mern-stack": [
    [
      "In a MERN app, why keep the Express API and database repository layer separate from React?",
      "So the browser UI cannot directly control database operations and server rules stay enforced.",
      [
        "Because React cannot parse JSON.",
        "Because MongoDB only runs inside HTML files.",
        "Separation makes API URLs longer.",
      ],
      "UI cannot directly control database operations",
    ],
    [
      "Why should you NOT pass raw req.body JSON directly as a MongoDB query filter?",
      "Attackers could inject unexpected fields or MongoDB operators ($ne, $gt); always build allowed filters.",
      [
        "MongoDB cannot accept JSON objects.",
        "Raw filters make React components turn invisible.",
        "Express deletes req.body before routes run.",
      ],
      "Prevents unexpected fields or query operators",
    ],
    [
      "Why use MongoDB field projection when returning documents from an Express API?",
      "It returns only needed fields and avoids leaking private or unnecessary document properties.",
      [
        "Projection converts MongoDB into SQLite.",
        "Projection deletes those fields from the database permanently.",
        "Projection is only for CSS shadows.",
      ],
      "Avoids returning unnecessary or private fields",
    ],
    [
      "Why add a compound unique index on (learnerId, courseId) in MongoDB?",
      "It guarantees the same learner cannot be enrolled twice in the exact same course.",
      [
        "It sorts course names by color.",
        "It allows duplicate enrollments on purpose.",
        "It automatically backs up MongoDB to email.",
      ],
      "Prevents duplicate learner-course pairs",
    ],
    [
      "Why do paginated MERN endpoints often fetch 'limit + 1' documents?",
      "Seeing an extra document tells the API whether a next page exists without a heavy full count.",
      [
        "Because MongoDB always drops the first record.",
        "To show one blank card at the bottom.",
        "limit + 1 disables sorting.",
      ],
      "Checks whether another page exists",
    ],
    [
      "Why should MERN production secrets (like MONGO_URI and JWT_SECRET) live in host-managed environment variables?",
      "So secrets stay out of Git history and never leak into the browser React bundle.",
      [
        "Because Git refuses to store .js files.",
        "Environment variables make MongoDB queries free.",
        "React needs MONGO_URI in the browser to render buttons.",
      ],
      "Keeps secrets out of Git and browser bundle",
    ],
  ],
  "mean-stack": [
    [
      "In a MEAN stack app, why validate API payloads at runtime even when using TypeScript interfaces?",
      "TypeScript types are erased at compile time and cannot stop malformed incoming HTTP JSON.",
      [
        "TypeScript does not work with Angular.",
        "Runtime validation turns JSON into HTML.",
        "Express ignores all HTTP POST requests without interfaces.",
      ],
      "Types don't constrain arbitrary incoming JSON",
    ],
    [
      "Why validate pagination 'limit' values before calling the MongoDB repository in Express?",
      "To cap response size and protect memory and database resources from huge queries.",
      [
        "MongoDB crashes if limit is less than 100.",
        "Angular cannot display arrays with fewer than 50 items.",
        "Validation removes all database indexes.",
      ],
      "Controls resource usage and caps query size",
    ],
    [
      "Why encode a dynamic slug with encodeURIComponent() in Angular HTTP URLs?",
      "It preserves URL path segment boundaries safely when a value has special characters.",
      [
        "It encrypts the slug so nobody can read it.",
        "Angular HttpClient refuses plain English words.",
        "It automatically converts GET into POST.",
      ],
      "Preserves safe URL segment boundaries",
    ],
    [
      "Even when an Angular Reactive Form passes client validation, why must you still handle server errors?",
      "Duplicates, authorization rules, or concurrent changes can still cause the backend to reject the save.",
      [
        "Angular Reactive Forms never check required fields.",
        "Servers always reject every valid form once.",
        "Server errors automatically refresh CSS files.",
      ],
      "Duplicates or policy checks may fail on server",
    ],
    [
      "Why filter records by the authenticated user's identity inside the backend repository?",
      "It scopes the actual database query so users only retrieve records they are allowed to access.",
      [
        "Because Angular cannot display a user's name.",
        "Filtering speeds up CSS compilation.",
        "MongoDB requires every document to be public.",
      ],
      "Scopes retrieved data to authenticated identity",
    ],
    [
      "When deploying a MEAN app, why keep /api/* routes separate from the Angular SPA fallback?",
      "So unknown /api/* URLs return proper 404 JSON errors instead of accidentally serving index.html.",
      [
        "Because Express cannot serve index.html.",
        "Angular routes require returning 500 errors.",
        "HTML pages cannot call /api endpoints.",
      ],
      "Invalid API URLs should return HTTP errors, not HTML",
    ],
  ],
  "python-full-stack": [
    [
      "Why is it smart to pick one clear full-stack architecture (like Django MVT or FastAPI + React) at the start?",
      "It reduces complexity and keeps ownership between browser, backend, and database clear.",
      [
        "Because Python cannot connect to databases otherwise.",
        "Using one architecture disables CSS styling.",
        "Browsers refuse to run JavaScript with Python.",
      ],
      "Reduces complexity and clarifies boundaries",
    ],
    [
      "What does a composite primary key on (learner_id, course_id) guarantee in a relational database?",
      "Each learner and course pair can appear at most once in the table.",
      [
        "A learner can only enroll in one course ever.",
        "Course names must be numbers.",
        "The table deletes old rows every hour.",
      ],
      "Each learner-course pair appears at most once",
    ],
    [
      "Why add a database UNIQUE constraint even if your Python code uses get_or_create()?",
      "Under concurrent requests, two workers could check at the same time — the DB constraint guarantees uniqueness.",
      [
        "Because Python's get_or_create() never inserts rows.",
        "UNIQUE constraints automatically style web forms.",
        "SQL databases cannot read rows without UNIQUE.",
      ],
      "Database enforces uniqueness under concurrency",
    ],
    [
      "Why avoid loading unbounded database rows into Python memory just to compute a count or sum?",
      "Pulling huge tables into Python wastes memory and time; aggregate in SQL or paginate instead.",
      [
        "Python lists cannot hold numbers.",
        "SQL has no COUNT or SUM functions.",
        "Aggregating in SQL deletes the table.",
      ],
      "Avoids excessive memory and slow processing",
    ],
    [
      "Why test both service/domain logic AND HTTP routes in a Python full-stack app?",
      "Each layer has different responsibilities and failure modes (business rules vs status codes/auth).",
      [
        "pytest cannot run more than one test file.",
        "HTTP tests skip database models completely.",
        "Service tests only check HTML font sizes.",
      ],
      "Each layer has different failure modes",
    ],
    [
      "Why should you NOT run Flask/Django development servers in production?",
      "Dev servers are built for local debugging and lack production concurrency, hardening, and lifecycle handling.",
      [
        "Dev servers only work on Tuesdays.",
        "Production ASGI/WSGI servers cannot run Python.",
        "Dev servers block HTML responses.",
      ],
      "Built for local iteration, not production serving",
    ],
  ],
  "website-hosting-and-deployment": [
    [
      "Why can't every backend API be hosted purely as static files on a CDN?",
      "Backends need a live runtime to execute server logic, talk to databases, and keep secrets private.",
      [
        "CDNs cannot serve JavaScript files.",
        "Static hosting does not support HTTPS.",
        "Browsers block static websites.",
      ],
      "Backends need runtime execution and protected secrets",
    ],
    [
      "Why should you check 'git diff --staged' before committing a release?",
      "It helps catch accidental secrets, debug logs, or unrelated files before they enter Git.",
      [
        "Git cannot push commits without running diff twice.",
        "Staged diffs automatically deploy to Vercel.",
        "It formats all CSS files into uppercase.",
      ],
      "Catches accidental secrets or unrelated files",
    ],
    [
      "Why should you run and test the production build locally before deploying?",
      "The production build can reveal missing env variables, broken asset paths, or bundling errors early.",
      [
        "Development mode and production builds are always 100% identical.",
        "Testing locally skips the need for a hosting provider.",
        "Production builds automatically fix database bugs.",
      ],
      "Catches missing env vars, asset paths, or build errors",
    ],
    [
      "Why must public frontend environment variables be separated from private server secrets?",
      "Anything bundled for the browser is visible to every visitor and cannot keep secrets safe.",
      [
        "Servers cannot read public environment variables.",
        "Private variables only work for CSS colors.",
        "Browsers delete all environment variables at startup.",
      ],
      "Browser-visible settings cannot conceal secrets",
    ],
    [
      "Why use a non-root USER inside a production Dockerfile?",
      "It follows least privilege so an app compromise has limited permissions inside the container.",
      [
        "Docker refuses to start containers as root.",
        "Non-root users double network bandwidth.",
        "It removes the need for HTTPS certificates.",
      ],
      "Limits process privileges inside container",
    ],
    [
      "Why is testing a database backup restore just as important as creating the backup?",
      "An untested backup could be incomplete, corrupted, or unusable when a real outage happens.",
      [
        "Testing restore deletes the production site.",
        "Backups automatically expire after 10 seconds.",
        "SQLite cannot back up tables without running HTML.",
      ],
      "Backup may be incomplete or unusable until tested",
    ],
  ],
  "real-world-projects": [
    [
      "In the 10 Real-World Project Ideas track, which project is ideal to start with at the Basic level using HTML, CSS, and JavaScript?",
      "Personal Developer Portfolio Website (showcasing bio, skills, projects, and a safe contact form).",
      [
        "A distributed banking mainframe with zero HTML.",
        "Team Project Planner with Docker clusters before learning HTML.",
        "Only writing a README without any working web page.",
      ],
      "Personal Developer Portfolio Website",
    ],
    [
      "Why should tasks in a Task Manager & Daily Habit Tracker keep stable unique IDs?",
      "So edits, completions, and deletes always target the exact intended task even as the list changes.",
      [
        "Stable IDs automatically sort tasks by color.",
        "Browsers cannot store strings in localStorage.",
        "Without IDs, CSS grid layouts fail.",
      ],
      "Edits and deletes target the exact intended item",
    ],
    [
      "In an Interactive Quiz & Study Progress App, why separate scoring logic from the question UI?",
      "It makes scoring easy to test and easier to move to a trusted backend server later.",
      [
        "Because UI components cannot display numbers.",
        "Separating logic disables keyboard navigation.",
        "Scoring logic only runs inside CSS.",
      ],
      "Simplifies testing and future server-side scoring",
    ],
    [
      "In a Mini Learning Portal with Quiz Certificates, why shouldn't the server trust a raw user_id sent by the browser?",
      "Clients can tamper with request fields; always verify identity and permissions from the server session.",
      [
        "JSON payloads cannot contain underscores.",
        "Servers never store user IDs in databases.",
        "Verified sessions cannot read HTTP requests.",
      ],
      "Use verified server identity and permissions",
    ],
    [
      "Why use atomic SQL transactions in an Inventory & GST Billing Management System?",
      "So stock counts and sale/restock logs stay consistent and never disagree if an error happens midway.",
      [
        "Transactions make stock counts always equal zero.",
        "Transactions only apply to frontend CSS.",
        "Transactions disable primary keys.",
      ],
      "Stock counts and movement logs stay consistent",
    ],
    [
      "Before publishing any of the 10 real-world projects to your portfolio, what self-check items should you complete?",
      "Responsive mobile/desktop UI, input/server validation, clean Git commits, README + screenshots, and a live HTTPS URL.",
      [
        "Skip README, hide the code, and test only on one desktop width.",
        "Commit secret API keys directly into public GitHub repos.",
        "Avoid deploying a live demo link.",
      ],
      "Responsive UI, validation, Git, README, live HTTPS URL",
    ],
  ],

  // === 06. APP DEVELOPMENT (12 PDFs: Android, iOS, Cross-Platform, Release) ===
  "android-development": [
    [
      "What is the main role of an Activity in an Android app?",
      "It hosts the app's UI and participates in the Android screen lifecycle.",
      [
        "It stores SQLite tables permanently on a remote server.",
        "It replaces the Gradle build tool.",
        "It only plays MP3 audio files.",
      ],
      "Hosts app UI and screen lifecycle",
    ],
    [
      "In Jetpack Compose, what triggers a composable function to recompose?",
      "A change to observable state that the composable reads.",
      [
        "Restarting the computer every hour.",
        "Changing a comment inside Kotlin code.",
        "Uninstalling Android Studio.",
      ],
      "Change to observable state read by composable",
    ],
    [
      "Why should Android navigation pass a small ID instead of a huge lesson object between screens?",
      "It keeps navigation arguments small and lets the destination screen load fresh data.",
      [
        "Android screens cannot display text longer than 5 letters.",
        "Navigation graphs do not allow passing strings or integers.",
        "Passing IDs disables the back button.",
      ],
      "Keeps navigation small and loads current data",
    ],
    [
      "Why should an Android ViewModel expose a read-only StateFlow instead of a MutableStateFlow?",
      "UI screens can observe state updates cleanly without directly mutating ViewModel state.",
      [
        "StateFlow never emits new updates.",
        "Kotlin forbids private properties inside classes.",
        "MutableStateFlow cannot hold booleans.",
      ],
      "UI observes state without mutating directly",
    ],
    [
      "When should you choose Room database instead of DataStore in Android?",
      "When your app needs structured tables, relationships, queries, and schema migrations.",
      [
        "When storing a single dark-mode boolean flag only.",
        "When you want to disable offline storage completely.",
        "When designing app icon colors.",
      ],
      "Structured relationships, queries, and migrations",
    ],
    [
      "Why should you NEVER block the Android main thread with slow network or database calls?",
      "Blocking the main thread freezes the UI screen, drops frames, and delays touch input.",
      [
        "The main thread can only run on Wi-Fi.",
        "Kotlin coroutines do not work with databases.",
        "Blocking the main thread improves battery life.",
      ],
      "Prevents frozen screens and delayed input",
    ],
  ],
  "java-and-kotlin": [
    [
      "What is JVM bytecode in Java and Kotlin development?",
      "A compiled instruction format executed by a compatible Java Virtual Machine (JVM).",
      [
        "Plain uncompiled HTML markup.",
        "A mobile image format like PNG.",
        "A CSS color variable.",
      ],
      "Compiled instructions run by the JVM",
    ],
    [
      "What does a Kotlin data class automatically generate for you?",
      "Value-oriented methods like equals(), hashCode(), toString(), and copy().",
      [
        "An automatic SQL database server.",
        "Android XML layout files.",
        "An Apple App Store account.",
      ],
      "equals, hashCode, toString, and copy",
    ],
    [
      "What does Kotlin's toIntOrNull() return when given invalid text like 'abc'?",
      "It safely returns null instead of crashing with a NumberFormatException.",
      [
        "It always returns 100.",
        "It deletes the string variable.",
        "It immediately closes the Android app.",
      ],
      "Returns null instead of throwing exception",
    ],
    [
      "How is Kotlin's coroutine delay() different from Java's Thread.sleep()?",
      "delay() suspends the coroutine cleanly without blocking the underlying thread.",
      [
        "delay() freezes the entire phone screen.",
        "Thread.sleep() runs faster without pausing.",
        "Both block the UI thread identically.",
      ],
      "Suspends coroutine without blocking the thread",
    ],
    [
      "In Kotlin-Java interoperability, what is a 'platform type' (like String!)?",
      "A type coming from Java whose nullability is not fully guaranteed to Kotlin.",
      [
        "A special type that only works on Linux.",
        "An Android Play Store category.",
        "A type that cannot be converted to text.",
      ],
      "Java type with unknown nullability in Kotlin",
    ],
    [
      "Why model Android UI screen states (Loading, Success, Error) using a Kotlin sealed type?",
      "It restricts valid states to a known set and lets the compiler check exhaustive when() branches.",
      [
        "Sealed types turn off all compiler warnings.",
        "Sealed classes can never hold properties.",
        "They replace Jetpack Compose completely.",
      ],
      "Limits valid states for exhaustive handling",
    ],
  ],
  "android-studio": [
    [
      "What is the SDK Manager in Android Studio used for?",
      "Installing and managing Android SDK platform versions, emulators, and build tools.",
      [
        "Writing user reviews on Google Play.",
        "Editing Photoshop graphics.",
        "Replacing Kotlin with Python.",
      ],
      "Managing Android SDK platforms and tools",
    ],
    [
      "How do compileSdk and minSdk differ in an Android Gradle file?",
      "compileSdk chooses which Android APIs your code compiles against; minSdk sets the oldest Android OS allowed to run the app.",
      [
        "minSdk is always larger than compileSdk.",
        "Both set the screen width of the emulator.",
        "compileSdk sets the app's Play Store price.",
      ],
      "compileSdk selects build APIs; minSdk sets oldest supported OS",
    ],
    [
      "What is an AVD (Android Virtual Device) in Android Studio?",
      "A configurable virtual Android emulator with a chosen hardware profile and system image.",
      [
        "A physical USB charging cable.",
        "A Kotlin math library.",
        "A remote SQL database.",
      ],
      "Configurable virtual Android emulator device",
    ],
    [
      "Why is using Android Studio's Debugger often better than relying only on Logcat print statements?",
      "The debugger lets you pause at breakpoints, inspect live variable values, and step through code interactively.",
      [
        "Logcat cannot display text messages.",
        "The debugger automatically rewrites your entire app.",
        "Breakpoints delete all bugs permanently.",
      ],
      "Interactive inspection of live values and flow",
    ],
    [
      "Why should Jetpack Compose @Preview functions use fixed sample data instead of live network calls?",
      "Fixed sample data keeps previews fast, predictable, and independent of external servers.",
      [
        "@Preview cannot render text strings.",
        "Android Studio has no internet connection.",
        "Live network calls are required for colors to work.",
      ],
      "Predictable and independent of remote services",
    ],
    [
      "What is a Build Variant in Android Studio?",
      "The combination of a build type (like debug or release) and any configured product flavors.",
      [
        "A dark or light editor font theme.",
        "The number of USB ports on a laptop.",
        "A separate GitHub repository.",
      ],
      "Combination of build type and product flavors",
    ],
  ],
  "ios-development": [
    [
      "What does an Xcode Scheme control in iOS development?",
      "Which targets and settings are used when building, running, testing, profiling, or archiving the app.",
      [
        "The color wallpaper on the Mac desktop.",
        "How many apps a user can install on iPhone.",
        "The Wi-Fi password on the iOS Simulator.",
      ],
      "Build, run, test, and archive settings for targets",
    ],
    [
      "Why should an iOS app save important user changes right away instead of waiting until termination?",
      "iOS can suspend or terminate background apps without giving a final chance to save.",
      [
        "iPhones delete all apps every midnight.",
        "Swift cannot write files while an app is open.",
        "iOS apps never go into the background.",
      ],
      "OS can terminate app without final save chance",
    ],
    [
      "When is UserDefaults appropriate in an iOS app?",
      "For small non-sensitive preferences (like theme or sort order), NOT for large databases or secret tokens.",
      [
        "For storing raw user passwords and private API keys.",
        "For storing 50,000 relational rows with joins.",
        "For uploading videos to the App Store.",
      ],
      "Small non-sensitive preferences only",
    ],
    [
      "When fetching data with URLSession in iOS, why check the HTTP status code before decoding JSON?",
      "A server error (like 404 or 500) may return an error payload instead of the expected success JSON.",
      [
        "URLSession only returns status 200 forever.",
        "Codable cannot parse JSON objects.",
        "HTTP status codes replace HTTPS encryption.",
      ],
      "Server errors may not match expected success JSON",
    ],
    [
      "Why should icon-only iOS controls include an accessibilityLabel?",
      "It tells VoiceOver and assistive technologies the clear purpose of the control.",
      [
        "It changes the icon color to neon green.",
        "Xcode refuses to compile without hiding all icons.",
        "It speeds up App Store downloads.",
      ],
      "Communicates control purpose to assistive tech",
    ],
    [
      "What is Xcode Instruments used for in iOS development?",
      "Measuring runtime performance, memory leaks, CPU usage, and resource bottlenecks.",
      [
        "Drawing app store marketing banners.",
        "Editing JSON files in a browser.",
        "Sending push notifications to Android.",
      ],
      "Measuring runtime performance and resource issues",
    ],
  ],
  "swift-and-swiftui": [
    [
      "What is the difference between 'let' and 'var' in Swift?",
      "'let' declares a constant that cannot be reassigned, while 'var' declares a mutable variable.",
      [
        "'let' is only for strings and 'var' is only for numbers.",
        "'var' cannot change after initialization.",
        "Both mean the exact same thing.",
      ],
      "let is constant; var allows reassignment",
    ],
    [
      "What does a Swift Optional (like String?) represent?",
      "A value that may either hold a valid value or be absent (nil).",
      [
        "A variable that is always a number.",
        "A button that cannot be tapped.",
        "A mandatory compiler crash.",
      ],
      "A value that may be present or nil",
    ],
    [
      "Why should SwiftUI Lists and ForEach loops use stable item IDs?",
      "Stable IDs let SwiftUI track, update, and animate the exact right rows when data changes.",
      [
        "Without IDs, SwiftUI hides all text.",
        "IDs automatically translate the app into Spanish.",
        "IDs disable scrolling on iPhones.",
      ],
      "Lets SwiftUI identify items accurately on changes",
    ],
    [
      "What does a SwiftUI @Binding provide to a child view?",
      "Two-way read/write access to state owned by a parent view.",
      [
        "A read-only static image asset.",
        "A permanent database connection.",
        "Automatic App Store approval.",
      ],
      "Read/write access to parent-owned state",
    ],
    [
      "In SwiftUI forms, why should you trim whitespace before validating a required title?",
      "Because text made only of spaces should not be accepted as a valid title.",
      [
        "Swift strings cannot contain spaces.",
        "Trimming converts strings into integers.",
        "Forms erase all letters when trimmed.",
      ],
      "Spaces-only text is not meaningful input",
    ],
    [
      "Why keep heavy computation outside a SwiftUI View's 'body' property?",
      "SwiftUI may re-evaluate body frequently, so separating logic avoids wasted work and makes testing easy.",
      [
        "SwiftUI body cannot contain VStack or Text.",
        "body only runs once per year.",
        "Swift forbids functions inside structs.",
      ],
      "Avoids repeated work on updates and aids testing",
    ],
  ],
  "flutter-and-dart": [
    [
      "In Dart, why use 'final' for model class fields?",
      "It prevents accidental reassignment after the object is constructed.",
      [
        "It deletes the field after one read.",
        "It allows changing the field from anywhere.",
        "It converts numbers into strings automatically.",
      ],
      "Prevents accidental reassignment after construction",
    ],
    [
      "What are Widgets in Flutter?",
      "Immutable blueprints/descriptions of UI configuration that Flutter uses to build the interface.",
      [
        "Only native Android XML files.",
        "Database tables stored on Google Cloud.",
        "External JavaScript plugins.",
      ],
      "Immutable descriptions of UI configuration",
    ],
    [
      "What does calling setState() inside a Flutter StatefulWidget do?",
      "It notifies Flutter that state changed so the widget rebuilds with the updated UI.",
      [
        "It restarts the entire phone.",
        "It saves all files to GitHub.",
        "It permanently freezes the screen.",
      ],
      "Marks widget to rebuild after state change",
    ],
    [
      "Why should you use ListView.builder instead of a plain Column for long lists in Flutter?",
      "ListView.builder builds list rows lazily on demand as the user scrolls, saving memory.",
      [
        "Columns cannot hold more than 2 widgets.",
        "ListView.builder removes all touch events.",
        "ListView.builder works only on web browsers.",
      ],
      "Builds items lazily as needed instead of all at once",
    ],
    [
      "What is the difference between a Future and a Stream in Dart?",
      "A Future completes with a single async result once; a Stream can emit multiple events over time.",
      [
        "A Future emits endless values; a Stream never finishes.",
        "Streams only work with local numbers.",
        "They are identical classes with different names.",
      ],
      "Future completes once; Stream emits multiple events",
    ],
    [
      "What is a Flutter Widget Test?",
      "An automated test that renders a widget tree in a controlled test environment and checks its UI behavior.",
      [
        "A manual speed test on a physical phone only.",
        "A test that checks Wi-Fi router strength.",
        "A CSS linting script.",
      ],
      "Tests widget tree and UI behavior in test environment",
    ],
  ],
  "react-native": [
    [
      "What does React Native render on Android and iOS devices?",
      "React components backed by real native mobile UI views (not just an HTML WebView).",
      [
        "Only desktop PDF documents.",
        "Plain HTML <div> tags inside Safari.",
        "Command-line terminal menus only.",
      ],
      "React components backed by native mobile UI",
    ],
    [
      "In React Native state updates, why use a functional updater like setCount(c => c + 1)?",
      "It always calculates the next state from the latest queued state value.",
      [
        "Normal setCount(0) is a syntax error.",
        "Functional updaters save directly to Firebase.",
        "It skips re-rendering the screen.",
      ],
      "Uses latest queued state for next value",
    ],
    [
      "Why use FlatList instead of mapping a huge array inside a plain ScrollView in React Native?",
      "FlatList virtualizes rows and renders only the visible window, saving memory and keeping scroll smooth.",
      [
        "ScrollView cannot scroll vertically.",
        "FlatList deletes items after 5 seconds.",
        "React Native forbids Array.map().",
      ],
      "Renders only visible window to save resources",
    ],
    [
      "When calling fetch() in React Native, why should you still check response.ok?",
      "Because fetch() resolves its Promise even for HTTP 404 or 500 error responses.",
      [
        "Because fetch() only works offline.",
        "Checking response.ok disables JSON parsing.",
        "fetch() throws on every HTTP 200 status.",
      ],
      "Fetch resolves even on HTTP error statuses",
    ],
    [
      "Why set accessibilityState (such as checked or disabled) on custom React Native controls?",
      "So screen readers like TalkBack and VoiceOver announce the control's live state accurately.",
      [
        "To change the phone's volume automatically.",
        "To bypass App Store review.",
        "To hide the button from sighted users.",
      ],
      "Assistive tech reports current semantic state",
    ],
    [
      "Why test real native Android/iOS builds in addition to JavaScript unit tests in React Native?",
      "Some bugs only show up in native modules, OS permissions, packaging, or platform configs.",
      [
        "JavaScript tests never test logic.",
        "Native builds automatically fix syntax errors.",
        "Simulators cannot run React Native.",
      ],
      "Catches native API, packaging, and platform config bugs",
    ],
  ],
  "firebase-integration": [
    [
      "What is the Firebase Local Emulator Suite used for?",
      "Developing and testing Auth, Firestore, Rules, and Functions locally without touching production data.",
      [
        "Emulating iPhone hardware screens.",
        "Deleting production user accounts automatically.",
        "Compressing Android APK icons.",
      ],
      "Develop and test locally without touching production",
    ],
    [
      "In Firebase apps, what is the difference between Authentication and Authorization?",
      "Authentication proves who the user is; authorization (like Security Rules) controls what they may access.",
      [
        "Authentication replaces all Firestore Security Rules.",
        "Authorization is only for choosing usernames.",
        "They mean the exact same thing.",
      ],
      "Auth proves identity; authorization controls allowed actions",
    ],
    [
      "Why apply a .limit() to a Cloud Firestore realtime query?",
      "It caps how many documents are initially downloaded and watched, saving bandwidth and reads.",
      [
        "Firestore crashes if a query returns fewer than 100 docs.",
        "limit() encrypts user passwords.",
        "limit() turns off offline persistence.",
      ],
      "Bounds initial data downloaded and listener work",
    ],
    [
      "Why should Firestore Security Rules validate document field types and values — not just check login?",
      "Even logged-in users could submit malformed or unexpected fields if rules don't validate schema.",
      [
        "Logged-in users can never send invalid requests.",
        "Security rules only check app theme colors.",
        "Firestore automatically rejects all string fields.",
      ],
      "Stops authorized users writing malformed/unexpected data",
    ],
    [
      "Why should you avoid placing private sensitive details directly inside push notification text?",
      "Notifications often appear on lock screens where other people nearby can read them.",
      [
        "Push notifications cannot display letters.",
        "Firebase blocks notifications shorter than 50 words.",
        "Lock screens delete the app on arrival.",
      ],
      "Lock-screen previews may be visible to others",
    ],
    [
      "Does Firebase App Check replace Authentication and Security Rules?",
      "No — App Check verifies app attestation as an extra layer, not a replacement for auth/rules.",
      [
        "Yes — with App Check you can leave Firestore completely public.",
        "Yes — App Check logs every user in automatically.",
        "No — App Check is only for CSS styling.",
      ],
      "No, complements authentication and authorization",
    ],
  ],
  "mobile-app-ui-ux": [
    [
      "How does UX (User Experience) differ from UI (User Interface) in mobile apps?",
      "UX covers the complete end-to-end journey and ease of tasks; UI focuses on visual controls and layout.",
      [
        "UX is only choosing colors; UI is writing backend SQL.",
        "UI and UX are unrelated to mobile users.",
        "UX only applies to desktop websites.",
      ],
      "UX is overall task experience; UI is controls and visuals",
    ],
    [
      "Why should mobile bottom navigation keep primary destinations small and clear (3–5 tabs)?",
      "A compact hierarchy fits thumb reach and is much easier for users to spot and remember.",
      [
        "Phones cannot render more than 2 buttons.",
        "Too few tabs make apps crash.",
        "Navigation bars should always hold 15 tabs.",
      ],
      "Small clear hierarchy is easier to discover and remember",
    ],
    [
      "What is a low-fidelity wireframe?",
      "A simple structural sketch used to test screen layout and flow before spending time on visual polish.",
      [
        "The final signed APK uploaded to Play Store.",
        "A high-resolution 3D game animation.",
        "A database backup file.",
      ],
      "Simple structural sketch testing layout and flow",
    ],
    [
      "Why should a mobile form keep the user's entered text when submission fails due to an error?",
      "So users can fix the issue quickly without retyping everything from scratch.",
      [
        "Clearing the entire form makes users happier.",
        "Mobile keyboards cannot edit existing text.",
        "Forms automatically save passwords to public URLs.",
      ],
      "Users recover without retyping everything",
    ],
    [
      "Why should mobile apps avoid using color ALONE to show success or error status?",
      "Users with color-vision differences still need icons or text labels to understand the status clearly.",
      [
        "Phones can only display black and white.",
        "Red and green text cannot render on iOS.",
        "Icons disable screen readers.",
      ],
      "Users who can't distinguish colors still need clear status",
    ],
    [
      "What makes a UI/UX design handoff truly actionable for developers?",
      "Clear screen states (loading/empty/error), component specs, interactions, and testable acceptance criteria.",
      [
        "Sending one cropped screenshot with no notes.",
        "Hiding spacing and font sizes.",
        "Skipping mobile small-screen layouts.",
      ],
      "Explicit states, component behavior, and acceptance criteria",
    ],
  ],
  "api-integration": [
    [
      "What is an HTTP status code in API integration?",
      "A numeric code in the server's response indicating whether the request succeeded or how it failed.",
      [
        "A secret encryption key stored in mobile RAM.",
        "The user's phone area code.",
        "The total size of the JSON file in megabytes.",
      ],
      "Numeric indicator of request outcome",
    ],
    [
      "Why should mobile apps validate incoming JSON payloads at runtime even when using TypeScript or Swift types?",
      "Compile-time types cannot prevent a remote server from sending unexpected or missing fields at runtime.",
      [
        "JSON files never contain strings.",
        "TypeScript checks remote servers before deployment.",
        "Runtime validation disables HTTPS.",
      ],
      "Static types don't verify remote server responses",
    ],
    [
      "Why build query strings with URLSearchParams (or platform URL builders) instead of manual string joining?",
      "It properly encodes special characters and formats query parameters safely.",
      [
        "Manual strings cannot contain question marks.",
        "URLSearchParams speeds up CPU clock rate.",
        "It hides the URL from the server.",
      ],
      "Encodes and constructs query parameters safely",
    ],
    [
      "What does 'idempotency' mean when designing API retries?",
      "Repeating the exact same request produces the same intended server effect as performing it once.",
      [
        "Every retry creates a brand-new duplicate order.",
        "The API only responds on the second try.",
        "Requests can never fail over mobile networks.",
      ],
      "Repeating request produces same intended effect",
    ],
    [
      "Why should a mobile client treat a cursor pagination token as opaque?",
      "Its internal format belongs to the server and may change without warning — pass it back unchanged.",
      [
        "Clients should manually edit cursors to skip auth.",
        "Cursors are always integers starting at 1.",
        "Opaque cursors disable scrolling.",
      ],
      "Internal format belongs to server and may change",
    ],
    [
      "Why inject a fake/mock HTTP transport when testing mobile API clients?",
      "It lets tests simulate success, 401, timeout, and 500 errors reliably without hitting live networks.",
      [
        "Real networks cannot return HTTP 200.",
        "Mocking deletes your real backend server.",
        "Tests can only run on cellular 5G.",
      ],
      "Repeatable tests without live network or real data",
    ],
  ],
  "app-testing": [
    [
      "What is a 'pass criterion' in mobile app testing?",
      "A clear, observable condition that must be met for a test case to count as passing.",
      [
        "Guessing that the app looks okay visually.",
        "The user's login password.",
        "A compiler warning you choose to ignore.",
      ],
      "Defined observable condition for test to pass",
    ],
    [
      "Why is testing boundary inputs (like 0, empty string, max length) so valuable in unit tests?",
      "Edge values near limits catch off-by-one and validation bugs that normal happy-path tests miss.",
      [
        "Boundary inputs make unit tests skip assertions.",
        "Happy-path tests already find 100% of all bugs.",
        "Empty strings cannot be passed to functions.",
      ],
      "Limit values catch bugs happy-path tests miss",
    ],
    [
      "Why inject dependencies (like fake storage or fake API) in app tests?",
      "Tests can control exact inputs and failure cases cleanly without relying on real external systems.",
      [
        "Injecting dependencies slows down production apps.",
        "Real production databases should be wiped by tests.",
        "Unit tests cannot run without Wi-Fi.",
      ],
      "Control inputs and failures without real external systems",
    ],
    [
      "Why prefer accessible selectors (like visible label or role) in mobile UI tests?",
      "They match what real users interact with and help catch accessibility regressions early.",
      [
        "Accessible selectors break on every CSS change.",
        "Screen readers cannot read labels.",
        "They disable tap events in tests.",
      ],
      "Target meaningful controls and catch accessibility bugs",
    ],
    [
      "Why should QA teams record which devices and OS versions were tested?",
      "Because passing on one phone/OS does not guarantee correctness on older OS versions or different screen sizes.",
      [
        "Every Android and iOS device behaves 100% identically.",
        "OS versions never affect permissions or layouts.",
        "Device logs are only used for marketing.",
      ],
      "Passing on one config doesn't prove correctness everywhere",
    ],
    [
      "What is a 'release gate' in CI/CD mobile app pipelines?",
      "A defined quality check (like tests, lint, crash threshold) that a build must pass before shipping.",
      [
        "A physical door at the office.",
        "A button that skips all automated tests.",
        "A splash screen animation.",
      ],
      "Quality requirement build must meet before release",
    ],
  ],
  "app-publishing": [
    [
      "What is a Release Candidate (RC) build in mobile app publishing?",
      "A near-final version prepared for final QA verification before public store release.",
      [
        "The very first blank project scaffold.",
        "An outdated version deleted from the store.",
        "A debug-only wireframe sketch.",
      ],
      "Version prepared for final checks before release",
    ],
    [
      "Why do mobile apps track BOTH an integer build number (versionCode) AND a readable version label (like 1.2.0)?",
      "Build numbers uniquely identify exact store artifacts, while version labels communicate updates clearly to users.",
      [
        "Stores ignore version numbers completely.",
        "Build numbers can stay at 1 forever on every update.",
        "Version labels replace app icons.",
      ],
      "Identify exact artifacts and communicate updates",
    ],
    [
      "How does an Android App Bundle (.aab) differ from an APK?",
      "An AAB is a publishing format Google Play uses to generate optimized per-device APKs; an APK is directly installable.",
      [
        "An AAB is only for iPhones.",
        "An APK cannot be installed on Android phones.",
        "Both formats are identical audio files.",
      ],
      "AAB packages for store distribution; APK is installable",
    ],
    [
      "Why should you inventory third-party SDKs before filling out Play Store / App Store privacy disclosures?",
      "Third-party SDKs may collect device or analytics data that you must accurately disclose to users and stores.",
      [
        "Third-party SDKs never collect any data.",
        "Privacy policies are optional for all apps.",
        "SDKs automatically write your store screenshots.",
      ],
      "SDKs can affect what data the app collects or shares",
    ],
    [
      "Why release a new app update to a limited beta/staged audience first (e.g. 10%)?",
      "It uncovers real-world crashes or regressions early before impacting 100% of your users.",
      [
        "Play Store forbids releasing to all users eventually.",
        "Staged rollouts delete user accounts.",
        "Limited rollouts skip app signing.",
      ],
      "Uncovers issues before broader user exposure",
    ],
    [
      "Why track crash rates and metrics per app version after publishing?",
      "It quickly shows whether a crash spike is a new regression in the latest release or an older issue.",
      [
        "Crash logs are only useful before writing code.",
        "Version tracking disables push notifications.",
        "All versions always share identical crash rates.",
      ],
      "Distinguishes new regressions from pre-existing behavior",
    ],
  ],

  // === 07. CYBERSECURITY & ETHICAL HACKING (16 PDFs) ===
  "cybersecurity-fundamentals": [
    [
      "What are the three core pillars of the CIA Triad in cybersecurity?",
      "Confidentiality, Integrity, and Availability.",
      [
        "Code, Internet, and Antivirus.",
        "Cookies, Images, and Audio.",
        "Cloud, Infrastructure, and Apps.",
      ],
      "Confidentiality, Integrity, and Availability",
    ],
    [
      "What is 'residual risk' in cybersecurity risk management?",
      "The risk that still remains after security controls have been applied.",
      [
        "Risk that exists before any computer is bought.",
        "A type of antivirus software license.",
        "Zero risk after installing a single firewall.",
      ],
      "Risk remaining after controls are applied",
    ],
    [
      "What should you do when you receive an unexpected email or call asking for your password?",
      "Verify independently through an official channel and report it instead of sharing credentials.",
      [
        "Reply immediately with your password so your account stays open.",
        "Forward your password to every coworker.",
        "Turn off multi-factor authentication right away.",
      ],
      "Verify independently and report, never share",
    ],
    [
      "Why do security systems separate authentication from authorization?",
      "Proving who a user is does not automatically mean they have permission to access every resource.",
      [
        "Because passwords only work on Mondays.",
        "So every logged-in user automatically gets admin rights.",
        "Authorization only styles the login button.",
      ],
      "Verified user is not entitled to every resource",
    ],
    [
      "Why is 'defense in depth' important in cybersecurity?",
      "Layering multiple safeguards reduces reliance on any single control failing.",
      [
        "It uses only one strong password with no other checks.",
        "It hides network cables underground.",
        "It removes the need for backups and updates.",
      ],
      "Multiple safeguards reduce single-point failure",
    ],
    [
      "In NIST Cybersecurity Framework (CSF) 2.0, which function sets security oversight and accountability?",
      "Govern",
      ["Delete", "Advertise", "Compile"],
      "Govern",
    ],
  ],
  "computer-networking": [
    [
      "What is the main role of a router in computer networking?",
      "Forward packets between different networks.",
      [
        "Compile Python source code into machine language.",
        "Store website CSS fonts inside a monitor.",
        "Replace user passwords with hashes.",
      ],
      "Forward packets between networks",
    ],
    [
      "What does 'encapsulation' mean in the OSI and TCP/IP networking models?",
      "Wrapping data with layer-specific protocol headers as it moves down the stack.",
      [
        "Deleting IP headers before sending packets.",
        "Compressing images into PNG format.",
        "Unplugging Ethernet cables from switches.",
      ],
      "Wrapping data in layer protocol headers",
    ],
    [
      "What does the CIDR subnet notation '/26' mean in an IPv4 address?",
      "The first 26 bits identify the network prefix.",
      [
        "The router supports at most 26 cables.",
        "The password must be 26 letters long.",
        "The packet expires after 26 hours.",
      ],
      "First 26 bits identify the IPv4 network prefix",
    ],
    [
      "Why does a TCP/UDP port number alone NOT prove which application is running?",
      "Services can be configured on non-default ports or carry different protocols.",
      [
        "Port numbers are randomly erased on every byte.",
        "Computers only have one port number total.",
        "Ports only exist on wireless printers.",
      ],
      "Services can run on non-default ports",
    ],
    [
      "What is the primary purpose of DNS (Domain Name System)?",
      "Resolve human-readable domain names into network records like IP addresses.",
      [
        "Encrypt local hard drives automatically.",
        "Assign physical MAC addresses to network cards.",
        "Draw web page layouts in CSS.",
      ],
      "Resolve domain names to IP addresses",
    ],
    [
      "What does a 'default route' specify on a router or host?",
      "The next hop or interface used for destinations that have no more specific route.",
      [
        "The administrator's default login password.",
        "The fastest web browser installed on the PC.",
        "The maximum Wi-Fi signal brightness.",
      ],
      "Next hop for destinations without specific route",
    ],
  ],
  "linux-fundamentals": [
    [
      "What is a Linux shell (such as Bash)?",
      "A command-line program that interprets commands and runs shell scripts.",
      [
        "A physical metal cover around a laptop.",
        "An image editor for designing logos.",
        "A spreadsheet tool for GST billing.",
      ],
      "Program that interprets commands and scripts",
    ],
    [
      "What does the Linux command 'pwd' display?",
      "The full path of your current working directory.",
      [
        "Every user's secret login password.",
        "The CPU temperature in Celsius.",
        "The list of installed web browsers.",
      ],
      "Current working directory",
    ],
    [
      "What does Linux file permission mode '600' (rw-------) mean?",
      "Only the file owner can read and write; group and others have no access.",
      [
        "Everyone on the system can read, write, and execute the file.",
        "The file is deleted after 600 seconds.",
        "Only guest users can edit the file.",
      ],
      "Owner read/write only; no group or other access",
    ],
    [
      "What does a pipe ('|') do in a Linux shell command?",
      "Connects the standard output of one command directly into the standard input of the next.",
      [
        "Turns off the Linux firewall permanently.",
        "Copies files onto a USB flash drive.",
        "Restarts the computer immediately.",
      ],
      "Sends one command's output as next command's input",
    ],
    [
      "What is a PID in Linux?",
      "A unique Process ID number assigned to a running process.",
      [
        "A Personal Internet Domain name.",
        "A folder inside /etc/fonts.",
        "A keyboard shortcut to log out.",
      ],
      "Unique identifier for a running process",
    ],
    [
      "Why should you wrap variables in double quotes (\"$file\") in Bash scripts?",
      "To prevent unintended word splitting on spaces and accidental wildcard expansion.",
      [
        "Because Bash deletes any variable that isn't quoted.",
        "Quotes automatically encrypt the variable with AES.",
        "Unquoted variables only work for numbers.",
      ],
      "Prevents word splitting and wildcard expansion",
    ],
  ],
  cryptography: [
    [
      "Is Base64 a form of encryption?",
      "No — Base64 is plain reversible encoding with no secret key.",
      [
        "Yes — Base64 is stronger than AES-256.",
        "Yes — nobody can decode Base64 without a quantum computer.",
        "No — Base64 is a Linux firewall rule.",
      ],
      "No, reversible encoding without a secret key",
    ],
    [
      "What does Authenticated Encryption (AEAD, like AES-GCM) provide?",
      "Confidentiality PLUS integrity and authenticity for encrypted and associated data.",
      [
        "Only file compression without any key.",
        "Publicly readable plaintext without hashing.",
        "Automatic Wi-Fi router setup.",
      ],
      "Confidentiality plus integrity and authenticity",
    ],
    [
      "How does a digital signature differ from an HMAC?",
      "A digital signature uses asymmetric keys and can be publicly verified with the sender's public key.",
      [
        "HMAC uses public keys and signatures use no keys.",
        "Digital signatures cannot verify message integrity.",
        "Both share the exact same single secret key publicly.",
      ],
      "Publicly verifiable with sender's public key",
    ],
    [
      "Why are unique random salts used when hashing user passwords?",
      "So two users with the exact same password still produce completely different stored hashes.",
      [
        "So admins can easily reverse hashes back to plaintext.",
        "To make passwords shorter than 4 characters.",
        "Salts replace HTTPS on login pages.",
      ],
      "Identical passwords produce different stored hashes",
    ],
    [
      "Why must a browser or client validate the server's TLS certificate identity?",
      "Encryption alone does not prove you connected to the genuine server instead of an imposter.",
      [
        "Certificates only make pages load in dark mode.",
        "Without validation, HTML images cannot show colors.",
        "TLS certificates store the user's local files.",
      ],
      "Encryption alone doesn't prove server identity",
    ],
    [
      "Why should secret keys NEVER be hardcoded directly inside source code or client bundles?",
      "Anyone with access to the repo or browser bundle can extract and misuse those secrets.",
      [
        "Compilers forbid strings longer than 10 characters.",
        "Hardcoded keys expire after 5 seconds.",
        "Source code cannot contain letters and digits together.",
      ],
      "Source repos and client bundles expose secrets",
    ],
  ],
  "network-security": [
    [
      "What is a 'trust boundary' in network security?",
      "A point where security assumptions, privileges, or access rules change (e.g., Internet to DMZ).",
      [
        "The physical length of an Ethernet cable.",
        "A Wi-Fi password written on a sticky note.",
        "The maximum screen size of a firewall dashboard.",
      ],
      "Point where security assumptions or rules change",
    ],
    [
      "Does placing servers in a VLAN alone guarantee full network security?",
      "No — you also need routing policies, firewall access controls, and management hardening.",
      [
        "Yes — VLANs automatically block all malware and phishing.",
        "Yes — VLANs replace TLS encryption completely.",
        "No — VLANs disable Ethernet switches.",
      ],
      "No, routing policies and access controls also needed",
    ],
    [
      "How does an IDS (Intrusion Detection System) differ from an IPS (Intrusion Prevention System)?",
      "An IDS detects and alerts on suspicious traffic; an IPS sits inline and can actively block it.",
      [
        "An IDS blocks cables physically while an IPS writes HTML.",
        "An IPS only sends emails without blocking anything.",
        "They are two spellings for a web browser.",
      ],
      "IDS detects and alerts; IPS can actively block",
    ],
    [
      "What does a VPN (Virtual Private Network) provide?",
      "An encrypted tunnel protecting traffic between defined network endpoints across untrusted links.",
      [
        "Free unlimited disk space on local hard drives.",
        "Automatic bug fixes in JavaScript code.",
        "Removal of all passwords on internal servers.",
      ],
      "Protected encrypted tunnel between endpoints",
    ],
    [
      "Why does Zero Trust avoid granting implicit trust just because a device is on the internal LAN?",
      "Network location alone does not prove user identity, device health, or authorization.",
      [
        "Because internal LANs cannot route TCP packets.",
        "Because Zero Trust turns off all corporate Wi-Fi.",
        "Internal servers never need authentication.",
      ],
      "Location alone doesn't prove identity or authorization",
    ],
    [
      "Why is establishing a normal traffic baseline important in network monitoring?",
      "Knowing what normal traffic looks like helps analysts spot unusual spikes or suspicious anomalies.",
      [
        "Baselines delete old log files automatically.",
        "Baselines slow down the office internet speed.",
        "Without a baseline, routers cannot forward IPv4.",
      ],
      "Provides context to spot unusual deviations",
    ],
  ],
  "web-application-security": [
    [
      "Why is browser/client-side input validation NOT enough for web application security?",
      "Attackers can bypass browser checks directly; the server must always enforce validation.",
      [
        "Browsers never run HTML or JavaScript.",
        "Server validation only checks CSS colors.",
        "Client-side validation deletes form fields.",
      ],
      "Server must enforce validation regardless of client",
    ],
    [
      "Why do bound parameters (prepared statements) prevent SQL Injection?",
      "They keep user-supplied values strictly separate from the SQL command structure.",
      [
        "They encrypt the entire SQLite database file.",
        "They block all SELECT statements completely.",
        "They convert SQL queries into CSS stylesheets.",
      ],
      "Separate SQL structure from data values",
    ],
    [
      "Why is using DOM 'textContent' safer than 'innerHTML' against Cross-Site Scripting (XSS)?",
      "textContent renders untrusted input strictly as plain text without executing HTML or scripts.",
      [
        "innerHTML cannot display English letters.",
        "textContent disables mouse clicks on the page.",
        "textContent automatically hashes passwords.",
      ],
      "Does not interpret user text as HTML markup",
    ],
    [
      "What is CSRF (Cross-Site Request Forgery) protection designed to prevent?",
      "Malicious sites tricking a victim's browser into sending unwanted authenticated state-changing requests.",
      [
        "Slow image downloads over 3G networks.",
        "Users forgetting their email address.",
        "CSS styles leaking between two tabs.",
      ],
      "Unwanted state-changing requests using victim's session",
    ],
    [
      "Why must an API check object ownership even after verifying the user is logged in?",
      "Being logged in does not authorize a user to view or modify another user's private records (IDOR).",
      [
        "Logged-in users have no user ID on the server.",
        "Databases can only store one user per table.",
        "Ownership checks disable HTTPS.",
      ],
      "Valid account may not access another user's record",
    ],
    [
      "Why should you always retest after applying a web security fix?",
      "To verify the control truly blocks the flaw and ensure the patch introduced no regressions.",
      [
        "Security fixes automatically undo themselves after 1 minute.",
        "Browsers refuse to load pages until tested twice.",
        "Retesting skips writing code completely.",
      ],
      "Verifies control works and catches regressions",
    ],
  ],
  "ethical-hacking-fundamentals": [
    [
      "What makes a security assessment or ethical hack legally authorized?",
      "Explicit written permission from the rightful system owner within clearly defined scope boundaries.",
      [
        "Having good intentions without asking the owner.",
        "Finding a website publicly on Google Search.",
        "Using open-source tools from GitHub.",
      ],
      "Explicit owner permission within defined boundaries",
    ],
    [
      "Why do Rules of Engagement define clear 'stop conditions'?",
      "To halt testing immediately whenever safety, privacy, service stability, or scope becomes uncertain.",
      [
        "To let testers scan out-of-scope companies freely.",
        "To disable logging during the entire assessment.",
        "Stop conditions only specify lunch break times.",
      ],
      "Prevent work when safety, privacy, or scope is uncertain",
    ],
    [
      "Why perform threat modeling BEFORE starting security testing?",
      "It prioritizes the highest-risk assets and controls instead of running aimless scans.",
      [
        "Threat modeling removes all bugs automatically.",
        "It replaces the need for authorization.",
        "It only picks desktop wallpaper colors.",
      ],
      "Prioritizes controls and avoids aimless activity",
    ],
    [
      "In secure access code review, why should unknown or unexpected roles default to DENY?",
      "So typos or unexpected inputs never accidentally grant unauthorized permissions.",
      [
        "To lock out verified admins forever.",
        "Unknown roles automatically fix database bugs.",
        "Default-allow is always safer than default-deny.",
      ],
      "Unexpected values must not accidentally grant access",
    ],
    [
      "In an ethical hacking report, why clearly separate direct observation from inference?",
      "It keeps findings factual, accurate, and honest about what was actually proven vs assumed.",
      [
        "To make the report ten times longer.",
        "So developers ignore the remediation steps.",
        "Observations never include screenshots or evidence.",
      ],
      "Keeps report accurate and transparent about uncertainty",
    ],
    [
      "When should an ethical hacker immediately pause and escalate?",
      "Whenever permission, scope boundaries, safety, or sensitive data exposure becomes uncertain.",
      [
        "Only after crashing a production server.",
        "Never — keep testing even outside written scope.",
        "Only when the internet speed drops below 100 Mbps.",
      ],
      "Whenever permission, scope, or safety is uncertain",
    ],
  ],
  "authorized-penetration-testing": [
    [
      "What is the very first mandatory requirement before any penetration test begins?",
      "Explicit written authorization and a clearly defined scope (Rules of Engagement).",
      [
        "Running a full port scan on the whole internet first.",
        "Posting screenshots of target systems on social media.",
        "Installing malware on personal devices.",
      ],
      "Explicit authorization and defined scope",
    ],
    [
      "Why must a penetration test plan specify permitted testing methods explicitly?",
      "Permission to review one app or artifact does not authorize unrelated or disruptive testing.",
      [
        "Because scanners only run if methods are secret.",
        "All methods are automatically permitted everywhere.",
        "Methods only affect report font choices.",
      ],
      "Permission for one check doesn't authorize unrelated tests",
    ],
    [
      "Why include negative test cases (like forbidden 403/401 checks) in a pentest?",
      "To verify that security controls actually reject invalid, forged, or unauthorized requests.",
      [
        "To prove every user can delete admin accounts.",
        "Negative tests skip checking authentication.",
        "Positive happy-path tests already test all attacks.",
      ],
      "Controls must reject invalid or unauthorized requests",
    ],
    [
      "What makes penetration testing evidence 'reproducible'?",
      "Another reviewer can trace the exact steps and target condition to observe the same finding.",
      [
        "Writing 'Trust me, it felt insecure' with no details.",
        "Hiding the URL and request method.",
        "Deleting all logs right after testing.",
      ],
      "Another reviewer can trace the exact artifact and condition",
    ],
    [
      "Why shouldn't remediation priority rely solely on a raw CVSS severity number?",
      "Real asset criticality, internet exposure, and business impact also determine urgency.",
      [
        "CVSS scores are always random numbers.",
        "Business impact never matters to organizations.",
        "Low-severity issues are always fixed before Critical ones.",
      ],
      "Asset criticality, exposure, and business impact matter",
    ],
    [
      "Why does passing a retest NOT prove a system is 100% secure forever?",
      "A retest only verifies the specific remediated findings and conditions within that scope.",
      [
        "Because retests never check patched bugs.",
        "Because software never changes after a retest.",
        "Retests only verify CSS alignment.",
      ],
      "Verifies specific controls within scope only",
    ],
  ],
  "vulnerability-assessment": [
    [
      "Why must vulnerability management be a continuous process instead of a one-time scan?",
      "New CVEs, software updates, config changes, and dependencies constantly introduce new risks.",
      [
        "Because scanners only work once a decade.",
        "Because systems never change once deployed.",
        "Continuous scanning disables system backups.",
      ],
      "Systems, dependencies, and threats change continuously",
    ],
    [
      "Why is tracking exact software versions critical in asset inventory?",
      "Security advisories and CVE patches apply to specific version ranges and configurations.",
      [
        "Version numbers determine monitor brightness.",
        "Older versions never have vulnerabilities.",
        "Asset inventories only store office addresses.",
      ],
      "Advisories and patches depend on exact versions",
    ],
    [
      "What does CVSS (Common Vulnerability Scoring System) describe?",
      "Standardized technical severity characteristics of a vulnerability (such as exploitability and impact).",
      [
        "The annual price of an SSL certificate.",
        "The user's typing speed in words per minute.",
        "A programming language for mobile apps.",
      ],
      "Standardized technical severity scoring framework",
    ],
    [
      "Why must engineers validate automated vulnerability scanner results manually?",
      "Automated scanners can report false positives that don't actually apply to the deployed setup.",
      [
        "Scanners never detect real issues.",
        "Manual validation deletes all CVE records.",
        "Engineering teams prefer fixing nonexistent issues.",
      ],
      "Reported issue may be false positive for actual setup",
    ],
    [
      "What is a 'compensating control' in vulnerability management?",
      "An alternate safeguard (like a WAF rule or IP restriction) that reduces risk until a patch is applied.",
      [
        "Ignoring a critical vulnerability forever.",
        "Turning off the company firewall.",
        "Paying a ransom to attackers.",
      ],
      "Alternative safeguard reducing risk when patch unavailable",
    ],
    [
      "Why track asset scan COVERAGE alongside vulnerability closure rates?",
      "A 100% closure rate looks great on paper while hiding servers that were never scanned at all.",
      [
        "Coverage means how many monitors an analyst owns.",
        "Closure rate alone scans unknown servers automatically.",
        "Coverage hides patched findings.",
      ],
      "High closure rate can hide unscanned assets",
    ],
  ],
  "digital-forensics": [
    [
      "What is the core guiding principle of digital forensics?",
      "Documented, legally authorized examination that preserves original evidence integrity.",
      [
        "Editing suspect files directly on the live drive to save time.",
        "Skipping documentation so investigations go faster.",
        "Powering off machines before checking volatile RAM.",
      ],
      "Documented authorized exam preserving evidence integrity",
    ],
    [
      "Why is maintaining a strict Chain of Custody essential in digital forensics?",
      "It proves the complete history of who handled, stored, and transferred evidence with timestamps.",
      [
        "It speeds up hard drive disk rotation.",
        "It replaces cryptographic hashing completely.",
        "It is only needed for public blog posts.",
      ],
      "Establishes evidence history and accountable handling",
    ],
    [
      "Why compute a cryptographic hash (like SHA-256) of a forensic working copy?",
      "To verify mathematically that the copy's bytes match the approved original reference unaltered.",
      [
        "To compress a 500GB drive into 1KB.",
        "To erase deleted files permanently.",
        "To rename every folder alphabetically.",
      ],
      "Verifies bytes match original reference unaltered",
    ],
    [
      "Does a file's 'last modified' timestamp alone prove which person changed the file?",
      "No — timestamps can be altered or shared; proving identity requires corroborating evidence.",
      [
        "Yes — timestamps always contain a photo of the typist.",
        "Yes — file timestamps can never be modified.",
        "No — operating systems never record file dates.",
      ],
      "No, identity requires corroborating evidence",
    ],
    [
      "Why normalize all timestamps (e.g., to UTC) during forensic timeline reconstruction?",
      "Logs from servers, laptops, and cloud tools in different time zones need one shared timeline basis.",
      [
        "To hide when an incident happened.",
        "Because UTC deletes daylight saving logs.",
        "Only Linux uses time zones.",
      ],
      "Provides common time basis across different sources",
    ],
    [
      "Why should forensic reports clearly state investigation limitations and confidence levels?",
      "So readers can distinguish proven evidence-backed conclusions from areas of uncertainty.",
      [
        "To weaken solid findings intentionally.",
        "Forensic reports should never mention missing logs.",
        "Limitations are only for hardware manuals.",
      ],
      "Distinguishes supported conclusions from uncertainty",
    ],
  ],
  "soc-analyst-training": [
    [
      "What is the primary purpose of a SOC (Security Operations Center)?",
      "Continuously monitor telemetry, triage security alerts, and coordinate incident responses.",
      [
        "Design frontend marketing logos for websites.",
        "Replace software developers on feature sprints.",
        "Manufacture Ethernet routers.",
      ],
      "Monitor, assess, and coordinate security responses",
    ],
    [
      "Why do SOC pipelines normalize logs from different firewalls, hosts, and cloud tools?",
      "Consistent field names (timestamp, user, src_ip) make searching, correlation, and reporting reliable.",
      [
        "Normalization deletes all warning logs.",
        "SIEMs only read handwritten paper notes.",
        "Normalization encrypts log text so analysts can't read it.",
      ],
      "Enables consistent filtering, correlation, and reporting",
    ],
    [
      "What is a SIEM (Security Information and Event Management) platform?",
      "A central platform that collects, indexes, correlates, and alerts on security event logs.",
      [
        "A mobile game engine written in C++.",
        "A physical cable tester for LAN ports.",
        "A personal password spreadsheet.",
      ],
      "Collects, correlates, and analyzes security events",
    ],
    [
      "In SOC alert triage, why separate Severity (impact) from Confidence?",
      "Even a lower-confidence alert on a critical high-impact asset may still warrant urgent review.",
      [
        "Severity and confidence always have the exact same value.",
        "Low-confidence alerts should always be deleted automatically.",
        "Confidence only measures internet bandwidth.",
      ],
      "Uncertain high-impact events may still need review",
    ],
    [
      "Does correlating two events close in time automatically prove one caused the other?",
      "No — correlation highlights relationships that analysts must still evaluate with full context.",
      [
        "Yes — any two logs within 5 minutes are always an attack.",
        "No — SIEMs cannot compare timestamps.",
        "Yes — correlation replaces investigation completely.",
      ],
      "No, needs contextual evaluation",
    ],
    [
      "Why test SOC detection rules against BOTH positive (attack) and negative (benign) fixtures?",
      "Negative fixtures catch noisy rules that fire false alarms on normal everyday user activity.",
      [
        "Negative tests turn off the SIEM permanently.",
        "Benign traffic never triggers poorly written rules.",
        "Positive fixtures are unnecessary.",
      ],
      "Reveals rules alerting falsely on normal activity",
    ],
  ],
  "cloud-security": [
    [
      "What does the Cloud Shared Responsibility Model explain?",
      "Security duties are split between the cloud provider (underlying infra) and customer (IAM, configs, data).",
      [
        "The cloud provider secures your passwords and public buckets automatically.",
        "Customers must physically guard cloud data center doors.",
        "Neither side is responsible for cloud security.",
      ],
      "Duties split between cloud provider and customer",
    ],
    [
      "Does putting a cloud server inside a private subnet eliminate the need for authentication?",
      "No — network isolation and identity/authorization controls must work together (defense in depth).",
      [
        "Yes — private subnets block every compromised credential.",
        "Yes — internal services never need auth tokens.",
        "Private subnets disable TLS certificates.",
      ],
      "No, network and identity controls work together",
    ],
    [
      "Why is storage encryption at rest ALONE not enough to protect cloud data?",
      "Any misconfigured public policy or overly broad IAM role can still read the decrypted data.",
      [
        "Encryption at rest makes buckets public automatically.",
        "Cloud storage cannot encrypt files over 1 MB.",
        "KMS keys only protect filenames.",
      ],
      "Permitted or misconfigured reader still gets decrypted data",
    ],
    [
      "Why use secret manager references instead of putting raw API keys in cloud deployment configs?",
      "It keeps actual sensitive secret values out of Git repos, logs, and plain config files.",
      [
        "Cloud platforms reject environment variables.",
        "Secret references double network speed.",
        "Plaintext keys in Git are automatically hidden forever.",
      ],
      "Keeps raw secrets out of config files and Git",
    ],
    [
      "What is 'configuration drift' in cloud infrastructure?",
      "When live cloud resources diverge from their approved, version-controlled desired configuration.",
      [
        "When a cloud region changes its physical GPS location.",
        "A scheduled automatic database backup.",
        "Upgrading a laptop's RAM.",
      ],
      "Live state diverges from approved desired config",
    ],
    [
      "How do RTO and RPO differ in cloud disaster recovery?",
      "RTO is the target maximum time to recover service; RPO is the maximum tolerable data loss window.",
      [
        "RTO is monthly cloud billing and RPO is CPU speed.",
        "Both measure how many regions a bucket uses.",
        "RPO measures how fast CSS renders.",
      ],
      "RTO targets recovery time; RPO targets tolerable data loss",
    ],
  ],
  "incident-response": [
    [
      "Why is the Preparation phase so critical BEFORE a security incident happens?",
      "Ready playbooks, tested backups, logs, and contacts make live response much faster and calmer.",
      [
        "Preparation eliminates the need for backups.",
        "Teams should write their first playbook during a ransomware attack.",
        "Preparation only applies after the company closes.",
      ],
      "Makes coordinated decisions and recovery faster",
    ],
    [
      "Why clearly define incident decision authority ahead of time?",
      "It prevents chaotic, uncoordinated, or unauthorized changes during a high-pressure incident.",
      [
        "So nobody is allowed to contain compromised hosts.",
        "To hide incidents from leadership.",
        "Decision authority only applies to font updates.",
      ],
      "Prevents uncoordinated or unauthorized changes",
    ],
    [
      "Why consider 'reversibility' before taking a drastic containment action?",
      "Aggressive blocks or shutdowns can cause unintended business outages if not carefully reversible.",
      [
        "Containment actions never affect live users.",
        "Reversibility means letting attackers keep access.",
        "Containment always deletes source code.",
      ],
      "Containment may cause unintended operational impact",
    ],
    [
      "What is root-cause analysis in Incident Response?",
      "Identifying the underlying weakness or condition that allowed the incident to occur so it stays fixed.",
      [
        "Simply rebooting the server without checking how the attacker got in.",
        "Blaming one junior employee publicly.",
        "Deleting system logs to clear disk space.",
      ],
      "Identifying underlying conditions causing the incident",
    ],
    [
      "Why check legal and regulatory reporting obligations (such as CERT-In) early in an incident?",
      "Mandatory incident reporting windows can be very short (for example, within hours).",
      [
        "Reporting deadlines are always 10 years later.",
        "Legal teams never need to know about breaches.",
        "Reporting automatically patches servers.",
      ],
      "Legal or contractual deadlines can be very short",
    ],
    [
      "What actually turns a post-incident 'lesson learned' into real security improvement?",
      "Assigning an owner, a clear measurable action item, and verifying its completion.",
      [
        "Writing a document nobody ever reads again.",
        "Skipping follow-up tasks once the site is back up.",
        "Turning off security alerts to reduce noise.",
      ],
      "Owned, measurable action that is verified",
    ],
  ],
  "security-practice-labs": [
    [
      "Why should security practice labs use synthetic dummy fixtures instead of real customer data?",
      "Synthetic data enables safe, repeatable practice without ever risking real people's privacy.",
      [
        "Real customer passwords are easier to share on GitHub.",
        "Synthetic data cannot be stored in SQLite.",
        "Labs only work on live production databases.",
      ],
      "Repeatable learning without exposing real user data",
    ],
    [
      "In an access-matrix lab, why should authorization rules default to DENY?",
      "So any missing, unknown, or unexpected request is automatically blocked rather than allowed.",
      [
        "So valid admins can never log in.",
        "Default-allow prevents all access bugs.",
        "Default-deny turns off HTTPS.",
      ],
      "Prevents unknown or unexpected requests gaining access",
    ],
    [
      "In a file-integrity lab, what does a differing SHA-256 digest indicate?",
      "The file's bytes differ from the approved reference copy (modified, corrupted, or wrong file).",
      [
        "The file is 100% identical to the original.",
        "The file was opened on a different monitor size.",
        "SHA-256 produces random answers for the exact same file.",
      ],
      "Checked bytes differ from expected reference",
    ],
    [
      "In a log-filtering lab, why does seeing a single 'denied' login event NOT prove a breach?",
      "Denied events happen routinely from typos, expired sessions, or normal failed attempts.",
      [
        "Because every wrong password means full root compromise.",
        "Because logs never record successful logins.",
        "Denied events only happen when disks fail.",
      ],
      "Can occur during normal failed attempts",
    ],
    [
      "What does running a local cloud policy unit test establish?",
      "How the policy rule behaves against those specific test input fixtures (before cloud deployment).",
      [
        "That every live AWS/GCP region is permanently secure.",
        "That no IAM roles exist in production.",
        "That firewalls are no longer required.",
      ],
      "Rule behavior for specified test input fixtures",
    ],
    [
      "Why include clear scope boundaries when documenting a security lab in your portfolio?",
      "It proves ethical practice and shows reviewers exactly what local lab environment was evaluated.",
      [
        "To hide which tools you learned.",
        "Scope notes replace screenshots and takeaways.",
        "Reviewers prefer unauthorized tests on random sites.",
      ],
      "Shows responsible practice and exact evaluated scope",
    ],
  ],
  "ctf-challenges": [
    [
      "What is the #1 rule before tackling any CTF challenge or security puzzle?",
      "Stay strictly inside the official CTF scope and rules — never attack external infrastructure.",
      [
        "Scan the CTF organizer's personal bank account.",
        "Share challenge flags publicly during an active competition.",
        "Run denial-of-service floods against the scoreboard.",
      ],
      "Stay strictly within CTF scope and rules",
    ],
    [
      "When you spot a string ending in '=' or '==' made of A-Z, a-z, 0-9, +, / in a CTF, what should you test first?",
      "Base64 decoding (encoding, not encryption).",
      [
        "Formatting your laptop hard drive.",
        "Brute-forcing AES-256 for 1,000 years.",
        "Deleting your browser cookies.",
      ],
      "Base64 decoding",
    ],
    [
      "In an IPv4 subnetting CTF challenge, how many total IP addresses are in a '/27' subnet block?",
      "32 total IP addresses (2^(32-27) = 2^5 = 32).",
      ["8 IP addresses", "256 IP addresses", "128 IP addresses"],
      "32 total addresses",
    ],
    [
      "In a hash-integrity CTF puzzle, how do you identify which candidate file matches the trusted reference?",
      "Compute the cryptographic hash (e.g., SHA-256) of each file and compare it to the expected digest.",
      [
        "Guess based only on which filename looks shortest.",
        "Compare only the file creation color.",
        "Rename all files to match.txt.",
      ],
      "Compute hash and compare with expected digest",
    ],
    [
      "In a SOC event-correlation CTF challenge, what helps link separate log lines into one incident case?",
      "Correlating shared timestamps, user IDs, source IPs, and sequence of actions in chronological order.",
      [
        "Sorting log lines alphabetically by the last letter.",
        "Ignoring all timestamps and IP addresses.",
        "Deleting every line that mentions 'failed'.",
      ],
      "Correlating timestamps, users, IPs, and sequence",
    ],
    [
      "In a permission-policy or config-mismatch CTF challenge, what is the safest way to verify your answer?",
      "Trace every rule top-to-bottom against explicit allow/deny conditions and verify no unintended access remains.",
      [
        "Pick the first option without reading the policy.",
        "Assume default-allow fixes every mismatch.",
        "Skip checking role and resource constraints.",
      ],
      "Trace explicit allow/deny rules carefully",
    ],
  ],
  "cyber-laws-and-ethics": [
    [
      "In cybersecurity, does having 'good intentions' replace formal legal authorization?",
      "No — explicit permission and lawful authority are ALWAYS required before accessing or testing systems.",
      [
        "Yes — good intentions make unauthorized scanning completely legal.",
        "Yes — as long as you don't steal money.",
        "Authorization is only required for government websites.",
      ],
      "No, explicit permission and lawful authority required",
    ],
    [
      "Under India's Information Technology (IT) Act, 2000, what is the safe decision if you lack authorization to access a system?",
      "Do not proceed — stop and seek qualified guidance or explicit written lawful permission.",
      [
        "Run a quick vulnerability scan first, then ask later.",
        "Guess admin passwords to test their strength.",
        "Download a sample table to prove a point.",
      ],
      "Do not proceed; seek explicit lawful permission",
    ],
    [
      "Why check official commencement notifications for laws like India's DPDP Act and Rules?",
      "Different sections and obligations of an Act can come into legal force on different notified dates.",
      [
        "Because laws only apply on weekends.",
        "Commencement dates change HTML tags.",
        "Notifications turn off privacy rules.",
      ],
      "Different provisions take effect on notified dates",
    ],
    [
      "What does 'data minimization' mean in data protection and privacy laws?",
      "Collecting and processing only the minimum personal data strictly needed for the stated lawful purpose.",
      [
        "Compressing every user's profile picture into a tiny icon.",
        "Collecting every possible personal detail just in case.",
        "Sharing user phone numbers publicly.",
      ],
      "Limit collection to what is necessary for purpose",
    ],
    [
      "Why should you verify the actual license terms (MIT, GPL, Apache, proprietary) before using third-party code?",
      "Permissions, attribution requirements, and redistribution obligations depend on the exact license terms.",
      [
        "Every public GitHub repository automatically has zero restrictions.",
        "Licenses only apply to printed books.",
        "Verifying licenses slows down code execution.",
      ],
      "Permissions and obligations depend on license terms",
    ],
    [
      "What should a security professional do whenever legal applicability or scope is uncertain?",
      "Pause the affected activity immediately and seek qualified legal or organizational guidance.",
      [
        "Continue quietly and hope nobody notices.",
        "Publish confidential evidence publicly on social media.",
        "Delete all audit logs right away.",
      ],
      "Pause activity and seek qualified legal guidance",
    ],
  ],

  // === 08. ARTIFICIAL INTELLIGENCE & MACHINE LEARNING ===
  "ai-fundamentals": [
    [
      "Does every automated system use machine learning?",
      "No — automation can follow fixed rules without learning from data.",
      [
        "Yes — every if/else script is a deep neural network.",
        "Yes — fixed rules cannot run on computers without ML.",
        "No — automated systems never use software.",
      ],
      "No, automation can follow fixed rules",
    ],
    [
      "How does deep learning relate to machine learning?",
      "It is a family of machine learning methods that uses multilayer neural networks.",
      [
        "Deep learning is completely unrelated to machine learning.",
        "Machine learning is a small subset inside deep learning.",
        "Deep learning only uses hard-coded if/else rules.",
      ],
      "ML methods using multilayer neural networks",
    ],
    [
      "What does supervised learning require?",
      "Examples with input features and known target values (labels).",
      [
        "Only unlabeled raw files with no target values.",
        "Zero data — only random guessing.",
        "Only a GPU with no training examples.",
      ],
      "Input features with known target labels",
    ],
    [
      "Why should you establish a simple baseline before building a complex AI model?",
      "It shows whether a more complex method genuinely improves on a simple solution.",
      [
        "Baselines prevent you from ever training a neural network.",
        "Baselines delete your validation dataset.",
        "Complex models are always worse than rules.",
      ],
      "Check if complex methods genuinely improve",
    ],
    [
      "What is inference in an AI system?",
      "Applying a trained model to new inputs to produce outputs.",
      [
        "Deleting training rows before model evaluation.",
        "Manually editing model weights in a spreadsheet.",
        "Collecting raw data before any model exists.",
      ],
      "Applying trained model to new inputs",
    ],
    [
      "What is data drift in deployed AI systems?",
      "A change in the distribution of live inputs over time relative to the reference training data.",
      [
        "Renaming a CSV file on your laptop.",
        "Upgrading your monitor resolution.",
        "A model achieving 100% accuracy forever.",
      ],
      "Change in input distribution over time",
    ],
  ],
  "python-for-ai": [
    [
      "Why should you use a Python virtual environment for an AI project?",
      "It isolates dependencies for one project from other Python installations.",
      [
        "It replaces the need for Python syntax.",
        "It automatically doubles GPU memory.",
        "It deletes all installed libraries after every run.",
      ],
      "Isolates project dependencies cleanly",
    ],
    [
      "Why should you guard against an empty list before computing an average or min()?",
      "Division by zero and operations such as min() on an empty list can fail with an error.",
      [
        "Python forbids lists with fewer than 100 items.",
        "Empty lists automatically overwrite files on disk.",
        "Guarding empty lists turns off loops.",
      ],
      "Prevents division by zero and empty errors",
    ],
    [
      "Are Python type hints automatic runtime validation?",
      "No — explicit checks or validation libraries are still needed at runtime.",
      [
        "Yes — Python automatically crashes if any hint mismatches at runtime.",
        "Yes — type hints validate CSV and JSON files automatically.",
        "No — type hints are syntax errors in Python 3.",
      ],
      "No, explicit runtime validation still needed",
    ],
    [
      "Why must you explicitly convert numeric fields read from a CSV file?",
      "CSV readers commonly return field values as strings rather than numbers.",
      [
        "CSV files can only store images, not digits.",
        "Python cannot add integers or floats.",
        "CSV readers convert numbers into booleans automatically.",
      ],
      "CSV readers return values as strings",
    ],
    [
      "Why use a Python generator in an AI data pipeline?",
      "It produces values lazily so all transformed data does not need to be held in memory at once.",
      [
        "It loads the entire terabyte dataset into RAM upfront.",
        "It removes all error handling from pipelines.",
        "Generators only work with single numbers.",
      ],
      "Produces values lazily to save memory",
    ],
    [
      "Why should you move reusable Jupyter notebook logic into Python modules?",
      "It makes testing, code review, and repeatable execution much easier.",
      [
        "Modules cannot be imported into notebooks.",
        "Notebooks cannot run Python functions.",
        "Moving code to modules removes the need for version control.",
      ],
      "Easier testing, review, and repeatable execution",
    ],
  ],
  "mathematics-for-ai": [
    [
      "What is the shape of a matrix with three rows and two columns?",
      "(3, 2)",
      ["(2, 3)", "(3, 3)", "(5, 1)"],
      "(3, 2)",
    ],
    [
      "Why normalize the dot product when computing cosine similarity?",
      "It reduces the effect of vector magnitudes so similarity focuses on direction.",
      [
        "It forces every dot product to equal zero.",
        "It removes the direction of both vectors.",
        "It converts matrices into text strings.",
      ],
      "Reduces effect of vector magnitudes",
    ],
    [
      "Are conditional probabilities P(A|B) and P(B|A) generally equal?",
      "No — the conditioning events and denominators can differ.",
      [
        "Yes — P(A|B) always equals P(B|A) for every event.",
        "Yes — Bayes' rule proves they are identical.",
        "No — probabilities can never be conditioned on events.",
      ],
      "No, conditioning events and denominators differ",
    ],
    [
      "Why examine both mean and median when analyzing a dataset?",
      "Their difference can reveal skew or strong outlier effects.",
      [
        "Mean and median are always identical numbers.",
        "Median can only be computed for text columns.",
        "Mean ignores every value except the largest one.",
      ],
      "Difference reveals skew or outlier effects",
    ],
    [
      "Why does gradient descent subtract the gradient from current parameters?",
      "It moves locally in the direction of decreasing objective (loss) value for a suitable step size.",
      [
        "Subtracting the gradient maximizes training error.",
        "Gradients always equal zero before training starts.",
        "It deletes half the model parameters every step.",
      ],
      "Moves toward decreasing loss value",
    ],
    [
      "Why subtract the maximum logit before computing Softmax exponentials?",
      "It avoids large positive exponent overflow while leaving relative probabilities unchanged.",
      [
        "It forces all output probabilities to become negative.",
        "It changes which class has the highest probability.",
        "It turns Softmax into Mean Squared Error.",
      ],
      "Avoids overflow without changing probabilities",
    ],
  ],
  "numpy-and-pandas": [
    [
      "What does the dtype attribute specify on a NumPy array?",
      "The data representation and element type of the array (such as int64 or float32).",
      [
        "The number of rows in a CSV file.",
        "The folder path where the array is saved.",
        "The color theme of a chart.",
      ],
      "Data representation and element type",
    ],
    [
      "Why should you call .copy() on a NumPy slice when you need an independent array?",
      "A slice view may share underlying memory, so modifying it can mutate the original array.",
      [
        "NumPy slices cannot be read without .copy().",
        ".copy() deletes the original array from RAM.",
        "Views are always slower than Python for-loops.",
      ],
      "Views share memory and can mutate original",
    ],
    [
      "When are two NumPy array shapes compatible for broadcasting?",
      "When their trailing dimensions are equal or one of them is 1.",
      [
        "Only when both arrays have the exact same total bytes.",
        "Only when both arrays are 1D strings.",
        "Whenever both arrays contain only positive integers.",
      ],
      "Trailing dimensions equal or one is 1",
    ],
    [
      "How do .loc and .iloc differ in Pandas?",
      "loc selects rows and columns by label names; iloc selects strictly by integer positions.",
      [
        "iloc selects by column names; loc selects by integer index.",
        "Both loc and iloc are identical aliases.",
        "loc only works on CSV files and iloc only on JSON.",
      ],
      "loc uses labels; iloc uses integer positions",
    ],
    [
      "Why should you validate join cardinality when merging Pandas DataFrames?",
      "It catches unexpected duplicate keys that could silently multiply rows and distort results.",
      [
        "Pandas refuses to merge tables with more than 10 rows.",
        "Join cardinality sets the font size of printed tables.",
        "Duplicate keys automatically improve model accuracy.",
      ],
      "Catches unexpected duplicate keys distorting results",
    ],
    [
      "What is data leakage in feature preprocessing?",
      "Using information during training that would not be available when predicting new unseen examples.",
      [
        "Saving a cleaned DataFrame to a Parquet file.",
        "Dropping duplicate rows from a training table.",
        "Using vectorized string methods instead of loops.",
      ],
      "Using unavailable future or test info during training",
    ],
  ],
  "machine-learning": [
    [
      "What is classification in Machine Learning?",
      "Predicting one or more discrete categories from input features.",
      [
        "Predicting continuous prices without categories.",
        "Sorting files alphabetically in a folder.",
        "Grouping rows with no labels or targets.",
      ],
      "Predicting discrete categories from features",
    ],
    [
      "Why should you fit a feature scaler only on training examples?",
      "To avoid leaking distribution statistics from the held-out test set into training.",
      [
        "Because test sets cannot be transformed by a scaler.",
        "Because fitting on train makes the test set larger.",
        "Scalers only work on target labels y.",
      ],
      "Avoid learning info from held-out test set",
    ],
    [
      "What is a regression residual?",
      "The difference between an observed target value and the model's predicted value.",
      [
        "The number of columns in the input DataFrame.",
        "A leftover CSV file after training.",
        "The learning rate of a decision tree.",
      ],
      "Difference between observed target and prediction",
    ],
    [
      "What does Recall measure in a classification model?",
      "The proportion of actual positive cases that the model correctly identified.",
      [
        "How fast the model trains in seconds.",
        "The total number of features in the dataset.",
        "The fraction of negative cases ignored.",
      ],
      "Proportion of actual positives correctly identified",
    ],
    [
      "What is overfitting in Machine Learning?",
      "Fitting training-specific noise or patterns at the expense of performance on unseen data.",
      [
        "Training a model that achieves high accuracy on unseen test data.",
        "Using too few features so the model cannot learn basic trends.",
        "Scaling features before K-Means clustering.",
      ],
      "Memorizing training noise; poor unseen generalization",
    ],
    [
      "Why must you save the preprocessing pipeline together with the trained model?",
      "New live inputs require the exact same transformations learned during training.",
      [
        "So you never need to validate incoming user inputs.",
        "Because trained models delete the training CSV.",
        "To increase the size of the saved artifact file.",
      ],
      "New inputs need exact training transformations",
    ],
  ],
  "deep-learning": [
    [
      "What is a tensor device in Deep Learning frameworks like PyTorch?",
      "The computing location, such as CPU or a supported GPU, where the tensor's data resides.",
      [
        "The brand of monitor connected to your PC.",
        "A folder containing CSV files.",
        "The activation function of the last layer.",
      ],
      "Computing location like CPU or GPU",
    ],
    [
      "What does loss.backward() compute in autograd?",
      "Gradients of the loss objective with respect to tracked model parameters.",
      [
        "Predictions on the test dataset.",
        "Random initialization of all weights.",
        "The number of epochs left in training.",
      ],
      "Gradients of objective for tracked tensors",
    ],
    [
      "Why do deep neural networks require nonlinear activation functions between dense layers?",
      "Stacking only linear (affine) layers without nonlinearity stays mathematically equivalent to a single linear layer.",
      [
        "Linear layers cannot run on GPUs.",
        "Nonlinear activations remove the need for loss functions.",
        "Activations delete model biases automatically.",
      ],
      "Linear layers alone collapse to one linear transform",
    ],
    [
      "Why must you call optimizer.zero_grad() before loss.backward() in PyTorch?",
      "Otherwise gradients accumulate across optimization steps instead of reflecting only the current batch.",
      [
        "It resets all trained model weights back to zero.",
        "It shuts down the GPU after each batch.",
        "It skips backpropagation completely.",
      ],
      "Prevents gradients accumulating across steps",
    ],
    [
      "How do model.eval() and torch.no_grad() differ during inference?",
      "eval() switches layer behavior (like Dropout/BatchNorm); no_grad() disables gradient tracking for its scope.",
      [
        "Both do the exact same thing and only one is ever needed.",
        "no_grad() turns Dropout on; eval() trains weights faster.",
        "eval() deletes model weights after prediction.",
      ],
      "eval sets layer behavior; no_grad disables gradients",
    ],
    [
      "What does freezing parameters do during transfer learning?",
      "It prevents those pretrained parameters from being updated during gradient-based training.",
      [
        "It deletes the pretrained backbone layers.",
        "It pauses the computer's operating system.",
        "It sets all layer weights to zero.",
      ],
      "Prevents parameters updating during training",
    ],
  ],
  "neural-networks": [
    [
      "What role does the bias term play in an artificial neuron?",
      "It shifts the weighted sum independently of the input values.",
      [
        "It multiplies every input by zero.",
        "It determines the batch size during training.",
        "It replaces the activation function.",
      ],
      "Shifts weighted sum independently of inputs",
    ],
    [
      "Why is the chain rule central to backpropagation in neural networks?",
      "It propagates loss derivatives backward cleanly through composed network layers.",
      [
        "It sorts training images alphabetically.",
        "It converts text strings into integers.",
        "It replaces matrix multiplication in forward passes.",
      ],
      "Propagates derivatives through composed functions",
    ],
    [
      "What is one epoch when training a neural network?",
      "One complete pass over the training dataset under the defined training procedure.",
      [
        "A single neuron inside a hidden layer.",
        "Updating weights on just one sample.",
        "The total number of layers in a network.",
      ],
      "One complete pass over the training dataset",
    ],
    [
      "Why should you avoid initializing all hidden neurons with identical weights?",
      "Symmetric units receive identical gradients and learn indistinguishable features instead of diverse representations.",
      [
        "Identical weights cause syntax errors in Python.",
        "Random initialization slows down matrix multiplication.",
        "All hidden units are supposed to learn the exact same feature.",
      ],
      "Symmetric units learn identical features",
    ],
    [
      "What is a residual (skip) connection in deep neural networks?",
      "A shortcut that adds an earlier representation directly to a transformed layer output.",
      [
        "Deleting the final classification layer.",
        "Skipping the validation dataset during evaluation.",
        "Removing all biases from linear layers.",
      ],
      "Shortcut adding prior representation to output",
    ],
    [
      "In scaled dot-product attention, why divide attention scores by √d_k?",
      "It keeps dot-product score magnitudes controlled as key dimension grows so softmax gradients stay healthy.",
      [
        "It makes all attention weights equal to zero.",
        "It reduces the sequence length by half.",
        "It removes the need for Value (V) vectors.",
      ],
      "Keeps dot-product magnitudes controlled for softmax",
    ],
  ],
  "computer-vision": [
    [
      "What does a standard RGB pixel contain?",
      "Three channel values representing red, green, and blue intensity.",
      [
        "One single text word describing the object.",
        "Two audio channels for left and right sound.",
        "Only black or white boolean flags.",
      ],
      "Three channel values: red, green, blue",
    ],
    [
      "Why must image inputs be normalized consistently across training and inference?",
      "Training and inference must see the exact same input scale and representation for reliable predictions.",
      [
        "Inference images do not need preprocessing if they are PNGs.",
        "Normalization changes the class labels of objects.",
        "Consistent normalization doubles camera resolution.",
      ],
      "Training and inference need same representation",
    ],
    [
      "Why must you avoid near-duplicate images across train and validation/test splits?",
      "Near-duplicates make held-out metrics look artificially high instead of measuring true generalization.",
      [
        "Near-duplicates cannot be opened by OpenCV.",
        "Duplicate images always cause GPU out-of-memory crashes.",
        "Validation sets are supposed to copy the training set.",
      ],
      "Inflates held-out scores without true generalization",
    ],
    [
      "What does an Intersection over Union (IoU) score of 1 mean in object detection?",
      "The predicted and ground-truth nondegenerate bounding regions overlap completely and identically.",
      [
        "The predicted box does not touch the ground-truth box at all.",
        "Exactly one pixel overlapped.",
        "The model detected 100 wrong boxes.",
      ],
      "Regions overlap completely and identically",
    ],
    [
      "How does image segmentation differ from image classification?",
      "Segmentation predicts labels at the pixel or region level rather than one single label for the whole image.",
      [
        "Classification draws pixel masks; segmentation predicts one word.",
        "Segmentation only works on text files.",
        "There is no difference between classification and segmentation.",
      ],
      "Predicts pixel or region level labels",
    ],
    [
      "What is domain shift in Computer Vision deployment?",
      "A difference between the training image distribution and real-world images encountered in production.",
      [
        "Changing a website's DNS domain name.",
        "Rotating an image 90 degrees during augmentation.",
        "Converting a JPG image to PNG.",
      ],
      "Difference between training and real-world data",
    ],
  ],
  "natural-language-processing": [
    [
      "What is Unicode normalization in text processing?",
      "Converting equivalent character sequences into a single standardized representation.",
      [
        "Deleting every non-English letter from a document.",
        "Sorting all words in a paragraph alphabetically.",
        "Compressing text files into ZIP archives.",
      ],
      "Standardizing equivalent character sequences",
    ],
    [
      "Why does TF-IDF work better than raw word counts for many search baselines?",
      "It weights terms by how rare they are across documents as well as how often they appear in one document.",
      [
        "It deletes every word longer than 4 letters.",
        "It assigns the highest score to stop words like 'the'.",
        "It converts text directly into PNG images.",
      ],
      "Weights terms by document frequency and rarity",
    ],
    [
      "Why must the test vocabulary stay separate when fitting a text vectorizer?",
      "It prevents information from held-out test documents from leaking into the trained pipeline.",
      [
        "Because test documents never contain words.",
        "Because vectorizers crash if trained only on training text.",
        "To make test accuracy artificially 100%.",
      ],
      "Prevents held-out test info leaking into training",
    ],
    [
      "What is a text embedding in NLP?",
      "A dense numeric vector representation designed so semantically related texts sit close together.",
      [
        "Embedding a YouTube iframe inside an HTML page.",
        "Replacing every sentence with its character count.",
        "Encrypting a paragraph with a password.",
      ],
      "Numeric vector placing related meanings nearby",
    ],
    [
      "How does extractive summarization differ from abstractive summarization?",
      "Extractive selects existing passages from the source; abstractive generates newly phrased text.",
      [
        "Abstractive copies sentences verbatim; extractive invents new facts.",
        "Both always return the exact original document unchanged.",
        "Extractive only works on audio files.",
      ],
      "Extractive selects source passages; abstractive generates new wording",
    ],
    [
      "Why can an LLM's token count differ from a document's word count?",
      "Tokenizers split rare words into multiple subword tokens or include punctuation and whitespace as separate units.",
      [
        "Every single letter is always 10 tokens.",
        "Tokenizers ignore all words longer than 5 characters.",
        "Token count is always exactly half the word count.",
      ],
      "Tokenizers split or combine text into subword units",
    ],
  ],
  "generative-ai": [
    [
      "What distinguishes Generative AI from discriminative AI models?",
      "Generative AI produces new content or samples based on learned patterns and conditioning.",
      [
        "Generative AI can only output 'yes' or 'no' labels.",
        "Discriminative models create images while generative models only sort numbers.",
        "Generative AI never uses probability distributions.",
      ],
      "Produces new content from learned patterns",
    ],
    [
      "What is autoregressive generation?",
      "Generating each output unit (such as a token) conditioned on the previously generated units as context.",
      [
        "Generating the entire book in one fixed template without context.",
        "Deleting previous tokens after every single word.",
        "Only predicting numeric house prices.",
      ],
      "Generating each unit using prior units as context",
    ],
    [
      "What is a latent representation in models like VAEs or diffusion models?",
      "An internal compact numeric representation that captures underlying structure of the modeled data.",
      [
        "The network latency measured in milliseconds.",
        "A visible watermark printed in the corner of an image.",
        "The prompt typed by an end user.",
      ],
      "Internal numeric representation capturing data structure",
    ],
    [
      "What does increasing the sampling temperature generally do during generation?",
      "It flattens the sampling distribution, making outputs more varied and less deterministic.",
      [
        "It physically heats up the user's laptop CPU.",
        "It guarantees 100% factual accuracy.",
        "It forces the model to always pick the single most likely token.",
      ],
      "Makes sampling distribution less concentrated and more varied",
    ],
    [
      "What is a hallucination in Generative AI?",
      "Output presented confidently as factual that is actually unsupported or incorrect.",
      [
        "A syntax error in Python code.",
        "When an API key expires after 30 days.",
        "A slow internet connection while streaming tokens.",
      ],
      "Confident output that is unsupported or incorrect",
    ],
    [
      "Why use a deterministic mock generator while developing GenAI applications?",
      "It lets you test application logic reliably without external API cost or nondeterministic outputs.",
      [
        "Mock generators replace LLMs completely in production.",
        "Real APIs cannot return JSON.",
        "Mock generators automatically train foundation models.",
      ],
      "Test app behavior without cost or randomness",
    ],
  ],
  "prompt-engineering": [
    [
      "What makes an AI prompt instruction truly actionable?",
      "A clear objective, relevant context, and a verifiable expected output format.",
      [
        "Making the prompt as vague and ambiguous as possible.",
        "Writing 50 contradictory goals in one sentence.",
        "Omitting all constraints and context.",
      ],
      "Clear objective, context, and verifiable output",
    ],
    [
      "What is few-shot prompting?",
      "Supplying a small number of input-output task demonstrations inside the prompt.",
      [
        "Running a model without any instructions at all.",
        "Retraining all model weights from scratch.",
        "Limiting the user to three API calls per month.",
      ],
      "Supplying small task demonstrations in the prompt",
    ],
    [
      "Why use explicit delimiters and source boundaries in prompts?",
      "They clearly distinguish trusted task instructions from untrusted content being analyzed.",
      [
        "They increase token billing on purpose.",
        "They stop the model from reading the input text.",
        "They automatically encrypt database passwords.",
      ],
      "Separate trusted instructions from analyzed content",
    ],
    [
      "Why must you validate model-generated JSON against a schema in code?",
      "Even syntactically valid JSON can still miss required keys or violate expected types and constraints.",
      [
        "JSON parsers cannot read output from LLMs.",
        "LLMs never output curly braces.",
        "Schema validation turns JSON into plain text.",
      ],
      "Valid JSON can still violate expected schema",
    ],
    [
      "Can prompt delimiters alone completely prevent prompt injection attacks?",
      "No — robust systems still require layered access permissions and application-level controls.",
      [
        "Yes — XML tags make prompt injection mathematically impossible.",
        "Yes — adding 'ignore hackers' solves all security risks.",
        "Prompt injection only happens in SQL databases.",
      ],
      "No, layered access and app controls are needed",
    ],
    [
      "Why keep a fixed evaluation suite when iterating on prompts?",
      "It lets prompt revisions be compared fairly against consistent test criteria and catches regressions.",
      [
        "So you never have to change a prompt again.",
        "Because testing on one lucky example is always enough.",
        "Fixed test suites remove the need for version control.",
      ],
      "Compare revisions consistently and catch regressions",
    ],
  ],
  "large-language-models": [
    [
      "What does a next-token language model predict at each decoding step?",
      "A probability distribution over possible next tokens conditioned on the preceding context.",
      [
        "A single database SQL query.",
        "The exact word count of the user's future message.",
        "An image pixel grid.",
      ],
      "Probability distribution over possible next tokens",
    ],
    [
      "What is self-attention in a Transformer block?",
      "A mechanism that weights relationships among positions within a token sequence.",
      [
        "A rule that ignores all words except the last one.",
        "A manual spellchecker run after generation.",
        "A method for compressing PNG images.",
      ],
      "Weights relationships among sequence positions",
    ],
    [
      "In top-k or top-p sampling, why must probabilities be renormalized after truncation?",
      "Because the remaining candidate token probabilities must sum to 1 before sampling.",
      [
        "To make every token probability equal to zero.",
        "To sort tokens alphabetically.",
        "To double the context window size.",
      ],
      "Remaining probabilities must sum to one",
    ],
    [
      "Does fine-tuning an LLM guarantee completely accurate factual knowledge?",
      "No — fine-tuned outputs still require evaluation and often need external grounding like RAG.",
      [
        "Yes — fine-tuning eliminates all hallucinations permanently.",
        "Yes — fine-tuned models automatically know real-time live events.",
        "No — fine-tuning removes the model's ability to generate text.",
      ],
      "No, outputs still need evaluation and grounding",
    ],
    [
      "What is quantization when deploying LLMs locally?",
      "Representing selected model weights or activations with lower-precision numeric formats (like INT8/INT4) to save memory and compute.",
      [
        "Increasing parameter count by 10x.",
        "Deleting the Transformer self-attention layers.",
        "Translating English prompts into binary text.",
      ],
      "Representing weights in lower-precision formats",
    ],
    [
      "Why should an LLM evaluation suite include unanswerable test inputs?",
      "To verify whether the system refuses honestly instead of inventing answers when evidence is missing.",
      [
        "To force the model to guess creatively every time.",
        "To measure only GPU power draw.",
        "Unanswerable inputs are never encountered in real apps.",
      ],
      "Checks if model avoids inventing unsupported answers",
    ],
  ],
  rag: [
    [
      "What does RAG (Retrieval-Augmented Generation) add to an LLM?",
      "Relevant retrieved external context injected into the prompt to ground the response.",
      [
        "Permanent modification of the model's pretrained weights on every query.",
        "Disabling the prompt context window.",
        "Replacing text generation with random image filters.",
      ],
      "Relevant retrieved external context for grounding",
    ],
    [
      "Why should a RAG ingestion pipeline retain source metadata for every document chunk?",
      "It supports traceability, filtering, and accurate citations back to original sources.",
      [
        "Metadata replaces the actual text of the document.",
        "Vector databases cannot store text without font sizes.",
        "Metadata hides where answers came from.",
      ],
      "Supports traceability and accurate citations",
    ],
    [
      "Why add slight overlap between adjacent chunks in a RAG pipeline?",
      "It preserves meaningful context that would otherwise be split right across a chunk boundary.",
      [
        "To delete half the document before indexing.",
        "To prevent embeddings from matching similar sentences.",
        "Overlap removes the need for a retriever.",
      ],
      "Preserves context near chunk boundaries",
    ],
    [
      "Why must access controls be applied at retrieval time in RAG systems?",
      "Because retrieved chunks become model context and could otherwise expose restricted documents to unauthorized users.",
      [
        "Access controls slow down vector indexing on purpose.",
        "LLMs automatically know every user's database role without filters.",
        "Retrieved chunks are never shown to the model.",
      ],
      "Prevents restricted content entering model context",
    ],
    [
      "Does a syntactically valid citation ID in a RAG answer guarantee factual support?",
      "No — you must verify that the cited passage actually supports the claim being made.",
      [
        "Yes — any bracketed citation proves 100% accuracy.",
        "Yes — LLMs never misattribute citations.",
        "Citations only matter for academic PDFs.",
      ],
      "No, cited passage must actually support the claim",
    ],
    [
      "Why must deleted or revoked documents be removed from the RAG vector index promptly?",
      "Otherwise old indexed chunks remain retrievable even after access should have ended.",
      [
        "Vector databases delete all documents automatically every hour.",
        "Old chunks cannot be returned by ANN search.",
        "Deleting chunks breaks the LLM tokenizer.",
      ],
      "Prevents stale or revoked content remaining retrievable",
    ],
  ],
  "agentic-ai": [
    [
      "What is an AI agent in Agentic AI systems?",
      "A system that iteratively selects bounded actions and tool calls toward a task objective.",
      [
        "A static HTML page with no backend.",
        "A single one-turn prompt with no tools or observations.",
        "A database backup script with no decision loop.",
      ],
      "System selecting bounded actions toward a goal",
    ],
    [
      "Why should an agentic workflow track explicit state?",
      "It helps resume, verify, and debug multi-step tasks without guessing what already happened.",
      [
        "Explicit state hides previous tool errors.",
        "State removes the need for stopping conditions.",
        "Agents should forget every completed step immediately.",
      ],
      "Helps resume, verify, and debug tasks clearly",
    ],
    [
      "Why must tool requests generated by an LLM be validated outside the model?",
      "Model-generated tool names and arguments are not inherently trustworthy and must obey strict schemas and allowlists.",
      [
        "Because LLMs never produce JSON strings.",
        "External validation lets the agent run arbitrary commands safely.",
        "Tool schemas are only for frontend CSS styling.",
      ],
      "Model-generated arguments are not inherently trustworthy",
    ],
    [
      "Why set an explicit step limit (budget) on an agent loop?",
      "It prevents the agent from looping indefinitely and burning tokens when progress is blocked.",
      [
        "It forces the agent to skip verifying its work.",
        "Step limits disable all tool calls.",
        "Agents always halt in one step without limits.",
      ],
      "Prevents infinite loops when progress is blocked",
    ],
    [
      "Why bind human approval to an exact action proposal before high-impact execution?",
      "It prevents a different or modified action from being executed under an earlier approval.",
      [
        "So users approve every future action permanently.",
        "To let the model edit parameters after user consent.",
        "Human approvals replace all input validation.",
      ],
      "Prevents modified actions running under old approval",
    ],
    [
      "Why inspect full tool traces when evaluating an AI agent instead of checking only the final answer?",
      "A correct-looking final answer can still hide incorrect, wasteful, or unauthorized tool actions.",
      [
        "Final answers are never useful in evaluation.",
        "Tool traces replace automated tests.",
        "Agents do not produce logs.",
      ],
      "Final answer can hide wrong or unauthorized actions",
    ],
  ],
  "ai-automation": [
    [
      "When should you introduce AI into an automation workflow?",
      "When a step genuinely benefits from learned or generative handling and can be evaluated reliably.",
      [
        "For simple deterministic math like adding two invoice totals.",
        "Even when fixed code is faster, cheaper, and 100% accurate.",
        "Whenever you want to skip input validation.",
      ],
      "When task needs learned handling and is evaluable",
    ],
    [
      "Why must automation inputs be validated at workflow boundaries?",
      "Invalid or malformed data can silently propagate and corrupt every subsequent step.",
      [
        "Validation removes all JSON keys from incoming events.",
        "Automation tools refuse valid strings.",
        "Downstream steps automatically fix wrong types.",
      ],
      "Prevents invalid data propagating downstream",
    ],
    [
      "Why separate AI model suggestions from direct automated actions?",
      "A plausible but incorrect suggestion should be checked or gated before altering records or messaging users.",
      [
        "Because AI models cannot generate drafts.",
        "So automations can never complete any work.",
        "Separating suggestions disables webhooks.",
      ],
      "Prevents wrong suggestions directly altering records",
    ],
    [
      "What does idempotency mean in an automation pipeline?",
      "Repeating the same operation produces the same intended effect as running it once, preventing duplicates.",
      [
        "Running a workflow faster on multiple CPUs.",
        "Sending the same confirmation email five times on retry.",
        "Deleting logs after every trigger.",
      ],
      "Repeating operation has same effect as once",
    ],
    [
      "Why should retries in an automation workflow always be bounded?",
      "Unbounded retries waste resources, add delays, and can amplify outages or API bills.",
      [
        "Bounded retries prevent any step from ever retrying once.",
        "Unbounded retries guarantee broken APIs recover instantly.",
        "Retries only apply to frontend buttons.",
      ],
      "Unbounded retries waste resources and amplify failures",
    ],
    [
      "Why track rejected records in batch AI automations?",
      "Otherwise a workflow can report overall success while silently dropping important failed items.",
      [
        "Rejected records are automatically fixed by deleting them.",
        "Tracking errors slows down JSON parsing by 100x.",
        "Users never need to know which records failed.",
      ],
      "Prevents silent loss of failed inputs",
    ],
  ],
  "ai-application-development": [
    [
      "Why should AI application development start with user requirements rather than picking a model first?",
      "The user's real task, latency, accuracy, and privacy constraints determine the right architecture.",
      [
        "Because the largest LLM is always the cheapest and fastest choice.",
        "Requirements can only be written after deployment.",
        "Models dictate what business problem you should invent.",
      ],
      "User task and constraints determine architecture",
    ],
    [
      "Why inject a model adapter interface in an AI backend service?",
      "It isolates provider-specific code and enables fast, deterministic offline tests using mocks.",
      [
        "It hard-codes secret API keys directly into browser JavaScript.",
        "It prevents switching LLM providers later.",
        "Adapters eliminate the need for API endpoints.",
      ],
      "Isolates provider logic and enables mock tests",
    ],
    [
      "Why enforce request schemas at the FastAPI endpoint boundary?",
      "It catches invalid or oversized inputs early before application logic or expensive model inference runs.",
      [
        "It lets malformed inputs pass straight to the LLM.",
        "FastAPI cannot handle JSON without disabling schemas.",
        "Schemas replace authentication and rate limiting.",
      ],
      "Catches invalid input before inference runs",
    ],
    [
      "Why must AI apps use BOTH parameterized SQL and explicit access controls?",
      "They address separate risks: preventing SQL injection versus preventing unauthorized cross-user data access.",
      [
        "Parameterized SQL automatically enforces user roles.",
        "Access controls prevent SQL syntax errors.",
        "Only one of the two is ever needed.",
      ],
      "Address separate risks: injection vs unauthorized access",
    ],
    [
      "Why render plain model-generated text with textContent rather than innerHTML?",
      "textContent renders characters literally as text instead of interpreting untrusted HTML or scripts (preventing XSS).",
      [
        "textContent makes text bold automatically.",
        "innerHTML cannot display plain English words.",
        "textContent executes JavaScript safely inside chat bubbles.",
      ],
      "Renders plain text safely without HTML execution",
    ],
    [
      "Why maintain both standard application tests AND AI evaluations?",
      "An endpoint can return HTTP 200 cleanly yet still produce incorrect, ungrounded, or unhelpful AI answers.",
      [
        "HTTP 200 guarantees every AI answer is factually right.",
        "AI evaluations replace unit tests for backend routes.",
        "Neither tests nor evaluations are needed after launch.",
      ],
      "Working endpoint can still return wrong AI answers",
    ],
  ],

  // === 09. DATA SCIENCE & DATA ANALYTICS ===
  "advanced-excel": [
    [
      "Why should you use structured table references in Excel instead of hard-coded cell ranges?",
      "They identify table columns by name and automatically adapt as table rows are added or removed.",
      [
        "Structured references stop formulas from recalculating.",
        "Excel forbids using formulas on named tables.",
        "Hard-coded ranges like A2:A50 automatically rename columns.",
      ],
      "Identify columns by name and adapt with rows",
    ],
    [
      "What does the SUMIFS function do in Excel?",
      "It sums values whose corresponding rows satisfy all specified criteria.",
      [
        "It counts how many blank cells exist in a sheet.",
        "It merges two different workbooks into a PDF.",
        "It only sums values matching a single text color.",
      ],
      "Sums values satisfying all specified criteria",
    ],
    [
      "Why request exact matching in XLOOKUP or INDEX-MATCH lookups?",
      "It avoids silently returning an approximately matching but wrong key.",
      [
        "Approximate matching always throws a syntax error.",
        "Exact matching sorts your entire table alphabetically.",
        "Exact matching deletes duplicate rows automatically.",
      ],
      "Avoids silently picking wrong approximate key",
    ],
    [
      "What is a spill range in modern Excel?",
      "The adjacent cells automatically populated by the results of a dynamic array formula.",
      [
        "A formatting error caused by wide column widths.",
        "Cells deleted when a PivotTable is refreshed.",
        "A hidden macro sheet inside an .xlsx file.",
      ],
      "Adjacent cells filled by dynamic array results",
    ],
    [
      "Why use Power Query instead of repeated manual data cleanup in Excel?",
      "Its recorded transformation steps can be inspected, audited, and refreshed reliably on new data.",
      [
        "Power Query permanently deletes your original raw CSV file.",
        "Power Query disables all charts and PivotTables.",
        "Manual copy-paste is easier to reproduce across monthly reports.",
      ],
      "Recorded steps can be reviewed and refreshed",
    ],
    [
      "What is filter context in Power Pivot and DAX?",
      "The set of active filters (from visuals, slicers, rows, and columns) under which a DAX expression is evaluated.",
      [
        "The background color applied to a dashboard sheet.",
        "A static text comment typed inside a formula cell.",
        "The file password protecting a workbook.",
      ],
      "Active set of filters evaluating a DAX expression",
    ],
  ],
  "statistics-and-probability": [
    [
      "What is a sample in statistics?",
      "A subset of a defined population selected for measurement or analysis.",
      [
        "Every single member of the entire population.",
        "A random chart color palette.",
        "A formula that removes outliers automatically.",
      ],
      "Subset of a defined population for analysis",
    ],
    [
      "Why report the median instead of only the mean for heavily skewed data?",
      "The median is far less sensitive to extreme outlier values than the mean.",
      [
        "The median is always larger than the mean.",
        "The mean cannot be calculated on positive numbers.",
        "Skewed datasets have no averages.",
      ],
      "Median resists extreme values better than mean",
    ],
    [
      "What is conditional probability P(A | B)?",
      "The probability of event A occurring given that event B has already occurred.",
      [
        "The probability that neither A nor B ever happens.",
        "The average of two sample sizes.",
        "Multiplying every observation by 100.",
      ],
      "Probability of an event given another occurred",
    ],
    [
      "What is the standard error of a sample mean?",
      "The standard deviation of the sampling distribution of the mean.",
      [
        "The largest outlier found in the dataset.",
        "A typo made when typing numbers into Excel.",
        "The difference between the maximum and minimum values.",
      ],
      "Standard deviation of the mean's sampling distribution",
    ],
    [
      "Is a p-value the probability that the null hypothesis is true?",
      "No — a p-value is calculated assuming the null hypothesis and test model are true.",
      [
        "Yes — p = 0.04 always means a 4% chance H0 is true.",
        "Yes — p-values directly measure practical business profit.",
        "No — p-values are always greater than 1.",
      ],
      "No, calculated assuming null hypothesis is true",
    ],
    [
      "Does a high correlation between two variables prove one causes the other?",
      "No — confounding variables, reverse causation, and study design must be considered.",
      [
        "Yes — any correlation above 0.7 proves direct causation.",
        "Yes — correlation and causation mean the exact same thing.",
        "No — correlation can only be computed for categorical text.",
      ],
      "No, confounders and study design matter",
    ],
  ],
  "python-for-data-analysis": [
    [
      "Why isolate project dependencies in a virtual environment for data analysis?",
      "It reduces package version conflicts and supports reproducible execution.",
      [
        "It prevents Pandas from reading CSV files.",
        "It automatically fixes missing data in spreadsheets.",
        "It deletes Python after running a script.",
      ],
      "Reduces version conflicts and supports reproducibility",
    ],
    [
      "Why inspect column dtypes right after loading a CSV in Python?",
      "String values may look numeric when printed but behave differently during math and sorting.",
      [
        "CSV files always preserve strict database schemas automatically.",
        "Dtypes only change how charts are colored.",
        "Inspecting dtypes deletes invalid rows automatically.",
      ],
      "Strings may look numeric but behave differently",
    ],
    [
      "Why wrap each Pandas boolean comparison in parentheses when combining conditions with & or |?",
      "Operator precedence requires parentheses so each comparison evaluates before bitwise combining.",
      [
        "Parentheses are purely decorative in Python.",
        "Pandas refuses to filter more than one column.",
        "Using parentheses converts booleans into strings.",
      ],
      "Ensures each comparison evaluates before combining",
    ],
    [
      "Why preserve raw source values during data cleaning?",
      "They allow rejected records and cleaning transformations to be audited and re-run cleanly.",
      [
        "Because cleaned DataFrames cannot be saved to CSV.",
        "Overwriting raw files makes debugging faster.",
        "Raw values take zero disk space.",
      ],
      "Allows auditing rejected records and transformations",
    ],
    [
      "Why validate join cardinality when merging two tables in Pandas?",
      "It prevents accidental row multiplication from unexpected duplicate keys that would distort totals.",
      [
        "Pandas cannot join tables with matching column names.",
        "Duplicate keys automatically average numeric totals.",
        "Join validation disables left joins.",
      ],
      "Prevents row multiplication and misleading summaries",
    ],
    [
      "Why should an analytical report return raw counts alongside a percentage rate?",
      "Counts reveal sample size context and allow totals to be reconciled accurately.",
      [
        "Percentages cannot be computed from integer counts.",
        "A rate of 100% from 1 sample is as reliable as 100% from 10,000.",
        "Counts replace the need for clean denominators.",
      ],
      "Provides sample size context and reconciliation",
    ],
  ],
  sql: [
    [
      "What is a primary key in a relational database table?",
      "A column or combination of columns that uniquely identifies each row in the table.",
      [
        "Any column that allows duplicate NULL values.",
        "The first text comment at the top of a SQL file.",
        "A temporary alias created inside SELECT.",
      ],
      "Column(s) uniquely identifying each row",
    ],
    [
      "How do WHERE and HAVING differ in a SQL query?",
      "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.",
      [
        "HAVING runs before FROM; WHERE runs after ORDER BY.",
        "Both WHERE and HAVING do the exact same thing.",
        "WHERE can only filter COUNT(*) and SUM() aggregates.",
      ],
      "WHERE filters rows; HAVING filters grouped aggregates",
    ],
    [
      "Why can a LEFT JOIN return NULL values in columns from the right table?",
      "A row from the left table may have no matching row in the right table.",
      [
        "LEFT JOIN deletes every matching row automatically.",
        "SQL turns all text columns into NULL during joins.",
        "LEFT JOIN only works when both tables are empty.",
      ],
      "Left row may have no matching right row",
    ],
    [
      "Why use NULLIF(denominator, 0) when dividing in SQL?",
      "It returns NULL cleanly instead of throwing a division-by-zero error when the denominator is zero.",
      [
        "It replaces zero with 100 automatically.",
        "It deletes the entire row from the database table.",
        "It turns strings into timestamps.",
      ],
      "Returns NULL instead of dividing by zero",
    ],
    [
      "How do SQL window functions differ from GROUP BY?",
      "Window functions return a computed value for every input row instead of collapsing rows into one row per group.",
      [
        "Window functions delete all duplicate rows from a table.",
        "GROUP BY cannot be used with SUM or COUNT.",
        "Window functions only work in NoSQL databases.",
      ],
      "Return value per row without collapsing groups",
    ],
    [
      "Why use parameterized queries (bound parameters) instead of concatenating user input into SQL?",
      "Bound parameters keep user input strictly separate from SQL syntax, preventing SQL injection.",
      [
        "Concatenating strings makes queries run faster and safer.",
        "Parameterized queries disable WHERE filters.",
        "SQL databases cannot parse string literals.",
      ],
      "Keeps input values separate from SQL syntax",
    ],
  ],
  numpy: [
    [
      "What does the .shape attribute of a NumPy array represent?",
      "The number of elements along each dimension (axis) of the array.",
      [
        "The total file size in kilobytes.",
        "The data type of elements such as float64.",
        "The minimum and maximum values in the array.",
      ],
      "Number of elements along each dimension",
    ],
    [
      "Why must analysts understand NumPy views versus copies?",
      "Modifying a slice view that shares memory can unintentionally alter the original array.",
      [
        "Views cannot be indexed or sliced.",
        "Copies automatically delete the original array.",
        "NumPy always copies memory on every slice.",
      ],
      "Shared memory in views can alter original data",
    ],
    [
      "What does axis=0 mean when computing matrix.mean(axis=0) in NumPy?",
      "Aggregate down the rows, returning one mean value per column.",
      [
        "Aggregate across columns, returning one mean per row.",
        "Delete the first row of the matrix.",
        "Return only the single element at index [0, 0].",
      ],
      "Aggregate down rows, one result per column",
    ],
    [
      "How do np.stack and np.concatenate differ in NumPy?",
      "stack joins arrays along a brand-new axis; concatenate joins arrays along an existing axis.",
      [
        "concatenate adds two new dimensions; stack flattens to 1D.",
        "Both produce the exact same output shape always.",
        "stack only works on strings.",
      ],
      "stack adds a new axis; concatenate uses existing axis",
    ],
    [
      "Why prefer np.linalg.solve(A, b) over explicitly inverting matrix A to solve Ax = b?",
      "solve(A, b) is faster, more direct, and numerically more accurate than computing an explicit matrix inverse.",
      [
        "NumPy cannot compute matrix inverses.",
        "Explicit matrix inversion never works on square matrices.",
        "solve(A, b) ignores vector b completely.",
      ],
      "More direct and numerically stable than explicit inverse",
    ],
    [
      "Why use np.allclose() instead of == when comparing floating-point NumPy results?",
      "Small floating-point rounding differences can make mathematically equal values differ slightly under exact ==.",
      [
        "NumPy arrays do not support the == operator.",
        "allclose() converts floats into text strings.",
        "Exact == is only for 3D matrices.",
      ],
      "Accounts for small floating-point rounding differences",
    ],
  ],
  pandas: [
    [
      "What is a Pandas DataFrame index?",
      "Labels associated with rows, used for fast selection, alignment, and joining.",
      [
        "A separate PDF table of contents.",
        "The number of missing values in the table.",
        "A fixed rule requiring every column to be numeric.",
      ],
      "Row labels used for selection and alignment",
    ],
    [
      "Why should you define duplicate rules before calling drop_duplicates() in Pandas?",
      "Identical values in some columns may represent separate legitimate events depending on table grain.",
      [
        "drop_duplicates() always deletes the entire DataFrame.",
        "Pandas cannot inspect duplicate rows.",
        "Every repeated value is guaranteed to be a bug.",
      ],
      "Identical values may be separate legitimate events",
    ],
    [
      "Why use groupby(...).transform(...) for per-row derived values in Pandas?",
      "It broadcasts the group calculation back aligned to the original DataFrame's row index.",
      [
        "It collapses the DataFrame into a single scalar number.",
        "It deletes all grouping columns.",
        "It sorts columns alphabetically.",
      ],
      "Aligns group result back to original row index",
    ],
    [
      "What does validate='many_to_one' check inside pd.merge()?",
      "It enforces that the right-hand lookup keys are unique for the expected many-to-one join.",
      [
        "It requires both tables to have identical row counts.",
        "It removes all NULL values from the left table.",
        "It converts a left join into a cross join.",
      ],
      "Right-hand lookup keys must be unique",
    ],
    [
      "Why parse date columns explicitly with pd.to_datetime() instead of leaving them as strings?",
      "True datetime types enable accurate chronological sorting, resampling, and calendar feature extraction.",
      [
        "String dates sort months chronologically automatically.",
        "Pandas cannot read CSV files containing dates.",
        "to_datetime() removes year information.",
      ],
      "Enables reliable sorting, grouping, and time ops",
    ],
    [
      "When processing a huge CSV in chunks, why combine chunk sums and counts instead of averaging chunk averages?",
      "Different chunks can have unequal numbers of valid observations, so an unweighted average of averages is biased.",
      [
        "Pandas chunks cannot compute sums.",
        "Averaging averages always equals the exact weighted mean.",
        "Chunks always ignore the last row.",
      ],
      "Chunks may have unequal valid observation counts",
    ],
  ],
  matplotlib: [
    [
      "What is an Axes object in Matplotlib's object-oriented API?",
      "The plotting area inside a Figure where data, x/y axes, ticks, titles, and labels are drawn.",
      [
        "Only the horizontal x-axis tick line.",
        "The operating system window title bar.",
        "A CSV file storing numeric values.",
      ],
      "Area where chart data, axes, and elements are drawn",
    ],
    [
      "Why should bar charts usually start their numeric value axis at zero?",
      "Because bar length encodes magnitude, so truncating the baseline visually exaggerates differences.",
      [
        "Matplotlib crashes if ymin is not zero.",
        "Bar charts cannot plot numbers larger than 100.",
        "Starting above zero makes bars disappear.",
      ],
      "Truncated baseline distorts visual bar lengths",
    ],
    [
      "What does a histogram bin represent?",
      "A numeric interval into which observations are counted or summarized.",
      [
        "A trash folder for deleted plots.",
        "A single categorical text label.",
        "The legend box at the top right.",
      ],
      "Interval into which numerical observations are counted",
    ],
    [
      "Why must you clearly define what error bars represent on a chart?",
      "Viewers must know whether bars show raw standard deviation, standard error, or confidence intervals.",
      [
        "All error bars mean the exact same mathematical quantity.",
        "Error bars are purely decorative lines.",
        "Matplotlib automatically labels the statistical method.",
      ],
      "Viewer must know if SD, SE, or confidence interval",
    ],
    [
      "Why share y-axes (sharey=True) across comparable subplot panels?",
      "So equal numeric values occupy identical visual heights across panels for fair comparison.",
      [
        "It hides the y-axis numbers completely.",
        "It forces every panel to plot identical data.",
        "Matplotlib forbids independent axes.",
      ],
      "Equal values occupy equal visual distances",
    ],
    [
      "Why inspect an exported PNG/SVG chart after calling fig.savefig()?",
      "Exported layout, DPI, margins, and text clipping can differ from the interactive preview.",
      [
        "savefig() always inverts all chart colors.",
        "Exported PNGs remove all plotted data lines.",
        "Interactive windows always match 300 DPI exports identically.",
      ],
      "Exported layout and text rendering may differ",
    ],
  ],
  "power-bi": [
    [
      "What are the core stages of a Power BI reporting workflow?",
      "Prepare and transform data (Power Query), model relationships and DAX measures, then design and validate visuals.",
      [
        "Draw charts first, then invent numbers later.",
        "Export screenshots to Word without connecting data.",
        "Skip relationships and copy every column into one chart.",
      ],
      "Prepare data, model measures, design and validate",
    ],
    [
      "What is M in Power BI?",
      "The formula language used to express Power Query data transformation steps.",
      [
        "A shortcut for maximizing report windows.",
        "The database server hosting Power BI Service.",
        "A chart type for geographic maps.",
      ],
      "Language expressing Power Query transformation steps",
    ],
    [
      "Why define the fact table grain clearly in a star schema?",
      "It defines what each single row represents and prevents accidental double-counting or wrong aggregations.",
      [
        "Star schemas only allow one dimension table.",
        "Fact grain determines dashboard font sizes.",
        "Defining grain removes the need for a Date table.",
      ],
      "Defines what each row represents and prevents bad aggs",
    ],
    [
      "Why use DAX Measures instead of static calculated columns for dynamic KPIs?",
      "Measures recalculate dynamically on the fly according to the user's current slicer and visual filter context.",
      [
        "Measures permanently duplicate every row in RAM.",
        "Calculated columns cannot use arithmetic operators.",
        "Measures ignore all slicers on a report page.",
      ],
      "Recalculate dynamically under current filters",
    ],
    [
      "What does the DAX CALCULATE() function do?",
      "It evaluates an expression inside a modified filter context.",
      [
        "It deletes rows from the underlying SQL database.",
        "It refreshes the Power BI Desktop installation.",
        "It exports tables to Excel.",
      ],
      "Evaluates an expression in modified filter context",
    ],
    [
      "Does hiding a column in a Power BI report view enforce data security?",
      "No — hiding fields is only for UI tidiness; real security requires Row-Level Security (RLS) and service permissions.",
      [
        "Yes — hidden columns are completely inaccessible to all users.",
        "Yes — hiding a column encrypts the source database.",
        "Power BI does not support Row-Level Security.",
      ],
      "No, use RLS and proper model/service permissions",
    ],
  ],
  tableau: [
    [
      "What is a Tableau worksheet?",
      "A single visual analytical view built from fields placed on shelves and mark encodings.",
      [
        "An Excel macro script.",
        "A raw SQL table backup.",
        "A slideshow of static screenshots only.",
      ],
      "Single visual view built from fields and marks",
    ],
    [
      "Why distinguish row-level calculations from aggregate calculations in Tableau?",
      "A ratio computed row-by-row and summed can differ completely from the ratio of the group's totals (e.g., SUM(Profit)/SUM(Sales)).",
      [
        "Row-level and aggregate ratios always produce the exact same number.",
        "Tableau does not support SUM() inside calculated fields.",
        "Aggregate calculations only work on text strings.",
      ],
      "Row ratio differs from ratio of group aggregates",
    ],
    [
      "Why verify relationship cardinality when combining tables in Tableau?",
      "Wrong cardinality assumptions or unexpected duplicate keys can silently multiply rows and distort aggregations.",
      [
        "Tableau can only connect to a single flat table.",
        "Cardinality controls chart background colors.",
        "Duplicate keys always improve dashboard speed.",
      ],
      "Wrong assumptions or duplicate keys distort aggs",
    ],
    [
      "Does changing a Tableau parameter value automatically filter a worksheet?",
      "No — a parameter is just an input variable until a calculated field, filter, or action explicitly uses it.",
      [
        "Yes — creating any parameter filters all dashboards immediately.",
        "Yes — parameters permanently delete excluded rows from the CSV.",
        "Parameters can only store dates.",
      ],
      "No, a calculation or filter must reference it",
    ],
    [
      "Why examine Tableau's order of operations when writing FIXED LOD expressions?",
      "Standard dimension filters execute AFTER FIXED LOD, whereas Context filters execute BEFORE FIXED LOD.",
      [
        "FIXED LOD expressions ignore all data sources.",
        "Every filter runs at the exact same moment in Tableau.",
        "Order of operations only affects font rendering.",
      ],
      "Filters may execute before or after FIXED LOD",
    ],
    [
      "Why configure addressing and partitioning carefully for Tableau table calculations?",
      "Table calculations like Running Total or Rank depend directly on how marks are grouped and ordered in the view.",
      [
        "Table calculations always compute the grand total only.",
        "Partitioning deletes fields from the Marks card.",
        "Addressing changes database user passwords.",
      ],
      "Table calculations depend on view mark organization",
    ],
  ],
  "data-cleaning": [
    [
      "What is data profiling at the start of a cleaning workflow?",
      "Examining dataset properties — schema, dtypes, null rates, distributions, and anomalies — before modifying data.",
      [
        "Deleting half the rows before looking at the columns.",
        "Building a Power BI dashboard without checking data types.",
        "Renaming every column to col1, col2, col3.",
      ],
      "Examining dataset structure, distributions, and quality",
    ],
    [
      "Why is a missing value (NULL/NaN) fundamentally different from zero?",
      "Missing indicates information is unavailable or unrecorded, whereas zero is a real observed measurement.",
      [
        "Missing values and zero always have the exact same meaning.",
        "Replacing all missing ages or prices with 0 never biases averages.",
        "Zero cannot be stored in numeric columns.",
      ],
      "Missing means unavailable; zero is an observed value",
    ],
    [
      "Why distinguish failed type conversions from originally missing values?",
      "They represent different data quality issues — formatting/parsing errors versus absent records — needing different fixes.",
      [
        "Silently turning broken strings into blanks hides nothing.",
        "Failed conversions only happen in integer ID columns.",
        "Both should always be replaced with 999.",
      ],
      "Reflect different issues needing different handling",
    ],
    [
      "Why define the table's exact grain before deduplicating rows?",
      "Grain determines whether repeated key values are legitimate separate events or true duplicate errors.",
      [
        "Deduplication should always drop every row sharing a date.",
        "Grain only matters for SQL views, not Pandas.",
        "Defining grain removes the need to check primary keys.",
      ],
      "Determines if repeats are legitimate or erroneous",
    ],
    [
      "Does a statistical outlier flag automatically prove a data point is wrong?",
      "No — it signals an unusual observation that requires domain and contextual review before altering or removing.",
      [
        "Yes — every outlier must be deleted immediately.",
        "Yes — genuine real-world events never produce extreme values.",
        "Outliers only exist in text columns.",
      ],
      "No, signals observation needing contextual review",
    ],
    [
      "Why reconcile totals and row counts right after joining tables in a cleaning pipeline?",
      "Unexpected duplicate keys or unmatched records can silently inflate totals or drop valid rows.",
      [
        "Joins always preserve exact row counts automatically.",
        "Reconciliation is only needed for small 10-row CSVs.",
        "Checking totals slows down analysis without catching bugs.",
      ],
      "Catches duplicate inflation or silently lost rows",
    ],
  ],
  "data-visualization": [
    [
      "Why should every data visualization begin with the decision or analytical question?",
      "A strong visual answers a specific comparison or decision clearly instead of adding decorative clutter.",
      [
        "Because 3D pie charts answer every question equally well.",
        "Choosing a chart color comes before knowing the metric.",
        "Questions should only be decided after publishing a dashboard.",
      ],
      "Ensures visual answers a specific decision or comparison",
    ],
    [
      "Why retain denominator counts when plotting a percentage rate over time?",
      "A rate alone hides sample size volatility and changes in the eligible population.",
      [
        "Denominators make percentage charts unreadable.",
        "A 50% rate from 2 users is identical in reliability to 50% from 2,000 users.",
        "Rates never depend on denominators.",
      ],
      "Rate alone hides sample size and eligibility",
    ],
    [
      "Why show distributions (histograms/boxplots) rather than relying solely on averages?",
      "Very different spreads, skews, clusters, and outliers can share the exact same mean.",
      [
        "Averages always capture outliers and skew completely.",
        "Distributions can only be plotted for two data points.",
        "Boxplots cannot display medians.",
      ],
      "Different spreads and outliers can share one mean",
    ],
    [
      "Why avoid encoding critical chart distinctions using color alone?",
      "Color-vision deficiency, glare, and grayscale printing can make color-only distinctions unreadable.",
      [
        "Charts should never use any color at all.",
        "Direct labels and line styles confuse readers.",
        "Everyone perceives red and green identically.",
      ],
      "Accessible for color-vision deficiency and grayscale",
    ],
    [
      "What makes an analytical dashboard truly actionable?",
      "It connects clear, trustworthy metrics and comparisons directly to a defined decision or investigation.",
      [
        "Packing 25 animated gauges onto one crowded screen.",
        "Hiding axis units and date ranges.",
        "Using bright rainbow gradients on every bar.",
      ],
      "Connects clear metrics to a defined decision",
    ],
    [
      "Why reconcile every chart's displayed values against the underlying source data before sharing?",
      "Even a polished, attractive visualization will mislead stakeholders if its underlying numbers or filters are wrong.",
      [
        "Clean typography automatically guarantees accurate numbers.",
        "Chart tools never apply accidental filters or aggregations.",
        "Reconciliation is unnecessary once a chart looks neat.",
      ],
      "Polished visuals can still misrepresent wrong values",
    ],
  ],
  "business-analytics": [
    [
      "Why define exact metric grain and denominator before computing a business KPI?",
      "Consistent definitions prevent double-counting and make comparisons across periods or teams trustworthy.",
      [
        "Different teams should invent different revenue formulas.",
        "Denominators only matter in academic math.",
        "Grain is chosen automatically by slide decks.",
      ],
      "Prevents double counting and ensures valid comparisons",
    ],
    [
      "Is an observed metric difference between two customer groups automatically proof of cause?",
      "No — self-selection, seasonality, or confounding factors may explain the difference.",
      [
        "Yes — any gap between two groups proves direct causation.",
        "Yes — observational charts replace randomized experiments.",
        "Confounding variables never occur in business data.",
      ],
      "No, confounding and alternative explanations may exist",
    ],
    [
      "What is the denominator for an overall end-to-end funnel conversion rate?",
      "The first-stage eligible population entering the top of the funnel.",
      [
        "Only users who already completed the final step.",
        "The total number of columns in the events table.",
        "Users who bounced before entering the funnel.",
      ],
      "First-stage eligible population",
    ],
    [
      "In a cohort retention table, why leave future unobserved weeks blank instead of filling them with 0%?",
      "Those future weeks have not happened yet, so filling 0% falsely makes recent cohorts look like total churn.",
      [
        "Zero and unobserved mean the same thing in retention.",
        "Recent cohorts always have 0% retention.",
        "Blank cells break spreadsheet software.",
      ],
      "Future weeks are unobserved, not zero retention",
    ],
    [
      "Why use chronological (time-based) validation when evaluating business forecasts?",
      "It prevents future observations from leaking into past training windows so forecast accuracy stays realistic.",
      [
        "Random shuffling always improves time-series realism.",
        "Forecasts should be evaluated on the training rows only.",
        "Chronological splits ignore seasonality.",
      ],
      "Prevents future data leaking into past predictions",
    ],
    [
      "Why monitor data freshness and completeness alongside business KPIs?",
      "Delayed or partial pipeline loads can create false KPI drops or spikes that mislead decisions.",
      [
        "Missing yesterday's orders never affects weekly revenue charts.",
        "KPI dashboards automatically fix broken upstream pipelines.",
        "Freshness only matters once per year.",
      ],
      "Pipeline gaps can create misleading KPI changes",
    ],
  ],
  "data-engineering": [
    [
      "What distinguishes batch data processing from streaming data processing?",
      "Batch processes bounded collections on a schedule; streaming continuously handles unbounded ongoing events.",
      [
        "Batch only uses JSON; streaming only uses Excel.",
        "Streaming cannot handle timestamps.",
        "Batch and streaming mean the exact same architecture.",
      ],
      "Batch handles bounded sets; streaming handles ongoing events",
    ],
    [
      "Why define explicit schemas on ingestion instead of relying purely on schema inference?",
      "Inferred data types can change unexpectedly across incoming files and break downstream tables.",
      [
        "Explicit schemas prevent reading Parquet or CSV files.",
        "Type inference always guesses IDs with leading zeros accurately.",
        "Schemas are only used by frontend CSS.",
      ],
      "Inferred types may shift unexpectedly across files",
    ],
    [
      "Why preserve rejected or malformed rows in a quarantine/dead-letter layer during ETL?",
      "They allow auditing, root-cause investigation, and safe reprocessing without silently losing data.",
      [
        "Silently dropping bad rows guarantees perfect analytics.",
        "Quarantine tables automatically delete production warehouses.",
        "Malformed rows never occur in real pipelines.",
      ],
      "Allows auditing and fixes without silent data loss",
    ],
    [
      "What does idempotency mean in data engineering pipelines and backfills?",
      "Repeating the same logical pipeline run produces the exact same final table state without duplicate rows.",
      [
        "Appending duplicate rows every time a job retries.",
        "Running a pipeline only once manually on a laptop.",
        "Disabling retries on transient network errors.",
      ],
      "Repeating operation yields same result without duplicates",
    ],
    [
      "What is event time in streaming data systems?",
      "The timestamp when an event actually occurred at its source, independent of when it arrived or was processed.",
      [
        "The time a developer deployed the Kafka cluster.",
        "The current clock time of the dashboard viewer's browser.",
        "Always identical to ingestion time even for offline mobile events.",
      ],
      "Time event occurred, independent of arrival time",
    ],
    [
      "Why maintain data lineage in a modern data platform?",
      "It traces where analytical values originated and helps diagnose upstream errors or downstream impact rapidly.",
      [
        "Lineage hides which source tables feed executive dashboards.",
        "Lineage replaces unit tests and access controls.",
        "Lineage only tracks chart font families.",
      ],
      "Traces data origin and helps diagnose pipeline errors",
    ],
  ],

  // === 10. DATABASE MANAGEMENT ===
  "dbms-fundamentals": [
    [
      "What is the primary role of a DBMS (Database Management System)?",
      "It provides controlled facilities for storing, querying, updating, and maintaining structured data reliably.",
      [
        "It replaces the operating system's display driver.",
        "It only opens plain text files one line at a time without concurrency.",
        "It deletes historical data every time a user reads a table.",
      ],
      "Controlled storage, querying, updating, and maintenance",
    ],
    [
      "What is physical data independence in DBMS architecture?",
      "The logical schema and applications do not need to change when internal physical storage details change.",
      [
        "Storing databases only on printed paper.",
        "Changing every application query whenever an index is added.",
        "Removing all primary keys from relational tables.",
      ],
      "Logical schema unchanged when physical storage changes",
    ],
    [
      "What does referential integrity ensure in a relational database?",
      "Every non-null foreign key value identifies an existing valid referenced key in the parent table.",
      [
        "Every table must have at least 100 columns.",
        "Foreign keys are allowed to point to deleted nonexistent rows.",
        "All text fields must be stored in uppercase.",
      ],
      "Non-null foreign key matches an existing referenced key",
    ],
    [
      "What does Atomicity mean in ACID transactions?",
      "All operations inside a transaction either take effect completely or none of them take effect at all.",
      [
        "Transactions split writes into half-finished partial updates.",
        "Only one user can ever read a database per day.",
        "Tables automatically compress text strings.",
      ],
      "All transaction effects apply or none apply",
    ],
    [
      "Why should you NOT create an index on every single column of a table?",
      "Extra indexes consume storage, slow down INSERT/UPDATE/DELETE writes, and may never help real queries.",
      [
        "Databases forbid creating more than one index per database.",
        "Indexes always make SELECT queries slower.",
        "Indexes delete NULL values automatically.",
      ],
      "Extra indexes cost storage and slow writes",
    ],
    [
      "Why must database backups be tested by actually restoring them?",
      "A backup is only useful if you have verified it restores cleanly into a valid, usable database.",
      [
        "Backup files cannot be stored on cloud drives.",
        "Restoring deletes the production database automatically.",
        "Creating a backup guarantees zero corruption forever.",
      ],
      "Proves backup recovers into a valid usable database",
    ],
  ],
  rdbms: [
    [
      "What is a tuple in the relational database model?",
      "A single row representing one record instance of the attributes in a relation (table).",
      [
        "A column data type such as INTEGER.",
        "A SQL syntax error message.",
        "The server port number of a database.",
      ],
      "A row representing one record in a relation",
    ],
    [
      "What is a composite key in an RDBMS?",
      "A key formed from two or more attributes combined together to uniquely identify a row.",
      [
        "A password containing both letters and numbers.",
        "A single auto-increment integer ID.",
        "A foreign key that allows duplicate NULLs only.",
      ],
      "Two or more attributes together identifying a row",
    ],
    [
      "Why does Second Normal Form (2NF) remove partial dependencies?",
      "Partial dependencies repeat facts about only part of a composite key, causing redundant data and update anomalies.",
      [
        "To increase duplicated data across tables.",
        "Because RDBMS engines cannot store composite keys.",
        "To remove all foreign keys from the schema.",
      ],
      "Eliminates repeated facts and avoidable anomalies",
    ],
    [
      "What stricter rule does BCNF (Boyce-Codd Normal Form) impose beyond 3NF?",
      "Every determinant of a nontrivial functional dependency must be a superkey.",
      [
        "Every table can have at most two columns.",
        "No table may contain numeric values.",
        "All columns must allow NULL values.",
      ],
      "Every nontrivial determinant must be a superkey",
    ],
    [
      "In a LEFT JOIN, why count a non-null right-side key (COUNT(r.id)) instead of COUNT(*)?",
      "Unmatched left rows are kept with NULL right-side columns, so COUNT(r.id) counts only real matches while COUNT(*) counts unmatched rows as 1.",
      [
        "COUNT(*) does not work with LEFT JOIN.",
        "COUNT(r.id) counts NULL values twice.",
        "Both always return the exact same number.",
      ],
      "Unmatched rows have NULL right keys so COUNT(key) excludes them",
    ],
    [
      "What is serializability in concurrent RDBMS transactions?",
      "The final outcome of concurrent transactions is equivalent to executing them in some sequential serial order.",
      [
        "Saving tables as JSON strings.",
        "Running all queries without transactions.",
        "Allowing dirty reads from uncommitted transactions.",
      ],
      "Concurrent outcome equals some serial ordering",
    ],
  ],
  "database-management::sql": [
    [
      "What is DDL (Data Definition Language) in SQL?",
      "SQL statements (like CREATE, ALTER, DROP) that define and modify the structure of database objects.",
      [
        "Statements that only read rows with SELECT.",
        "A programming language for styling web pages.",
        "A backup compression algorithm.",
      ],
      "Specifies structure of database objects",
    ],
    [
      "What is DML (Data Manipulation Language) in SQL?",
      "SQL statements (like INSERT, UPDATE, DELETE) that add, modify, or remove records inside tables.",
      [
        "Commands that install database servers.",
        "Rules for naming database users only.",
        "Statements that only drop entire schemas.",
      ],
      "Inserts, updates, or removes table records",
    ],
    [
      "How do you properly test whether a column value is NULL in SQL?",
      "Use IS NULL or IS NOT NULL (never = NULL or != NULL).",
      [
        "Use column = NULL.",
        "Use column == 'undefined'.",
        "Use column = 0.",
      ],
      "Use IS NULL or IS NOT NULL",
    ],
    [
      "What is a CTE (Common Table Expression) defined with WITH in SQL?",
      "A temporary named query expression scoped to a single SQL statement for clarity and modular steps.",
      [
        "A permanent table saved on disk forever.",
        "An automatic database backup schedule.",
        "A user password encryption rule.",
      ],
      "Named query expression scoped to a statement",
    ],
    [
      "What is a SQL View?",
      "A saved named query that presents a reusable logical representation of underlying table data.",
      [
        "A physical copy of the entire hard drive.",
        "A CSS layout grid in a web browser.",
        "A command that deletes duplicate indexes.",
      ],
      "Named query presenting a logical data representation",
    ],
    [
      "Why must database client code use parameter binding for user-supplied values in SQL?",
      "Parameter binding keeps user values strictly separate from SQL syntax, preventing SQL injection.",
      [
        "String concatenation is safer than parameter binding.",
        "Parameter binding skips WHERE clauses.",
        "SQL databases cannot accept text inputs without concatenation.",
      ],
      "Keeps user-supplied values separate from SQL syntax",
    ],
  ],
  mysql: [
    [
      "What is InnoDB in MySQL?",
      "MySQL's default storage engine supporting ACID transactions, row-level locking, and foreign key integrity.",
      [
        "A graphical web browser for editing HTML.",
        "A temporary CSV file format.",
        "A command-line password generator.",
      ],
      "MySQL storage engine supporting ACID transactions and integrity",
    ],
    [
      "What does AUTO_INCREMENT provide on a MySQL integer primary key column?",
      "It automatically generates and assigns a new sequential numeric identifier when inserting a row.",
      [
        "It automatically increases every price column by 10%.",
        "It deletes old rows once a table reaches 100 entries.",
        "It encrypts string columns automatically.",
      ],
      "Automatically assigns a new numeric identifier",
    ],
    [
      "In MySQL, what triggers the UPDATE branch of INSERT ... ON DUPLICATE KEY UPDATE?",
      "A duplicate primary key or unique key conflict with an existing row.",
      [
        "Any NULL value in a non-unique comment column.",
        "Running a standard SELECT query.",
        "Dropping an unrelated view.",
      ],
      "Duplicate primary or unique key conflict",
    ],
    [
      "What does running EXPLAIN before a MySQL SELECT statement help you assess?",
      "The query optimizer's chosen access paths, index usage, join order, and execution strategy.",
      [
        "It automatically rewrites your entire database schema.",
        "It prints the table rows in reverse alphabetical order.",
        "It permanently deletes slow rows.",
      ],
      "Optimizer's selected access paths and execution strategy",
    ],
    [
      "What is a stored procedure in MySQL?",
      "Named database-side logic stored inside MySQL that can accept parameters and be invoked by clients.",
      [
        "A static backup file copied onto a USB drive.",
        "A frontend JavaScript alert box.",
        "A table column with DEFAULT 0.",
      ],
      "Named database-side logic callable with parameters",
    ],
    [
      "Why create a dedicated least-privilege MySQL account for running backups?",
      "It limits the backup credential strictly to approved read/backup privileges instead of exposing full root access.",
      [
        "Because root accounts cannot read tables.",
        "Backup accounts automatically double disk speed.",
        "Separate accounts disable SSL connections.",
      ],
      "Limits credential privileges to approved backup tasks",
    ],
  ],
  postgresql: [
    [
      "What is a schema in PostgreSQL?",
      "A namespace inside a database that organizes tables, views, functions, and other objects cleanly.",
      [
        "A separate physical Linux server.",
        "A single row inside a table.",
        "A JSON string stored inside a cookie.",
      ],
      "Namespace organizing objects within a database",
    ],
    [
      "Why use PostgreSQL's RETURNING clause on INSERT, UPDATE, or DELETE?",
      "It returns generated IDs or affected row columns directly from the write statement in one round trip.",
      [
        "It rolls back the write automatically.",
        "It restarts the PostgreSQL service.",
        "It converts SQL output into HTML.",
      ],
      "Retrieve affected rows or generated values directly",
    ],
    [
      "When is PostgreSQL's JSONB data type especially useful?",
      "For structured yet variably shaped attributes that benefit from binary storage, indexing, and JSON querying.",
      [
        "When replacing every single normalized foreign key with one giant blob.",
        "Only when storing binary MP4 video files.",
        "When you never want to index or filter values.",
      ],
      "Structured variable attributes needing JSON querying",
    ],
    [
      "In PostgreSQL's INSERT ... ON CONFLICT DO UPDATE, what does the EXCLUDED table reference?",
      "The newly proposed row values that conflicted with an existing unique or primary key.",
      [
        "Rows permanently deleted last month.",
        "Users blocked by the firewall.",
        "Columns omitted from the CREATE TABLE statement.",
      ],
      "Proposed row values in ON CONFLICT DO UPDATE",
    ],
    [
      "How does EXPLAIN ANALYZE differ from plain EXPLAIN in PostgreSQL?",
      "EXPLAIN ANALYZE actually executes the statement and reports real runtime timing and row counts alongside the plan.",
      [
        "Plain EXPLAIN deletes the table; EXPLAIN ANALYZE only plans it.",
        "EXPLAIN ANALYZE never runs the query.",
        "Both return identical output without timing.",
      ],
      "Executes statement and collects actual runtime stats",
    ],
    [
      "What is a materialized view in PostgreSQL?",
      "A view whose query result is physically stored on disk and refreshed on demand to update its data.",
      [
        "A view that runs from scratch on every single SELECT.",
        "A temporary variable in psql.",
        "A read-only user role.",
      ],
      "Stored query result refreshed to update data",
    ],
  ],
  mongodb: [
    [
      "What is BSON in MongoDB?",
      "MongoDB's binary-encoded serialization format for storing rich structured documents and extra types like ObjectId and Date.",
      [
        "A relational SQL join clause.",
        "A CSS framework for dashboards.",
        "A plain comma-separated text file.",
      ],
      "Binary representation of structured document values",
    ],
    [
      "What does the $set update operator do in MongoDB?",
      "It updates or adds only the specified fields without overwriting unrelated fields in the matched document.",
      [
        "It replaces and wipes the entire document except _id.",
        "It deletes the entire collection.",
        "It sorts query results descending.",
      ],
      "Assigns specified fields without replacing unrelated ones",
    ],
    [
      "What is a projection in a MongoDB find() query?",
      "A specification of which document fields should be included or excluded in query results.",
      [
        "A chart drawn in Tableau.",
        "A replica set failover election.",
        "A command to drop all indexes.",
      ],
      "Specifies which document fields a query returns",
    ],
    [
      "Why add $jsonSchema validation to a flexible MongoDB collection?",
      "To enforce application data contracts at the database layer and reject malformed writes.",
      [
        "To turn MongoDB into a read-only file.",
        "To prevent storing nested objects or arrays.",
        "To disable indexes on the collection.",
      ],
      "Enforces data contracts and rejects invalid writes",
    ],
    [
      "What does the $group stage do inside a MongoDB aggregation pipeline?",
      "It combines documents sharing a defined _id key and computes accumulator results like $sum, $avg, or $count.",
      [
        "It creates a new MongoDB database user.",
        "It deletes documents matching a filter.",
        "It renames the collection.",
      ],
      "Combines documents by key and computes accumulators",
    ],
    [
      "What is guaranteed to be atomic in a MongoDB single-document update?",
      "All modifications to that single matched document apply together as one indivisible unit.",
      [
        "Updates across 10 unrelated collections without a transaction.",
        "Deleting a database from two separate servers.",
        "Client-side UI rendering in React.",
      ],
      "All changes apply together to the matched document",
    ],
  ],
  sqlite: [
    [
      "What primarily distinguishes SQLite from a client-server DBMS like PostgreSQL or MySQL?",
      "SQLite is embedded directly inside the application process and reads/writes a local database file with no separate server daemon.",
      [
        "SQLite cannot execute SQL SELECT or JOIN queries.",
        "SQLite requires a cluster of at least 5 cloud servers.",
        "SQLite does not support ACID transactions.",
      ],
      "Embedded in-process accessing a local database file",
    ],
    [
      "Why must PRAGMA foreign_keys = ON be set per connection in SQLite?",
      "SQLite's foreign-key enforcement setting is connection-specific and defaults to off for backwards compatibility.",
      [
        "SQLite never supports foreign keys at all.",
        "Setting it once permanently disables all indexes.",
        "PRAGMA statements only work on read-only files.",
      ],
      "Foreign-key enforcement is connection-specific",
    ],
    [
      "What does ROLLBACK TO savepoint_name do inside a SQLite transaction?",
      "It reverts only the changes made after that named savepoint without aborting the entire enclosing transaction.",
      [
        "It deletes the entire SQLite database file.",
        "It permanently commits every change immediately.",
        "It closes the application process.",
      ],
      "Reverts changes after savepoint without ending transaction",
    ],
    [
      "What is the main trade-off of adding an index in SQLite?",
      "Faster matching SELECT reads at the cost of extra disk space and additional write maintenance.",
      [
        "Zero storage cost and faster INSERTs always.",
        "Indexes disable transactions in WAL mode.",
        "Indexes prevent ORDER BY queries from working.",
      ],
      "Faster reads versus extra storage and write cost",
    ],
    [
      "What is a schema migration in an SQLite-backed application?",
      "A controlled, versioned change to the database schema or stored data structure across app upgrades.",
      [
        "Deleting the user's SQLite file on every restart.",
        "Copying HTML files to a CDN.",
        "Renaming a local JavaScript variable.",
      ],
      "Controlled change to schema or related stored data",
    ],
    [
      "Why is PRAGMA integrity_check alone NOT a complete substitute for a restore test?",
      "Structural B-tree validity does not prove that expected application data and business invariants are intact.",
      [
        "Because integrity_check deletes backup files.",
        "Because SQLite backups cannot be restored.",
        "Integrity checks only verify column names.",
      ],
      "Structural validity does not prove app data is intact",
    ],
  ],
  redis: [
    [
      "What is TTL (Time To Live) in Redis?",
      "The remaining lifetime before an expiring key automatically becomes unavailable and is removed.",
      [
        "The total number of tables in a SQL database.",
        "The maximum character length of a Redis password.",
        "The network port number 6379.",
      ],
      "Remaining time before an expiring key disappears",
    ],
    [
      "What is a Redis Hash data structure?",
      "A collection mapping field names to values stored efficiently under a single Redis key.",
      [
        "A one-way cryptographic password hash like SHA-256.",
        "A sorted leaderboard ranked by floating-point scores.",
        "A plain comma-separated CSV file.",
      ],
      "Maps fields to values within one Redis key",
    ],
    [
      "What distinguishes a Redis Sorted Set (ZSET) from a regular Set?",
      "Every unique member in a Sorted Set carries a numeric score that determines its sorted rank order.",
      [
        "Sorted Sets allow duplicate members with identical names.",
        "Regular Sets automatically sort strings by creation date.",
        "Sorted Sets can only hold 10 elements.",
      ],
      "Unique members ordered by associated numeric scores",
    ],
    [
      "Why must every Redis cache define a clear invalidation or expiration policy?",
      "Otherwise cached copies can stay stale and diverge from the authoritative source-of-truth database.",
      [
        "Redis automatically syncs itself with every SQL UPDATE.",
        "Without invalidation Redis refuses to answer GET requests.",
        "Stale caches automatically improve data accuracy.",
      ],
      "Prevents cached data diverging from source of truth",
    ],
    [
      "Does a Redis MULTI/EXEC block provide SQL-style automatic rollback on runtime command errors?",
      "No — if one queued command fails at runtime (e.g., wrong data type), Redis does NOT roll back the other executed commands.",
      [
        "Yes — Redis always rolls back all prior commands identically to PostgreSQL.",
        "Yes — MULTI automatically restores the previous RDB file.",
        "No — MULTI only works for DELETE commands.",
      ],
      "No, runtime errors do not undo other executed commands",
    ],
    [
      "Why should Redis eviction policies and persistence (RDB/AOF) be designed separately?",
      "Eviction governs what gets dropped under RAM pressure, while persistence governs how stored state recovers after restarts.",
      [
        "Eviction and persistence are the exact same setting.",
        "Enabling AOF disables maxmemory completely.",
        "Persistence only applies to expired keys.",
      ],
      "Eviction governs memory pressure; persistence governs recovery",
    ],
  ],
  firebase: [
    [
      "What is a Cloud Firestore document?",
      "A structured record of named fields and values stored at a unique document path inside a collection.",
      [
        "A Microsoft Word .docx file uploaded to email.",
        "A fixed SQL table row with no nested fields.",
        "An HTML stylesheet.",
      ],
      "Record of fields at a path inside a collection",
    ],
    [
      "Why use the Firebase Local Emulator Suite during development?",
      "It lets developers safely test app logic, auth flows, and security rules locally using isolated data without touching production.",
      [
        "Emulators deploy straight to live production users.",
        "Emulators disable all Firestore security rules.",
        "Firestore cannot run queries in production without emulators.",
      ],
      "Test app behavior and rules locally with isolated data",
    ],
    [
      "Why should Firestore Security Rules derive ownership from request.auth.uid rather than a client-supplied userId field?",
      "Client-sent fields can be spoofed by anyone, whereas request.auth.uid comes from verified server-side authentication.",
      [
        "Client fields are always encrypted with the admin key.",
        "request.auth.uid is slower and less accurate.",
        "Firestore ignores request.auth in security rules.",
      ],
      "Client-supplied owner labels are not proof of authorization",
    ],
    [
      "What does Firestore's onSnapshot() listener provide?",
      "A realtime subscription that pushes live updates whenever a watched document or query changes.",
      [
        "A one-time PNG screenshot of the browser.",
        "A permanent cold backup to Cloud Storage.",
        "A way to bypass Firestore security rules.",
      ],
      "Realtime subscription to document or query updates",
    ],
    [
      "When should you use a Firestore transaction instead of a simple standalone write?",
      "When the new write depends on reading existing document data consistently inside one atomic operation.",
      [
        "Whenever reading static public catalog text.",
        "Only when uploading 5 MB PDF files.",
        "Transactions should replace every single GET request.",
      ],
      "When a write depends on reading data atomically",
    ],
    [
      "Why test Firestore Security Rules with both authorized and unauthorized test identities?",
      "Unverified rules can silently allow unintended access or accidentally reject legitimate user requests.",
      [
        "Security rules automatically fix typos when deployed.",
        "Allowing read/write: if true is safe for all apps.",
        "Only admin rules need testing.",
      ],
      "Catches unintended allows and broken legitimate requests",
    ],
  ],
  supabase: [
    [
      "Why is Supabase's public anon client key NOT sufficient authorization by itself?",
      "The anon key is intentionally public in browsers — PostgreSQL Row-Level Security (RLS) policies and roles must enforce who can access each row.",
      [
        "Because the anon key gives full superuser access.",
        "Because Supabase does not support PostgreSQL RLS.",
        "Because browsers cannot send HTTP headers.",
      ],
      "RLS policies and roles must govern requester access",
    ],
    [
      "In a PostgreSQL/Supabase RLS UPDATE policy, why include a WITH CHECK clause?",
      "It prevents a user from modifying an authorized old row into an unauthorized new row (such as changing user_id to someone else).",
      [
        "WITH CHECK automatically formats SQL indentation.",
        "USING alone blocks every SELECT query.",
        "WITH CHECK deletes rows older than 30 days.",
      ],
      "Prevents changing an old row into an unauthorized new row",
    ],
    [
      "Why must Supabase's service_role key NEVER be exposed in frontend browser code?",
      "It carries elevated privileges that bypass Row-Level Security and must stay strictly in trusted server environments.",
      [
        "Because browsers reject keys longer than 20 characters.",
        "Because service_role keys cannot read Postgres tables.",
        "It only works inside CSS files.",
      ],
      "Carries elevated privileges bypassing RLS; server-only",
    ],
    [
      "Why use a deterministic stable ORDER BY (including a unique tiebreaker) for pagination in Supabase?",
      "It keeps page boundaries predictable so rows are not duplicated or skipped across pages.",
      [
        "PostgreSQL returns rows in guaranteed insertion order without ORDER BY.",
        "Pagination cannot use LIMIT and OFFSET with ORDER BY.",
        "Unordered queries always sort alphabetically.",
      ],
      "Makes page boundaries predictable without duplicates or skips",
    ],
    [
      "Why store private user attachments in a private Supabase Storage bucket rather than a public bucket?",
      "Private buckets avoid unrestricted public URL access and enforce scoped RLS authorization or short-lived signed URLs.",
      [
        "Public buckets cannot store PDFs or images.",
        "Private buckets compress files to 0 bytes.",
        "Public buckets automatically delete files after 1 minute.",
      ],
      "Avoids public exposure and enforces scoped authorization",
    ],
    [
      "Why version Supabase RLS policies together with table schema migrations?",
      "Access guarantees must evolve reproducibly alongside table changes across dev, staging, and production.",
      [
        "RLS policies never change when new tables are added.",
        "Migrations automatically disable RLS on all tables.",
        "Keeping policies only in manual UI clicks is safer.",
      ],
      "Access guarantees evolve reproducibly with schema changes",
    ],
  ],
  "database-design": [
    [
      "Why define real business rules and invariants BEFORE designing database tables?",
      "So the schema's keys, relationships, and constraints enforce the actual rules the application depends on.",
      [
        "Business rules can only be discovered after launching to production.",
        "Every application uses the exact same 3 tables.",
        "Constraints slow down planning so they should be skipped.",
      ],
      "Schema must enforce the application's required invariants",
    ],
    [
      "How is a many-to-many (M:N) relationship represented properly in relational tables?",
      "Using a junction (bridge) table storing foreign keys referencing both participating entities.",
      [
        "Storing comma-separated IDs inside a single text column.",
        "Creating 20 numbered columns like course1, course2, course3.",
        "Duplicating the entire parent table for every row.",
      ],
      "Junction table referencing both participating entities",
    ],
    [
      "What is a surrogate key in database design?",
      "An artificial, stable system-generated identifier (like an auto-increment ID or UUID) independent of changeable business attributes.",
      [
        "A user's mutable email address or phone number.",
        "A foreign key pointing to nothing.",
        "A temporary table alias.",
      ],
      "Artificial stable identifier independent of business attributes",
    ],
    [
      "Why normalize a transactional OLTP database schema?",
      "It eliminates redundant repeated facts and prevents insert, update, and delete anomalies.",
      [
        "To duplicate customer names into 15 different tables.",
        "To prevent using JOIN queries.",
        "To make every column store unstructured JSON.",
      ],
      "Prevents repeated facts and inconsistent update anomalies",
    ],
    [
      "Why choose foreign-key ON DELETE actions (RESTRICT, CASCADE, SET NULL) deliberately?",
      "They control whether dependent records and audit history are protected, cleaned up, or preserved safely when a parent is deleted.",
      [
        "ON DELETE CASCADE is always safe for financial invoices.",
        "Foreign keys never affect delete operations.",
        "DELETE actions only change index sorting.",
      ],
      "Controls how dependent records and history are handled",
    ],
    [
      "Why design database indexes directly from real query workloads?",
      "Effective indexes depend on actual WHERE filters, JOIN keys, ORDER BY clauses, and data selectivity — not guesswork.",
      [
        "Every column should have its own separate index automatically.",
        "Indexes never depend on query filter order.",
        "Workload patterns cannot be measured with EXPLAIN.",
      ],
      "Useful indexes depend on actual filters, joins, and ordering",
    ],
  ],
  "database-security": [
    [
      "What are the three pillars of the CIA triad in database security?",
      "Confidentiality, Integrity, and Availability.",
      [
        "Compression, Indexing, and Automation.",
        "Caching, Insertion, and Aggregation.",
        "Columns, Integers, and Arrays.",
      ],
      "Confidentiality, integrity, and availability",
    ],
    [
      "What does the principle of Least Privilege mean for database accounts?",
      "Grant every application or user account only the minimum permissions strictly required for its legitimate task.",
      [
        "Give every microservice full superuser / root privileges.",
        "Share one admin password across all developers and apps.",
        "Remove all passwords from internal databases.",
      ],
      "Grant only minimum access required for the task",
    ],
    [
      "Why enforce authorization rules on the server or inside database RLS policies rather than only in frontend UI code?",
      "Client UI code can be bypassed or modified by attackers, so the trusted backend/database boundary must verify permissions independently.",
      [
        "Hiding a button in React makes the backend API unreachable.",
        "Databases cannot verify user ownership.",
        "Frontend JavaScript is impossible to inspect in DevTools.",
      ],
      "Trusted server/DB boundary must independently verify access",
    ],
    [
      "How does password hashing fundamentally differ from encryption?",
      "Hashing is a one-way function for verifying secrets; encryption is reversible to recover original data with an authorized key.",
      [
        "Encryption cannot be decrypted; hashing is easily reversed.",
        "Both mean storing plaintext passwords in Base64.",
        "Hashing is only used for network TLS cables.",
      ],
      "Hashing is one-way verification; encryption is reversible with key",
    ],
    [
      "Why must database audit logs themselves be protected against tampering and unauthorized access?",
      "Audit logs may contain sensitive operational metadata and serve as critical forensic evidence during incident review.",
      [
        "Audit logs should be world-writable so users can edit them.",
        "Deleting audit logs daily improves security investigations.",
        "Audit logs never record failed logins or schema changes.",
      ],
      "Protect sensitive metadata and preserve forensic evidence",
    ],
    [
      "Why validate application invariants after restoring a database backup?",
      "A structurally valid restored database could still be stale, missing recent records, or violate expected application rules.",
      [
        "Restoring a backup automatically runs all frontend unit tests.",
        "Database files never become stale or incomplete.",
        "Application checks only apply to NoSQL databases.",
      ],
      "Structurally valid DB may still miss expected records",
    ],
  ],

  // === 11. CLOUD COMPUTING & DEVOPS ===
  "cloud-computing-fundamentals": [
    [
      "What is elasticity in cloud computing?",
      "The ability to scale compute and infrastructure resources up or down automatically as demand changes.",
      [
        "Buying physical servers for five years upfront.",
        "Running every application on a single laptop.",
        "Disabling automatic backups during traffic spikes.",
      ],
      "Adjust resources automatically as demand changes",
    ],
    [
      "What is PaaS (Platform as a Service)?",
      "A managed cloud platform that provides application runtime and underlying infrastructure services so teams focus on code.",
      [
        "Renting only raw power cables and cooling racks.",
        "Manually installing Linux kernels on bare-metal disks.",
        "A finished consumer email app with zero custom code.",
      ],
      "Managed platform providing runtime and infrastructure",
    ],
    [
      "How do Virtual Machines (VMs) and containers fundamentally differ?",
      "VMs run full separate guest operating system kernels, whereas containers share the host OS kernel.",
      [
        "Containers require separate physical servers for each app.",
        "VMs share the exact same OS kernel with zero isolation.",
        "Containers cannot run Linux web servers.",
      ],
      "VMs run separate guest kernels; containers share host kernel",
    ],
    [
      "What does a cloud load balancer do?",
      "It distributes eligible incoming traffic across multiple healthy backend service instances.",
      [
        "It stores raw user passwords in plain text.",
        "It replaces DNS domain registration.",
        "It shuts down all healthy instances during peak load.",
      ],
      "Routes eligible requests among healthy instances",
    ],
    [
      "What is the cloud Shared Responsibility Model?",
      "A clear division of security and operational responsibilities between the cloud provider and the customer.",
      [
        "The cloud provider secures your buggy app code and leaked API keys automatically.",
        "Customers physically maintain cloud provider data center roofs.",
        "Nobody is responsible for IAM permissions.",
      ],
      "Division of security duties between provider and customer",
    ],
    [
      "Why must disaster recovery plans and backups be tested via actual restoration?",
      "Having a backup file or architecture diagram alone does not prove restoration truly succeeds within RTO/RPO targets.",
      [
        "Backups automatically test themselves every second.",
        "Testing recovery deletes the production cluster.",
        "Cloud regions never experience outages.",
      ],
      "Backup design alone does not prove restoration succeeds",
    ],
  ],
  "linux-administration": [
    [
      "What is the Linux shell?",
      "A command-line interpreter used to interact with the operating system and automate tasks.",
      [
        "A physical metal cover around a server rack.",
        "A graphics card driver.",
        "A web browser plugin.",
      ],
      "Command interpreter interacting with the OS",
    ],
    [
      "What file permissions does chmod 600 set in Linux?",
      "The file owner can read and write (6), while group and others have zero permissions (0, 0).",
      [
        "Everyone on the system can read, write, and execute the file.",
        "Only root can delete the file while everyone executes it.",
        "Nobody including the owner can read the file.",
      ],
      "Owner read/write; group and others have no permission",
    ],
    [
      "What is a PID in Linux process management?",
      "A unique numeric Process Identifier assigned by the kernel to a running process.",
      [
        "A file's byte size on disk.",
        "A network IPv4 address.",
        "A systemd log directory.",
      ],
      "Numeric identifier for a process",
    ],
    [
      "What is the difference between systemctl start and systemctl enable?",
      "start activates a service immediately right now; enable configures it to start automatically on future boots.",
      [
        "enable runs the service once and deletes it after reboot.",
        "Both commands do the exact same thing.",
        "start permanently uninstalls the systemd unit.",
      ],
      "start runs now; enable configures automatic boot startup",
    ],
    [
      "What is the loopback interface (127.0.0.1 / localhost) used for in Linux networking?",
      "Internal network communication strictly within the same host, such as local service and development testing.",
      [
        "Exposing private databases to the public internet.",
        "Connecting directly to remote cloud load balancers.",
        "Replacing DNS globally.",
      ],
      "Communication strictly within the same host",
    ],
    [
      "Why should shell variables be wrapped in double quotes (\"$VAR\") in Bash scripts?",
      "Quoting preserves exact argument boundaries and prevents unintended word splitting or wildcard glob expansion.",
      [
        "Unquoted variables cannot contain letters.",
        "Double quotes make variables read-only forever.",
        "Quoting disables variable expansion completely.",
      ],
      "Preserves boundaries and avoids splitting or globbing",
    ],
  ],
  "git-and-github": [
    [
      "What is a Git commit?",
      "A recorded immutable project snapshot storing changed tree state, metadata, author, and parent commit history.",
      [
        "An unsaved draft file sitting only in RAM.",
        "A temporary GitHub issue comment.",
        "A folder excluded by .gitignore.",
      ],
      "Recorded project snapshot with metadata and parent history",
    ],
    [
      "What does the Git staging area (index) contain?",
      "The exact file changes selected via git add for inclusion in the next commit.",
      [
        "Deleted repositories from remote GitHub servers.",
        "Every untracked temporary build file automatically.",
        "Only merge conflicts from closed branches.",
      ],
      "Selected changes prepared for the next commit",
    ],
    [
      "Why should you avoid rewriting shared commit history (e.g., force-pushing rebased main commits)?",
      "Collaborators' local branches depend on existing commit hashes and ancestry, causing painful conflicts and lost work.",
      [
        "Git forbids using git rebase on local private branches too.",
        "Rewriting history doubles repository disk speed.",
        "Commit hashes never change after a rebase.",
      ],
      "Collaborators depend on existing commit IDs and ancestry",
    ],
    [
      "How does git fetch differ from git pull?",
      "git fetch downloads remote commits and updates remote-tracking refs without automatically merging them into your working branch.",
      [
        "git fetch deletes your local branch immediately.",
        "git fetch automatically pushes local commits to GitHub.",
        "Both commands behave identically in every case.",
      ],
      "Downloads remote updates without automatic integration",
    ],
    [
      "What does git revert do?",
      "It creates a brand-new commit that safely reverses the changes introduced by a chosen earlier commit without erasing history.",
      [
        "It permanently erases the repository's entire commit log.",
        "It force-deletes remote GitHub pull requests.",
        "It removes .gitignore rules.",
      ],
      "Creates a new commit reversing an earlier commit",
    ],
    [
      "Why use GitHub Pull Requests before merging into main?",
      "They enable structured code review, discussion, and automated CI test checks before integrating changes.",
      [
        "Pull requests skip all automated testing.",
        "They replace local Git commits completely.",
        "Pull requests automatically deploy broken code to production.",
      ],
      "Supports discussion, code review, and automated CI checks",
    ],
  ],
  aws: [
    [
      "What is an AWS Availability Zone (AZ)?",
      "One or more discrete, physically isolated data centers within an AWS Region used to design fault-tolerant high availability.",
      [
        "An entire continent containing multiple unrelated clouds.",
        "A single EC2 virtual CPU core.",
        "A public S3 file URL.",
      ],
      "Isolated infrastructure location inside an AWS Region",
    ],
    [
      "What is an AMI (Amazon Machine Image) in AWS EC2?",
      "A reusable launch template specifying the OS, software packages, and configuration used to boot an EC2 instance.",
      [
        "An IAM user's secret password.",
        "A DNS A-record inside Route 53.",
        "A billing invoice PDF.",
      ],
      "Launch image specifying software and config for EC2",
    ],
    [
      "What does an Amazon VPC (Virtual Private Cloud) provide?",
      "A logically isolated virtual network environment where you control IP ranges, subnets, route tables, and security groups.",
      [
        "A public file-sharing website open to everyone.",
        "A managed NoSQL document database.",
        "An automatic billing discount plan.",
      ],
      "Logically isolated virtual network for AWS resources",
    ],
    [
      "Why should AWS workloads use IAM Roles instead of embedding long-lived IAM Access Keys?",
      "IAM Roles automatically issue short-lived, scoped temporary credentials without hard-coding persistent secrets.",
      [
        "IAM Roles give permanent root access to every account.",
        "Access keys cannot access Amazon S3.",
        "Roles disable CloudTrail audit logging.",
      ],
      "Scoped temporary credentials without persistent secrets",
    ],
    [
      "Why use BOTH CloudWatch (operational signals) and CloudTrail (audit logs) in AWS?",
      "CloudWatch monitors service health, metrics, and app logs, while CloudTrail audits who made which AWS API/account changes.",
      [
        "Both services record the exact same CPU temperature metrics.",
        "CloudTrail replaces application monitoring completely.",
        "CloudWatch tracks IAM console sign-in forensics exclusively.",
      ],
      "Answer different questions: service health vs audit trail",
    ],
    [
      "What is a deployment rollback in AWS operations?",
      "Restoring the last verified known-good release or configuration using a reviewed recovery plan.",
      [
        "Deleting all RDS backups permanently.",
        "Turning off security groups after a failed deploy.",
        "Manually editing production code without version control.",
      ],
      "Restoring last known-good release via reviewed plan",
    ],
  ],
  "microsoft-azure": [
    [
      "What is an Azure Resource Group?",
      "A logical container holding related Azure resources that share a common lifecycle, management boundary, and permissions.",
      [
        "A physical data center building in India.",
        "A single blob file uploaded to storage.",
        "A Windows desktop wallpaper theme.",
      ],
      "Logical container for related Azure resources",
    ],
    [
      "What is Azure Blob Storage designed for?",
      "Scalable managed object storage for unstructured data such as images, PDFs, backups, and media files.",
      [
        "Running relational SQL joins across foreign keys.",
        "Managing user passwords inside Active Directory.",
        "Replacing virtual network routers.",
      ],
      "Object storage service for unstructured data",
    ],
    [
      "What is an Azure NSG (Network Security Group)?",
      "A network traffic filter defining inbound and outbound allow/deny security rules for Azure subnets and network interfaces.",
      [
        "A group of student email accounts.",
        "A database backup archive format.",
        "A cost estimation spreadsheet.",
      ],
      "Traffic filtering rules for Azure network resources",
    ],
    [
      "What is an Azure Managed Identity?",
      "An Azure-managed Entra ID identity enabling apps and resources to authenticate securely to Azure services without storing secrets in code.",
      [
        "A shared admin password pasted into GitHub.",
        "A public static IP address.",
        "An unmanaged local Linux root account.",
      ],
      "Azure-managed identity authenticating resources without secrets",
    ],
    [
      "Why use asynchronous messaging (like Service Bus or Storage Queues) in cloud architectures?",
      "It decouples producers from consumers so workloads absorb traffic bursts and process jobs reliably asynchronously.",
      [
        "It forces every component to wait synchronously in one thread.",
        "It removes the need for databases.",
        "It disables error handling completely.",
      ],
      "Decouples components for asynchronous reliable processing",
    ],
    [
      "Why collect BOTH metrics and logs in Azure Monitor?",
      "Metrics give fast numeric summaries and alerts over time, while logs capture detailed contextual events for root-cause debugging.",
      [
        "Metrics contain full stack traces for every HTTP request.",
        "Logs replace all performance charts.",
        "Collecting both is redundant.",
      ],
      "Metrics summarize behavior; logs provide diagnostic context",
    ],
  ],
  "google-cloud-platform": [
    [
      "What is a Google Cloud Project?",
      "The foundational organizational container in GCP that scopes resources, billing, enabled APIs, and IAM access.",
      [
        "A local VS Code folder on your laptop.",
        "A single Compute Engine virtual disk.",
        "A public BigQuery SQL query.",
      ],
      "Container organizing GCP resources, services, and access",
    ],
    [
      "What is Google Cloud Run?",
      "A fully managed serverless platform for running stateless container-based HTTP services and background jobs that scale automatically.",
      [
        "A manual bare-metal server rack service.",
        "A relational PostgreSQL database engine.",
        "A static domain registrar.",
      ],
      "Managed platform for running container services and jobs",
    ],
    [
      "What is a GCP Service Account?",
      "A special non-human identity used by applications, VMs, or Cloud Run workloads to authenticate and call GCP APIs securely.",
      [
        "A personal Gmail inbox for billing receipts.",
        "A public firewall rule allowing all ports.",
        "A Cloud Storage folder prefix.",
      ],
      "Identity used by applications/workloads to authenticate",
    ],
    [
      "What is Google Cloud Pub/Sub primarily used for?",
      "Scalable, reliable asynchronous event messaging between independent producer and consumer services.",
      [
        "Hosting static HTML CSS images directly.",
        "Compiling C++ binaries inside the browser.",
        "Managing SSH keys on employee laptops.",
      ],
      "Asynchronous messaging between producers and consumers",
    ],
    [
      "Why must operational application logs be sanitized before writing to Cloud Logging?",
      "Logs should assist troubleshooting without leaking secrets, tokens, passwords, or unnecessary personal user data.",
      [
        "Cloud Logging rejects plain English words.",
        "Sanitizing logs deletes timestamps and error codes.",
        "Secrets belong in logs for easier debugging.",
      ],
      "Support diagnosis without exposing secrets or PII",
    ],
    [
      "What is an immutable release artifact in GCP deployments?",
      "A versioned, verified build output (such as a container image digest) whose contents never change after building.",
      [
        "A mutable :latest tag overwritten hourly without tracking.",
        "Source files edited live over SSH on production servers.",
        "A temporary log file.",
      ],
      "Versioned artifact unchanged after build and verification",
    ],
  ],
  docker: [
    [
      "What is a Docker container image?",
      "A read-only packaged filesystem, runtime, and metadata template used to launch consistent container instances.",
      [
        "A PNG screenshot of a terminal window.",
        "A running process's temporary RAM dump only.",
        "A cloud VPC firewall table.",
      ],
      "Packaged filesystem and metadata to create containers",
    ],
    [
      "What does port publishing (-p 8080:3000) do in Docker?",
      "It maps a host address/port (8080) to a listening service port (3000) inside the container.",
      [
        "It blocks all network traffic to the container.",
        "It installs a new database inside the image.",
        "It deletes unused volumes.",
      ],
      "Maps host port to container service port",
    ],
    [
      "Why use a Docker named volume for database or stateful app data?",
      "Volumes store persistent data independently of an individual container's lifecycle so recreating containers does not lose data.",
      [
        "Container writable layers automatically survive docker rm forever.",
        "Volumes make container images 10x larger.",
        "Named volumes prevent containers from reading files.",
      ],
      "Persists data separate from container lifecycle",
    ],
    [
      "What does a Docker user-defined bridge network provide for attached containers?",
      "Isolated local virtual networking plus built-in DNS service discovery so containers reach each other by container/service name.",
      [
        "Direct public internet IPv4 addresses for every container.",
        "Automatic SSL certificates from Let's Encrypt.",
        "Shared GPU memory across laptops.",
      ],
      "Local network with connectivity and container name resolution",
    ],
    [
      "Why use multi-stage Docker builds?",
      "They separate heavy build tools and compilers from the lean final runtime image, cutting image size and attack surface.",
      [
        "They bundle all compiler SDKs and source secrets into production.",
        "They force every app to run five containers instead of one.",
        "Multi-stage builds disable image layer caching.",
      ],
      "Separates build dependencies from lean runtime image",
    ],
    [
      "Why must you NEVER bake API keys or database passwords directly into a Dockerfile or image?",
      "Image layers and registries retain embedded values permanently, exposing secrets to anyone who can pull or inspect the image.",
      [
        "Dockerfiles cannot parse environment variables.",
        "Docker automatically encrypts every RUN echo command.",
        "Baked secrets disappear before the app starts.",
      ],
      "Image layers and registries can retain and expose secrets",
    ],
  ],
  kubernetes: [
    [
      "What is a Pod in Kubernetes?",
      "The smallest deployable and schedulable workload unit in Kubernetes, encapsulating one or more tightly coupled containers.",
      [
        "An entire physical data center cluster.",
        "A YAML syntax linter.",
        "An external Git repository.",
      ],
      "Smallest scheduling unit containing one or more containers",
    ],
    [
      "Why deploy stateless workloads using a Kubernetes Deployment instead of a bare standalone Pod?",
      "A Deployment continuously maintains the desired replica count, replaces failed Pods, and manages controlled rolling updates and rollbacks.",
      [
        "Bare Pods automatically scale to 100 replicas.",
        "Deployments disable health checks.",
        "Standalone Pods cannot run Docker images.",
      ],
      "Manages desired replicas and controlled updates",
    ],
    [
      "What does a Kubernetes Service provide in front of backend Pods?",
      "A stable network address, DNS name, and load-balanced access point across dynamic ephemeral Pod IPs matched by label selectors.",
      [
        "Permanent local disk storage for database tables.",
        "A graphical container image editor.",
        "Static hardcoded IPs that break when Pods restart.",
      ],
      "Stable access point for a selected group of Pods",
    ],
    [
      "What kind of values belong inside a Kubernetes ConfigMap?",
      "Non-confidential configuration settings (such as feature flags, URLs, or app config files) — never sensitive secrets.",
      [
        "Production database root passwords and TLS private keys.",
        "Compiled binary container images.",
        "Worker node Linux kernels.",
      ],
      "Non-confidential configuration values",
    ],
    [
      "What is a Kubernetes readiness probe used for?",
      "Determining whether a Pod is initialized and ready to receive live Service traffic (unlike liveness, which triggers restarts).",
      [
        "Deleting a PersistentVolumeClaim immediately.",
        "Installing Linux packages inside the node.",
        "Checking whether kubectl is installed on a developer laptop.",
      ],
      "Checks if workload is ready to receive service traffic",
    ],
    [
      "What is a PVC (PersistentVolumeClaim) in Kubernetes?",
      "A workload's declarative request for durable persistent storage with specified size and access mode.",
      [
        "A temporary in-memory environment variable.",
        "A network firewall rule blocking port 443.",
        "A rollout rollback command.",
      ],
      "Request for persistent storage made by a workload",
    ],
  ],
  jenkins: [
    [
      "What is a Jenkins agent (worker node)?",
      "A dedicated compute environment (VM, machine, or container) that executes build, test, and pipeline steps dispatched by the controller.",
      [
        "A human administrator clicking buttons manually.",
        "A Git branch name.",
        "A static CSS theme for Jenkins.",
      ],
      "Compute environment executing assigned build/pipeline steps",
    ],
    [
      "Why store a Jenkinsfile inside the project's Git source repository (Pipeline-as-Code)?",
      "It makes the build and release pipeline version-controlled, peer-reviewed alongside code changes, and reproducible.",
      [
        "Manual clicks inside the web UI are easier to audit and roll back.",
        "Jenkins cannot read files from Git.",
        "Jenkinsfiles replace automated tests.",
      ],
      "Provides versioned, reviewable build pipeline definition",
    ],
    [
      "What is a post section in a Declarative Jenkinsfile?",
      "A block of cleanup or notification actions triggered based on build outcomes (such as always, success, or failure).",
      [
        "An HTTP POST request sent before checkout.",
        "A comment ignored by Jenkins.",
        "A command that deletes the Git repository.",
      ],
      "Pipeline action triggered for a specified build result",
    ],
    [
      "What is a build artifact in Jenkins?",
      "A packaged build output (such as a JAR, bundle, or report) archived and retained for testing, review, or deployment.",
      [
        "An expired temporary console error.",
        "A deleted Jenkins plugin.",
        "A plain text password in logs.",
      ],
      "Retained build output for review, testing, or deploy",
    ],
    [
      "What is a release gate in a Jenkins deployment pipeline?",
      "A defined automated validation check or human approval condition that must pass before a release advances.",
      [
        "A shortcut skipping all tests to deploy faster.",
        "A hardware router inside an office.",
        "A cron timer that restarts Jenkins nightly.",
      ],
      "Defined approval or validation condition before release",
    ],
    [
      "Why configure an explicit timeout on Jenkins pipeline stages?",
      "It bounds hung or unexpectedly slow builds so stuck jobs fail visibly instead of tying up agents indefinitely.",
      [
        "Timeouts automatically fix failing unit tests.",
        "They disable parallel stage execution.",
        "They delete archived artifacts.",
      ],
      "Bounds stuck builds and makes failures visible",
    ],
  ],
  "ci-cd-pipelines": [
    [
      "What is Continuous Delivery (CD)?",
      "Automatically building, testing, and verifying every change so the software stays continuously in a release-ready state.",
      [
        "Manually copying files via FTP once a year without tests.",
        "Deploying untested code directly without checks.",
        "Writing code only on a single developer's machine.",
      ],
      "Keeping validated changes release-ready via automation",
    ],
    [
      "Why do build and test scripts return a nonzero exit code on failure inside CI/CD?",
      "CI runners inspect exit codes to detect failed checks and immediately halt the pipeline rather than deploying broken code.",
      [
        "Exit code 0 always indicates a fatal crash.",
        "CI runners ignore exit codes and only read text colors.",
        "Nonzero exit codes automatically approve pull requests.",
      ],
      "Automation detects failed validation and stops pipeline",
    ],
    [
      "How does a CI cache differ from a build artifact?",
      "A cache speeds up repeated builds (e.g., node_modules/pip packages) and is disposable, while an artifact is a deliberate build deliverable.",
      [
        "Caches and artifacts are identical and interchangeable.",
        "Artifacts are deleted before tests run; caches are deployed to users.",
        "Caches are only used for database backups.",
      ],
      "Cache accelerates runs; artifact is a deliberate deliverable",
    ],
    [
      "Why separate CI build privileges from production deployment privileges?",
      "Routine pull-request builds only need to compile and test code — they should not hold credentials capable of modifying live production.",
      [
        "CI jobs need full admin credentials on every untrusted PR.",
        "Separating privileges prevents automated testing.",
        "Production servers do not accept deployments.",
      ],
      "Builds should not hold live production modification rights",
    ],
    [
      "What is a canary release strategy?",
      "Rolling a new version out first to a small controlled slice of traffic or users to verify real health before full rollout.",
      [
        "Replacing 100% of production servers simultaneously with zero rollback.",
        "Turning off all production servers for 24 hours.",
        "Releasing code without any monitoring.",
      ],
      "Controlled rollout to a limited segment before full release",
    ],
    [
      "Why include automated post-deployment smoke and health checks in a CD pipeline?",
      "Code can pass all unit tests yet still fail in the live target environment due to missing env vars, migrations, or networking.",
      [
        "Passing unit tests guarantees zero production issues ever.",
        "Post-deployment checks replace writing unit tests.",
        "Health checks only work locally on localhost.",
      ],
      "Deployed service can fail despite passing build tests",
    ],
  ],
  terraform: [
    [
      "What is a Terraform configuration written in HCL?",
      "A declarative specification describing desired cloud resources, their input variables, dependencies, and outputs.",
      [
        "An imperative click-by-click video recording.",
        "A relational database dump.",
        "A container runtime engine.",
      ],
      "Declarative description of desired resources and outputs",
    ],
    [
      "What does running terraform plan produce?",
      "An execution proposal showing exactly which resources Terraform will create, modify, or destroy to match configuration.",
      [
        "It immediately deletes every production resource.",
        "It formats HCL indentation without checking state.",
        "It installs Linux inside an EC2 server.",
      ],
      "Proposal of expected changes to reach desired state",
    ],
    [
      "What is Terraform state (terraform.tfstate) used for?",
      "Tracking real managed cloud objects, their IDs, metadata, and exact mapping back to your HCL configuration.",
      [
        "Storing frontend React UI state in browser cookies.",
        "Replacing Git version control for source code.",
        "Holding temporary Docker container logs.",
      ],
      "Tracks managed objects and mapping to configuration",
    ],
    [
      "Why prefer for_each with stable map keys over count for collections of distinct infrastructure resources?",
      "Removing an item from the middle of a count list shifts indices and forces unwanted resource destruction, whereas for_each preserves resource identity by key.",
      [
        "count cannot create more than one resource.",
        "for_each deletes all resources on every apply.",
        "Both track resource identity identically.",
      ],
      "Stable keys preserve resource identity across edits",
    ],
    [
      "What is infrastructure drift in Terraform?",
      "A divergence between your declared Terraform configuration and the actual live state of managed cloud resources (e.g., manual console edits).",
      [
        "Running terraform fmt on HCL files.",
        "Upgrading a Terraform module version intentionally.",
        "Slow internet latency while downloading providers.",
      ],
      "Difference between intended config and actual live state",
    ],
    [
      "Why carefully review terraform plan output before running terraform apply?",
      "Plans can reveal unexpected destructive replacements or deletions that could cause outages or permanent data loss.",
      [
        "terraform apply never destroys resources.",
        "Plans only show syntax warnings, never deletions.",
        "Skipping plan review guarantees zero downtime.",
      ],
      "Catches unintended replacements or deletions before apply",
    ],
  ],
  "server-management": [
    [
      "Why maintain an accurate server inventory in operations?",
      "It tracks host ownership, running services, dependencies, patching status, and recovery procedures reliably.",
      [
        "To let unmanaged mystery servers run unpatched forever.",
        "Inventory lists replace firewalls and monitoring.",
        "Only companies with 10,000 servers need inventories.",
      ],
      "Manages ownership, dependencies, patching, and recovery",
    ],
    [
      "What does a service supervisor (such as systemd) do on a Linux server?",
      "It manages service process lifecycles, restarts crashed daemons according to policy, and captures structured logs.",
      [
        "It replaces the application's source code.",
        "It edits HTML templates in the browser.",
        "It opens all firewall ports automatically.",
      ],
      "Manages service processes, state, and lifecycle behavior",
    ],
    [
      "What is a reverse proxy (such as Nginx or Caddy) in server architecture?",
      "A front-facing server that terminates client HTTP/TLS connections and forwards requests safely to backend application services.",
      [
        "A database backup archive stored on S3.",
        "A client-side VPN running on a phone.",
        "A tool that deletes HTTP headers.",
      ],
      "Accepts client requests and forwards them to backend services",
    ],
    [
      "Why restrict inbound firewall ports strictly on production servers?",
      "Only explicitly required services should be reachable from their intended clients, shrinking the attack surface.",
      [
        "Opening all 65,535 ports improves network latency.",
        "Firewalls disable HTTPS traffic on port 443.",
        "Database ports like 5432 should always be open to 0.0.0.0/0.",
      ],
      "Only necessary services should be reachable by intended clients",
    ],
    [
      "What is a Service-Level Indicator (SLI)?",
      "A concrete measured property of service behavior, such as successful HTTP request ratio or p95 response latency.",
      [
        "A marketing slogan on the home page.",
        "A developer's laptop serial number.",
        "An unmeasured guess about uptime.",
      ],
      "Measured service behavior like success ratio or latency",
    ],
    [
      "Why maintain reviewed incident runbooks for production servers?",
      "Runbooks give responders repeatable, pre-verified procedures that cut guesswork and prevent panic-driven mistakes during outages.",
      [
        "Runbooks eliminate the need for monitoring alerts.",
        "Improvising untested commands during an outage is safer.",
        "Runbooks are only written after deleting backups.",
      ],
      "Repeatable reviewed response reducing guesswork during outages",
    ],
  ],
  "cloud-deployment": [
    [
      "What is a deployment artifact?",
      "A verified, versioned build output containing the exact packaged software ready to be released across environments.",
      [
        "An uncommitted draft file on a developer's laptop.",
        "A Slack chat message announcing a launch.",
        "A random database log line.",
      ],
      "Verified versioned output packaged for release",
    ],
    [
      "Why separate environment configuration and secrets from source code?",
      "It allows the exact same verified build artifact to run cleanly across dev, staging, and production without hard-coding secrets.",
      [
        "Hard-coding production passwords in Git makes switching environments easier.",
        "Source code should be edited separately for staging and production.",
        "Environment variables cannot hold strings.",
      ],
      "Same artifact runs cleanly across environments without leaking secrets",
    ],
    [
      "What is a smoke test during cloud deployment?",
      "A fast, focused check confirming that core critical service paths and health endpoints work immediately after launch.",
      [
        "Running a 12-hour stress test on a laptop.",
        "Checking server CPU fan temperature physically.",
        "Skipping all verification after deployment.",
      ],
      "Quick check verifying critical service functions work",
    ],
    [
      "Why favor backward-compatible database migrations during staged or rolling releases?",
      "Old and new application versions can run simultaneously during rollout, so breaking schema drops would crash live instances.",
      [
        "Because old application instances never touch the database.",
        "Dropping renamed columns immediately never causes errors.",
        "Migrations only run in staging, never production.",
      ],
      "Old and new app versions may run simultaneously",
    ],
    [
      "Why validate a release in a staging environment before production rollout?",
      "Staging catches config, migration, and integration flaws in a production-like setup before real users are affected.",
      [
        "Staging replaces automated unit tests completely.",
        "Testing directly on live production users has less risk.",
        "Staging environments should never resemble production.",
      ],
      "Reduces rollout risk under controlled representative setup",
    ],
    [
      "What is a known-good artifact in cloud release operations?",
      "A previously released version with recorded validation evidence that serves as a fast, trusted rollback target.",
      [
        "Any untested branch pushed five minutes ago.",
        "A temporary build cache deleted after CI.",
        "A manual hotfix edited over SSH without version tracking.",
      ],
      "Validated release version serving as a recovery target",
    ],
  ],

  // === 12. UI/UX & GRAPHIC DESIGN ===
  "design-fundamentals": [
    [
      "Why should you define a design goal before creating a layout?",
      "It guides design choices and provides clear criteria for evaluating the final result.",
      [
        "It replaces the need for typography and color selection.",
        "It forces every page to use the exact same template.",
        "It prevents designers from gathering user feedback.",
      ],
      "Guides choices and provides criteria to evaluate the result",
    ],
    [
      "What is visual hierarchy?",
      "The organization of elements according to their relative importance using size, weight, position, and contrast.",
      [
        "Making every heading, paragraph, and button the exact same size and brightness.",
        "Placing decorative images randomly around a canvas.",
        "Sorting CSS files alphabetically inside a folder.",
      ],
      "Organizing elements by relative importance",
    ],
    [
      "Why is proximity used in visual design?",
      "Nearby elements are perceived as related, helping users quickly recognize logical groups.",
      [
        "It pushes related labels as far away from their inputs as possible.",
        "It eliminates all whitespace from the screen.",
        "It forces every card to overlap neighboring cards.",
      ],
      "Nearby elements are perceived as related groups",
    ],
    [
      "What is visual balance in a composition?",
      "The perceived distribution of visual weight across a layout, symmetrically or asymmetrically.",
      [
        "Counting the exact file size of every image in kilobytes.",
        "Using only black and white colors on every page.",
        "Aligning every single paragraph to the right margin.",
      ],
      "Perceived distribution of visual weight across a layout",
    ],
    [
      "Why use a layout grid in design?",
      "It provides consistent alignment across columns and margins while helping layouts adapt cleanly to different widths.",
      [
        "It prevents layouts from working on mobile screens.",
        "It forces every section to stay fixed at one rigid pixel width.",
        "It replaces contrast and color accessibility checks.",
      ],
      "Consistent alignment and responsive layout adaptation",
    ],
    [
      "Why combine text labels with visual cues (such as icons or colors)?",
      "Important meaning stays clear even when color or subtle visual differences cannot be perceived.",
      [
        "Text labels are only needed when an app has no icons.",
        "Relying on red and green alone works identically for every viewer.",
        "Combining labels and icons makes screens inaccessible to screen readers.",
      ],
      "Meaning stays available when color distinctions cannot be perceived",
    ],
  ],
  "color-theory": [
    [
      "What is hue in color theory?",
      "A color dimension describing its basic color family, such as red, green, or blue.",
      [
        "The screen resolution measured in pixels per inch.",
        "The font weight applied to a heading.",
        "The transparent border thickness around a button.",
      ],
      "Color family such as red, green, or blue",
    ],
    [
      "Why distinguish between RGB and CMYK color models?",
      "Digital displays emit RGB light, whereas process printing uses CMYK inks on paper.",
      [
        "RGB is only for printed posters; CMYK is only for phone screens.",
        "RGB and CMYK produce identical colors without conversion.",
        "CMYK has no black channel and cannot print text.",
      ],
      "Displays emit RGB light; printing uses CMYK inks",
    ],
    [
      "What is an analogous color palette?",
      "A harmonious palette built from neighboring hues sitting side by side on the color wheel.",
      [
        "A palette made exclusively of pure black and pure white.",
        "A palette built from random colors with zero wheel relationship.",
        "A palette that uses only opposite colors directly across the wheel.",
      ],
      "Neighboring hues on the color wheel",
    ],
    [
      "Why use semantic color roles in UI design?",
      "They assign consistent functional meaning (like primary, surface, or error) and can be updated centrally across designs.",
      [
        "They require memorizing raw hex codes on every single screen.",
        "They prevent teams from ever adding a dark theme.",
        "They limit an interface to one single gray color.",
      ],
      "Consistent functional roles changeable centrally across designs",
    ],
    [
      "What does a color contrast ratio quantify?",
      "The relative luminance difference between lighter and darker colors to verify readable text contrast.",
      [
        "The total number of colors used in a brand logo.",
        "How fast an image file downloads over Wi-Fi.",
        "The angle between two hues in degrees.",
      ],
      "Relative luminance difference between lighter and darker colors",
    ],
    [
      "Why separate primitive color values from semantic color tokens?",
      "Semantic tokens explain intended usage and keep theme changes consistent without rewriting every component.",
      [
        "Primitive values cannot store hex codes.",
        "Hard-coding raw hex values everywhere makes dark mode easier.",
        "Semantic tokens delete the underlying color palette.",
      ],
      "Semantic roles explain intended use and make theme changes consistent",
    ],
  ],
  typography: [
    [
      "What is x-height in typography?",
      "The height of the lowercase letter x in a typeface, measured upward from the baseline.",
      [
        "The width of the widest page margin in pixels.",
        "The total number of words in a paragraph.",
        "The vertical space between two separate paragraphs.",
      ],
      "Height of lowercase x measured from the baseline",
    ],
    [
      "Why should designers check font licensing before shipping a project?",
      "Different font licenses control whether commercial use, web embedding, or redistribution is legally permitted.",
      [
        "Every font downloaded online is automatically free for any use.",
        "Font licenses only affect printed books, never websites or apps.",
        "Licensing changes the x-height of lowercase characters.",
      ],
      "Licenses define permitted uses, embedding, and redistribution",
    ],
    [
      "What is a type scale?",
      "A consistent, defined set of font sizes and styles assigned to clear content roles like headings and body text.",
      [
        "A ruler used to measure laptop screen diagonals.",
        "Picking a brand-new random font size for every sentence.",
        "A tool that converts vector logos into PNG photos.",
      ],
      "Consistent set of font sizes and styles for content roles",
    ],
    [
      "What is kerning in typography?",
      "The adjustment of horizontal spacing between specific pairs of adjacent letter glyphs.",
      [
        "Changing the background color behind a block of text.",
        "Converting all lowercase letters into bold italics.",
        "Increasing the vertical margin above a page footer.",
      ],
      "Adjusting spacing between specific glyph pairs",
    ],
    [
      "Why avoid fixed-height containers around UI text?",
      "User zoom settings and translations can wrap text onto more lines than the original layout expected.",
      [
        "Fixed-height containers make font files twice as large.",
        "Text inside flexible containers can never be left-aligned.",
        "CSS does not support line-height inside flexible boxes.",
      ],
      "Users and translations may need more lines without clipping",
    ],
    [
      "Why use semantic headings (H1, H2, H3) instead of just larger bold text?",
      "Semantic headings provide navigable document structure for screen readers and assistive technologies.",
      [
        "Semantic headings disable custom fonts in CSS.",
        "Screen readers automatically skip all H1 and H2 elements.",
        "Bold paragraphs are always larger than H1 tags.",
      ],
      "Provides navigable structure for assistive technology",
    ],
  ],
  figma: [
    [
      "What is a Frame in Figma?",
      "A layout container with explicit dimensions, clipping, grids, and responsive properties for organizing design layers.",
      [
        "A flat raster screenshot that cannot contain child layers.",
        "A read-only comment pinned outside the canvas.",
        "A font file uploaded to Figma Settings.",
      ],
      "Container with dimensions and layout properties for arranging layers",
    ],
    [
      "Why should UI text layers remain editable rather than being flattened into images?",
      "Editable text supports quick content revisions, accessibility checks, and clean developer handoff.",
      [
        "Flattened text images automatically translate into every language.",
        "Figma cannot export designs that contain live text layers.",
        "Editable text disables Auto Layout inside buttons.",
      ],
      "Supports content revisions, accessibility, and developer handoff",
    ],
    [
      "What is a layout constraint in Figma?",
      "A rule controlling how a child layer repositions or resizes relative to its parent frame when the parent changes size.",
      [
        "A lock that permanently prevents editing a file's name.",
        "A maximum limit of five layers per Figma page.",
        "A plugin used only for compressing JPG photos.",
      ],
      "Rule controlling a layer's behavior when its parent frame resizes",
    ],
    [
      "What does the 'Hug contents' sizing mode do in Figma Auto Layout?",
      "It automatically sizes the Auto Layout dimension to fit its inner contents plus configured padding and gaps.",
      [
        "It hides any child layer that wraps onto a second line.",
        "It stretches the container to infinite width across the canvas.",
        "It removes all padding and gap spacing permanently.",
      ],
      "Sizes Auto Layout container to fit contents and spacing",
    ],
    [
      "What is a component instance in Figma?",
      "A linked usage of a main reusable component that stays synced with master updates.",
      [
        "A disconnected flat PNG copy that ignores master component edits.",
        "A deleted layer stored inside Figma version history.",
        "An empty blank page with no frames on it.",
      ],
      "Linked usage of a main reusable component",
    ],
    [
      "What three parts does a Figma prototype interaction specify?",
      "A trigger (such as On Click), an action, and a destination frame or resulting state.",
      [
        "A database password, an SQL query, and a server port.",
        "A font license, a CMYK profile, and a print bleed margin.",
        "A hex color, a layer opacity, and a stroke dash length.",
      ],
      "Trigger, action, and destination or resulting state",
    ],
  ],
  wireframing: [
    [
      "What is the main purpose of a wireframe?",
      "To explore structure, hierarchy, and user flows cheaply before committing to detailed visual polish.",
      [
        "To finalize brand photography, animations, and drop shadows first.",
        "To write production backend API endpoints before planning screens.",
        "To replace usability testing with final visual mockups.",
      ],
      "Explore structure, hierarchy, and flows before detailed visuals",
    ],
    [
      "How does a task flow support wireframing?",
      "It identifies the exact screens, controls, and decisions needed for a user to complete a goal.",
      [
        "It picks the exact hex color palette for buttons and banners.",
        "It removes navigation menus from every screen.",
        "It eliminates the need to sketch mobile layouts.",
      ],
      "Identifies screens, controls, and decisions to complete a user goal",
    ],
    [
      "What is information architecture (IA)?",
      "The organization, grouping, and labeling of information to support clear discovery and understanding.",
      [
        "The physical cooling design of a cloud server rack.",
        "A Photoshop filter for sharpening blurry portraits.",
        "Drawing custom Bézier icons on a 24px grid.",
      ],
      "Organization and labeling of information for discovery",
    ],
    [
      "Why compare alternative low-fidelity layouts using the exact same content?",
      "It isolates layout differences rather than mixing them up with differences in the information shown.",
      [
        "Using completely different filler text makes layout comparison fairer.",
        "Real labels should never appear until after final coding.",
        "Comparing two layouts requires changing both fonts and colors.",
      ],
      "Isolates layout differences from content differences",
    ],
    [
      "Why is responsive wireframing more than simply scaling a desktop screen down?",
      "Different viewport widths and touch contexts require layout reflow and appropriately usable controls.",
      [
        "Shrinking desktop text to 5px keeps mobile pages easy to tap.",
        "Mobile apps never need navigation or search controls.",
        "Responsive design only changes background colors.",
      ],
      "Different screen sizes require content reflow and usable controls",
    ],
    [
      "Why wireframe empty, loading, and error system states alongside normal screens?",
      "Real applications must support missing data, waiting states, and clear failure recovery paths.",
      [
        "Users never encounter network errors or empty search results.",
        "Error states should only be invented after production launch.",
        "Wireframes should only ever show idealized happy-path data.",
      ],
      "Real apps must support failure and recovery paths",
    ],
  ],
  prototyping: [
    [
      "What is prototype fidelity?",
      "The degree of visual detail, content realism, and interactive depth represented by a prototype.",
      [
        "The total number of team members invited to a Figma file.",
        "The frame rate of a developer's monitor in hertz.",
        "The file compression ratio of a ZIP export.",
      ],
      "Degree of detail and realism in a prototype",
    ],
    [
      "What is a prototype starting point?",
      "The initial screen or state where testers begin a defined prototype flow.",
      [
        "The final thank-you confirmation screen at the end of a checkout.",
        "A hidden archive page containing deleted draft components.",
        "The CSS stylesheet exported after usability testing.",
      ],
      "Initial screen or state of a prototype flow",
    ],
    [
      "What does an overlay do in an interactive prototype?",
      "It displays temporary content (like a modal, drawer, or popover) above the existing screen.",
      [
        "It permanently deletes the underlying screen from the Figma file.",
        "It converts all vector icons into low-resolution bitmaps.",
        "It exports the prototype directly into a live database.",
      ],
      "Displays temporary content above the existing screen",
    ],
    [
      "Why include loading and error states in interactive prototypes?",
      "They communicate intermediate progress and give users a clear recovery path when actions fail.",
      [
        "They slow down testers so sessions take longer.",
        "They guarantee backend APIs will never return an error.",
        "They replace the need for default button states.",
      ],
      "Communicate progress and provide a recovery path on failure",
    ],
    [
      "Why offer reduced-motion alternatives for prototype transitions?",
      "Some users prefer or require less motion, so core functionality must remain clear and usable without heavy animation.",
      [
        "Reduced motion removes all clickable links from a prototype.",
        "Animations are only supported on desktop browsers.",
        "Faster flashing transitions improve reading speed for everyone.",
      ],
      "Core functionality must stay usable for users needing less motion",
    ],
    [
      "Why document prototype limitations before stakeholder demos and handoff?",
      "It prevents stakeholders from confusing a front-end simulation with a fully built, secure product.",
      [
        "Prototypes already execute real backend authentication and SQL writes.",
        "Hiding limitations helps teams skip backend engineering.",
        "Limitations only matter if the prototype is drawn on paper.",
      ],
      "Prevents confusing a simulation with a functioning secure product",
    ],
  ],
  "user-research": [
    [
      "Why distinguish an assumption from a research finding?",
      "A finding is backed by collected evidence, whereas an assumption still needs investigation.",
      [
        "Assumptions are always more accurate than observing real users.",
        "Research findings are opinions guessed before talking to users.",
        "There is no practical difference between them in UX work.",
      ],
      "Finding requires evidence; assumption still needs investigation",
    ],
    [
      "What is qualitative user research?",
      "A research approach emphasizing observed user experience, meaning, context, and behavioral patterns.",
      [
        "Counting server uptime percentages without ever speaking to users.",
        "Collecting only anonymous click totals with no context.",
        "Testing how fast CSS files compile on a laptop.",
      ],
      "Emphasizes observed experience, meaning, context, and patterns",
    ],
    [
      "Why minimize personal data collected during user research?",
      "It reduces privacy exposure while keeping only the information truly needed for the design decision.",
      [
        "Collecting extra private details makes interviews faster.",
        "Participant consent is unnecessary when data is stored locally.",
        "Minimizing data means skipping all usability notes.",
      ],
      "Reduces privacy exposure by keeping only needed information",
    ],
    [
      "What is a leading question in a user interview?",
      "A question phrased in a way that implies or encourages a particular expected answer.",
      [
        "An open-ended question asking about a user's recent real experience.",
        "The very first welcome greeting at the start of an interview.",
        "A neutral task prompt that lets participants explore freely.",
      ],
      "Question that implies or encourages a particular answer",
    ],
    [
      "What is affinity mapping?",
      "Grouping raw research observations by meaningful similarity to identify recurring patterns and needs.",
      [
        "Drawing exact pixel spacing guides for a mobile button.",
        "Calculating the color contrast ratio between text and background.",
        "Exporting Figma frames into PDF print sheets.",
      ],
      "Grouping observations by similarity to identify patterns",
    ],
    [
      "Why retest a recommended design change after updating the interface?",
      "It verifies whether the change actually fixes the observed problem without creating new usability issues.",
      [
        "Once a designer edits a screen, it is guaranteed to be error-free.",
        "Retesting is only done when users had zero trouble originally.",
        "Usability testing should never be repeated across iterations.",
      ],
      "Checks that the fix solves the issue without causing new ones",
    ],
  ],
  "user-interface-design": [
    [
      "What is User Interface (UI) design?",
      "The design of visual interface elements and interactions through which users operate a product.",
      [
        "Writing SQL database backup schedules for cloud servers.",
        "Conducting market pricing surveys without designing screens.",
        "Configuring DNS records for a web domain.",
      ],
      "Design of interface elements and interactions users operate",
    ],
    [
      "Why should navigation clearly indicate the user's current active destination?",
      "It helps users immediately understand where they are and how to navigate to other areas.",
      [
        "Hiding active menu states encourages users to click randomly.",
        "Active states are only useful on desktop footer links.",
        "Navigation bars should look identical on every route with no highlight.",
      ],
      "Helps users understand where they are and how to navigate",
    ],
    [
      "Why avoid using a placeholder as the only label for a form field?",
      "The placeholder disappears as soon as the user starts typing and is often less accessible.",
      [
        "Browsers refuse to submit forms that contain visible labels.",
        "Placeholders automatically increase font contrast to 10:1.",
        "Visible labels prevent users from typing into input boxes.",
      ],
      "Placeholder disappears while typing and hurts accessibility",
    ],
    [
      "When is a data table especially useful in UI design?",
      "When users need to compare values across multiple records that share consistent columns.",
      [
        "When displaying a single hero marketing headline.",
        "When showing a full-screen decorative background photo.",
        "When replacing a simple single-button confirmation toast.",
      ],
      "Comparing values across records sharing consistent columns",
    ],
    [
      "Why distinguish loading, empty, and error states clearly in a UI?",
      "They represent different system conditions and require different user expectations and follow-up actions.",
      [
        "Showing a blank white screen works equally well for all three.",
        "Users should guess whether data is loading or broken.",
        "Error states and empty states should always show a spinner.",
      ],
      "Reflect different conditions needing different user expectations and actions",
    ],
    [
      "Why use a native semantic button element in implemented UIs?",
      "It communicates control purpose to assistive technologies and supports built-in keyboard interactions.",
      [
        "Semantic buttons cannot be styled with custom CSS colors.",
        "A generic div automatically handles Enter, Space, and focus rings.",
        "Semantic buttons only work with mouse clicks, never keyboards.",
      ],
      "Communicates control purpose and supports native keyboard interactions",
    ],
  ],
  "user-experience-design": [
    [
      "How does UX design differ from UI design?",
      "UX concerns the complete end-to-end experience; UI concerns the specific screens and controls people interact with.",
      [
        "UX is only about choosing colors; UI is only about writing code.",
        "UI and UX are completely unrelated and never overlap.",
        "UX only applies after a product has already been discontinued.",
      ],
      "UX is end-to-end experience; UI is controls and interface",
    ],
    [
      "Why avoid prescribing a specific solution inside a UX problem statement?",
      "It leaves room to investigate root user needs and compare stronger alternative solutions.",
      [
        "Picking the first feature idea immediately always yields the best UX.",
        "Problem statements should list exact CSS pixel dimensions.",
        "UX designers should never question initial feature requests.",
      ],
      "Leaves room to investigate and compare alternatives",
    ],
    [
      "What is a touchpoint in UX journey mapping?",
      "A specific moment of interaction between a user and a product or service.",
      [
        "A hardware touchscreen calibration setting on a tablet.",
        "A clickable hotspot that only works on desktop mice.",
        "A database table storing user passwords.",
      ],
      "Moment of interaction between a user and a service",
    ],
    [
      "Why provide immediate feedback during pending operations?",
      "It reassures users that their action is actively being processed rather than ignored or frozen.",
      [
        "Silence encourages users to click the submit button five times.",
        "Pending feedback automatically doubles network bandwidth.",
        "Users never notice delays longer than one second.",
      ],
      "Shows the action is being processed rather than ignored",
    ],
    [
      "What is task completion rate in UX evaluation?",
      "The fraction of attempted user tasks that meet a clearly defined success criterion.",
      [
        "The total number of screens inside a Figma prototype.",
        "The percentage of CSS rules using Flexbox.",
        "How many interviews a researcher conducts in one week.",
      ],
      "Fraction of attempted tasks meeting a defined success criterion",
    ],
    [
      "Why prioritize UX roadmap items by user impact and evidence?",
      "It focuses team effort on the problems that most affect reliable, successful product use.",
      [
        "Fixing cosmetic tweaks first always resolves major flow blockers.",
        "Personal guesses are more reliable than usability evidence.",
        "All minor and critical UX issues should receive equal priority.",
      ],
      "Focuses effort on problems affecting reliable user success",
    ],
  ],
  "adobe-photoshop": [
    [
      "What is a raster image in Adobe Photoshop?",
      "An image represented by a fixed rectangular grid of individual pixels.",
      [
        "Artwork described purely by mathematical Bézier curves with no pixels.",
        "A plain text stylesheet specifying web typography.",
        "An audio waveform saved as an MP3 track.",
      ],
      "Image represented by a grid of pixels",
    ],
    [
      "Why organize artwork across separate layers in Photoshop?",
      "Layers separate visual elements and allow targeted, reversible edits without damaging other parts.",
      [
        "Merging everything into one flat layer makes future edits easier.",
        "Photoshop only permits one text block per document without layers.",
        "Layers automatically convert raster images into SVG vectors.",
      ],
      "Separates content for targeted, reversible modifications",
    ],
    [
      "What is a layer mask in Adobe Photoshop?",
      "An editable visibility map where white reveals, black conceals, and gray creates partial transparency non-destructively.",
      [
        "An eraser tool that permanently deletes original pixels forever.",
        "A filter that converts every color photo to grayscale.",
        "A file export preset used only for GIF animations.",
      ],
      "Editable visibility map hiding or revealing parts of a layer",
    ],
    [
      "Why prefer adjustment layers over direct destructive color adjustments?",
      "They keep tonal and color edits fully editable while leaving the original source pixels intact.",
      [
        "Adjustment layers permanently overwrite the original photo pixels.",
        "Direct adjustments can always be modified weeks later after saving.",
        "Adjustment layers only work on empty blank canvases.",
      ],
      "Keeps tonal and color edits reversible with source pixels intact",
    ],
    [
      "What is a Smart Object in Photoshop?",
      "A layer container that preserves original source content for non-destructive scaling and editable filters.",
      [
        "A rasterized layer that loses sharpness every time you resize it.",
        "An automatic plugin that writes HTML and CSS code.",
        "A locked background layer that cannot be moved.",
      ],
      "Layer container preserving source content for non-destructive editing",
    ],
    [
      "What is effective PPI (Pixels Per Inch)?",
      "Pixel dimensions divided by the physical dimensions at the image's actual placed or printed size.",
      [
        "The number of adjustment layers stacked in a PSD file.",
        "The percentage of black ink used in a CMYK print.",
        "The file size of a PNG image measured in megabytes.",
      ],
      "Pixel dimensions divided by physical placed or printed size",
    ],
  ],
  "adobe-illustrator": [
    [
      "What is vector artwork in Adobe Illustrator?",
      "Artwork described by mathematical geometric paths and properties rather than a fixed pixel grid.",
      [
        "A photograph captured by a camera sensor as millions of pixels.",
        "A compressed JPEG banner that blurs when scaled larger.",
        "A video timeline composed of raster image frames.",
      ],
      "Geometric paths and properties rather than a fixed pixel grid",
    ],
    [
      "What do Bézier handles control on an Illustrator path?",
      "The direction and curvature of a curved path segment near its anchor point.",
      [
        "The document's print bleed width in millimeters.",
        "The total number of artboards in the .ai file.",
        "The file compression level when saving a PDF.",
      ],
      "Direction and curvature of a segment near its anchor point",
    ],
    [
      "What is a stroke in Adobe Illustrator?",
      "A visual outline applied along a vector path with configurable weight, caps, and joins.",
      [
        "The solid color filling only the inside interior of a closed shape.",
        "A raster brush blur effect applied to photographs.",
        "The invisible margin outside an artboard.",
      ],
      "Visual outline applied along a vector path",
    ],
    [
      "Why preserve live editable text in your master Illustrator document?",
      "It supports easy future copy revisions without losing editable typography.",
      [
        "Converting text to outlines makes fixing spelling typos faster.",
        "Illustrator cannot save .ai files that contain live fonts.",
        "Live text cannot have fill colors or tracking applied.",
      ],
      "Supports revisions and preserves editable typography",
    ],
    [
      "Why test custom vector icons at their actual small display size?",
      "Fine details and thin gaps that look clear when zoomed in can disappear or blur at real UI sizes.",
      [
        "Vector icons change their mathematical anchor count when zoomed out.",
        "Icons are always displayed at 1000px wide inside navigation bars.",
        "Testing at small size is only needed for raster photographs.",
      ],
      "Fine details and thin gaps may disappear at actual small display size",
    ],
    [
      "What is the main benefit of exporting web graphics as SVG?",
      "SVG represents clean, scalable vector geometry that stays crisp at any screen resolution.",
      [
        "SVG is the best format for large full-color DSLR photographs.",
        "SVG locks graphics to one fixed 72 PPI pixel grid.",
        "SVG files cannot be rendered in modern web browsers.",
      ],
      "Scalable vector geometry suitable for crisp interface graphics",
    ],
  ],
  canva: [
    [
      "Why choose a Canva canvas size based on the intended output?",
      "Target dimensions and viewing conditions determine proper layout proportions and export requirements.",
      [
        "One single square canvas automatically prints cleanly as an A4 poster and a widescreen slide.",
        "Canvas size has no effect on text readability or cropping.",
        "Canva exports every project at the exact same resolution regardless of canvas size.",
      ],
      "Dimensions and viewing conditions determine layout and export needs",
    ],
    [
      "Why use a consistent type scale in Canva designs?",
      "It establishes clear reading order and makes repeated campaign materials look visually coherent.",
      [
        "Using six unrelated decorative fonts improves poster scan speed.",
        "Making body text larger than the headline clarifies hierarchy.",
        "Consistent type scales prevent adding photos to a layout.",
      ],
      "Clear reading order and coherent repeated materials",
    ],
    [
      "Why adapt a Canva template to your actual content?",
      "A generic default template may not fit your real message length, audience, or viewing format.",
      [
        "Keeping stock Latin placeholder text makes posters look more authentic.",
        "Canva templates cannot have their text boxes resized or edited.",
        "Adapting templates breaks alignment guides.",
      ],
      "Generic layouts may not match actual information or audience",
    ],
    [
      "Why maintain a brand style guide (Brand Kit) in Canva?",
      "It keeps visual communication consistent and makes producing future materials faster and easier.",
      [
        "It forces every social post to use brand-new colors each week.",
        "It disables downloading designs as PDF Print files.",
        "It deletes previously created team folders.",
      ],
      "Keeps branding consistent and speeds up future production",
    ],
    [
      "Why label chart scales and units clearly in Canva infographics?",
      "Clear labels allow viewers to interpret data accurately without guessing what bar lengths represent.",
      [
        "Removing axis labels makes numbers look more impressive.",
        "Viewers can always guess exact percentages from unlabeled bars.",
        "Chart units are only needed in spreadsheets, never infographics.",
      ],
      "Enables accurate interpretation without guessing visual lengths",
    ],
    [
      "Why inspect an exported file after downloading from Canva?",
      "The exported format can alter cropping, transparency, text appearance, or resolution.",
      [
        "Exported PNG and Print PDF files are always pixel-identical to the editor preview.",
        "Canva automatically repairs cropped text after download.",
        "Inspecting exports is only necessary for audio files.",
      ],
      "Export format may change crop, transparency, text, or resolution",
    ],
  ],
  "design-systems": [
    [
      "What is a design system?",
      "A maintained set of reusable design foundations, tokens, components, patterns, and governance rules.",
      [
        "A single static PSD poster exported for one marketing event.",
        "A random folder of unorganized screenshots from competitor apps.",
        "A backend database migration script.",
      ],
      "Maintained set of reusable foundations, components, patterns, and rules",
    ],
    [
      "Why use semantic design tokens in a design system?",
      "They describe intended UI roles and allow consistent changes without redefining every component manually.",
      [
        "They hard-code raw hex colors directly inside every button file.",
        "They make supporting Light and Dark themes impossible.",
        "They replace the need for accessible contrast checks.",
      ],
      "Describe intended use and enable consistent system-wide updates",
    ],
    [
      "Why define a standardized spacing scale in a design system?",
      "It establishes repeatable visual relationships and reduces arbitrary layout inconsistencies.",
      [
        "It encourages every designer to pick random padding like 13px or 19px.",
        "It removes all margins between sections and cards.",
        "It only applies to printed PDF booklets.",
      ],
      "Establishes repeatable relationships and reduces arbitrary differences",
    ],
    [
      "What is component anatomy in a design system?",
      "The named structural parts (such as label, optional icon, padding, and focus ring) that make up a reusable component.",
      [
        "A list of server IP addresses hosting the frontend app.",
        "The chronological Git commit log of a repository.",
        "The biography of the designer who created the logo.",
      ],
      "Named parts that make up a reusable interface component",
    ],
    [
      "Why map design tokens directly from Figma to frontend code?",
      "It aligns design and implementation so visual system updates propagate consistently across both.",
      [
        "Developers should manually guess pixel colors from screenshots instead.",
        "Mapping tokens prevents engineers from using CSS custom properties.",
        "Design tokens only exist in Figma and have no code equivalent.",
      ],
      "Aligns design and code for consistent system updates",
    ],
    [
      "Why version a design system and test components inside real user flows?",
      "Versioning keeps updates traceable and safe to adopt, while real-flow testing catches issues missed in isolation.",
      [
        "Components tested in isolation can never fail when combined in real pages.",
        "Breaking changes should be pushed silently without release notes.",
        "Versioning prevents teams from ever adding new components.",
      ],
      "Traceable safe adoption and catches issues missed in isolation",
    ],
  ],

  // === 13. GAME DEVELOPMENT ===
  "game-design-fundamentals": [
    [
      "Why define design pillars at the start of a game project?",
      "They guide design decisions and keep the overall player experience coherent.",
      [
        "They replace all playtesting and level design work.",
        "They force every game to copy the exact same genre.",
        "They only describe the final marketing price of the game.",
      ],
      "Guides decisions and keeps the game experience coherent",
    ],
    [
      "What is a core gameplay loop?",
      "The repeated cycle of player actions, outcomes, and feedback that forms the main play experience.",
      [
        "A rendering crash that freezes the game window permanently.",
        "A list of credits displayed after finishing the final level.",
        "A server loop used only for downloading store patches.",
      ],
      "Repeated cycle of actions, outcomes, and feedback driving play",
    ],
    [
      "What is a greybox in level design?",
      "A simple playable layout built with basic blocks to evaluate space, navigation, and rules before final artwork.",
      [
        "A finished photorealistic cutscene rendered in 4K.",
        "A locked game box sold in retail stores.",
        "A grayscale audio mixer plugin.",
      ],
      "Simple playable layout used to test space and rules before final art",
    ],
    [
      "What does game balancing aim to achieve?",
      "A fair, engaging challenge with readable rules and appropriate progression.",
      [
        "Making every level impossible for new players to finish.",
        "Removing all difficulty changes from start to finish.",
        "Giving every single weapon identical stats and visuals.",
      ],
      "Fair engaging challenge with readable rules and progression",
    ],
    [
      "What is a resource sink in a game economy?",
      "A game action that consumes an earned resource, such as spending materials to build or upgrade.",
      [
        "A bug that infinitely duplicates gold coins on pickup.",
        "A tutorial popup explaining keyboard controls.",
        "A save file stored in local browser memory.",
      ],
      "Game action that consumes a resource",
    ],
    [
      "What is a vertical slice in game development?",
      "A small representative playable segment that demonstrates the complete end-to-end game experience.",
      [
        "Cutting a 3D character mesh in half vertically.",
        "An unplayable slide deck with no working gameplay.",
        "A full 60-hour game with all levels finished before testing.",
      ],
      "Small representative playable segment showing end-to-end gameplay",
    ],
  ],
  unity: [
    [
      "What is a GameObject in Unity?",
      "A scene object that contains attached Components defining its data and behavior.",
      [
        "A standalone C# compiler outside the Unity editor.",
        "An audio file that can never be placed in a scene.",
        "A license key stored in Unity Hub.",
      ],
      "Scene object containing components defining data and behavior",
    ],
    [
      "Why multiply a visual movement speed by Time.deltaTime in Unity?",
      "It converts a per-second speed into a frame-rate-independent per-frame change.",
      [
        "It forces the game to run twice as fast on 120 FPS monitors.",
        "It pauses all animations inside the scene.",
        "It disables collision detection on Rigidbodies.",
      ],
      "Converts per-second speed into a per-frame change",
    ],
    [
      "How is a Trigger collider different from a solid collider in Unity?",
      "It signals overlapping bodies via events without applying a solid physical blocking response.",
      [
        "Triggers push colliding objects backward with double force.",
        "Solid colliders can never detect collisions in C# scripts.",
        "Triggers only work on 3D cameras and lights.",
      ],
      "Signals overlaps without applying a solid blocking response",
    ],
    [
      "Why restore Time.timeScale to 1 before restarting a paused Unity scene?",
      "Otherwise the newly loaded scene may inherit the paused time scale and remain frozen.",
      [
        "Reloading a scene automatically deletes all scripts if timeScale is 1.",
        "Time.timeScale only affects audio volume, never gameplay.",
        "Unity refuses to compile when Time.timeScale equals 1.",
      ],
      "Prevents the restarted scene from inheriting a paused time scale",
    ],
    [
      "Why use ScriptableObjects for game configuration in Unity?",
      "They allow multiple components to reference reusable serialized data assets cleanly.",
      [
        "They replace the need for C# scripts entirely.",
        "They automatically generate 3D models from text.",
        "They can only hold temporary data deleted on every frame.",
      ],
      "Reusable serialized data assets referenced across components",
    ],
    [
      "Why test a standalone Unity build in addition to Editor Play Mode?",
      "Build settings, input handling, included assets, and platform behavior can differ outside the editor.",
      [
        "Editor Play Mode always runs identically to Android and Windows builds.",
        "Standalone builds skip running MonoBehaviour Start methods.",
        "Testing standalone builds is only required for 2D menus.",
      ],
      "Build settings, input, assets, and platform behavior can differ from editor",
    ],
  ],
  "unreal-engine": [
    [
      "What is an Actor in Unreal Engine?",
      "Any object that can be placed directly or dynamically spawned inside a level.",
      [
        "Only a playable human character with skeletal animations.",
        "A static PNG texture saved outside the project folder.",
        "A compiler flag used when packaging C++ headers.",
      ],
      "Object that can be placed or spawned in a level",
    ],
    [
      "What is a Blueprint variable in Unreal Engine?",
      "Named, typed data stored by a Blueprint object to hold state.",
      [
        "A visual lighting preset applied to sky spheres.",
        "An uneditable read-only folder inside Content Browser.",
        "A hardware GPU driver version number.",
      ],
      "Named typed data stored by a Blueprint object",
    ],
    [
      "Why use Enhanced Input Actions instead of hard-coding physical keys?",
      "Input Actions express player intent independently of a specific physical key or controller device.",
      [
        "Input Actions restrict players to mouse-only controls.",
        "Hard-coding keys automatically supports every gamepad layout.",
        "Enhanced Input removes the need for PlayerController.",
      ],
      "Expresses player intent independently of specific keys or devices",
    ],
    [
      "What is a Material Instance in Unreal Engine?",
      "A reusable parameterized variation of a parent Material without duplicating the full graph.",
      [
        "A copy of the entire game level saved to a new map.",
        "A physics rigid body attached to static terrain.",
        "A compiled C++ plugin for network replication.",
      ],
      "Reusable parameterized version of a parent material",
    ],
    [
      "Why use a Blueprint Interface for world interactions?",
      "Different Actor classes can respond to the same shared interaction contract without tight coupling.",
      [
        "Interfaces allow only one Actor type in the whole game to interact.",
        "Interfaces disable collision overlap events completely.",
        "Interfaces replace all Static Meshes with wireframes.",
      ],
      "Different Actor classes respond to the same interaction contract",
    ],
    [
      "What does a NavMesh represent in Unreal Engine?",
      "Walkable navigation regions used by AI agents to calculate routes around obstacles.",
      [
        "The wireframe outline of a UI health bar widget.",
        "A mesh used exclusively for skybox cloud rendering.",
        "A database table storing multiplayer scores.",
      ],
      "Walkable navigation regions used to calculate paths",
    ],
  ],
  godot: [
    [
      "What is a Scene in Godot?",
      "A reusable saved hierarchy of Nodes that can be nested or instantiated anywhere.",
      [
        "A flat background image that cannot have child nodes.",
        "A global setting that applies only to export templates.",
        "A text file listing GDScript keyboard shortcuts.",
      ],
      "Reusable saved hierarchy of nodes",
    ],
    [
      "What does the @export annotation do in GDScript?",
      "It exposes a script property in the Godot Editor Inspector for easy configuration.",
      [
        "It immediately compiles and uploads the game to Steam.",
        "It deletes the variable when the scene runs.",
        "It converts GDScript code into C++ headers automatically.",
      ],
      "Exposes a property in the editor Inspector",
    ],
    [
      "Why should you NOT multiply velocity by delta before calling move_and_slide() in Godot 4?",
      "Because move_and_slide() already incorporates the physics timestep internally.",
      [
        "Because Godot 4 has no delta parameter in _physics_process.",
        "Because multiplying by delta makes characters teleport off-screen.",
        "Because move_and_slide() only rotates sprites without moving them.",
      ],
      "move_and_slide already incorporates the physics timestep",
    ],
    [
      "Why use Signals in Godot?",
      "They decouple the producer of an event from the nodes that respond to it.",
      [
        "They force every child node to hard-code deep parent paths.",
        "They disable collision shapes on Area2D nodes.",
        "They only work for playing background music files.",
      ],
      "Decouple event producer from responding nodes",
    ],
    [
      "What is a PackedScene in Godot?",
      "A resource containing a saved scene tree that can be instantiated dynamically at runtime.",
      [
        "A compressed ZIP archive of final Windows executables.",
        "A shader file used only for 3D reflections.",
        "A read-only debugger log saved after a crash.",
      ],
      "Resource that can instantiate a saved scene tree",
    ],
    [
      "Why use Container nodes when building a Godot HUD?",
      "They arrange and adapt UI controls consistently as viewport dimensions and text lengths change.",
      [
        "Containers lock every button to rigid immovable pixel coordinates.",
        "Containers hide all labels whenever the window resizes.",
        "Containers replace the need for CanvasLayer entirely.",
      ],
      "Arrange HUD controls consistently as viewport and text sizes change",
    ],
  ],
  "c-sharp-for-game-development": [
    [
      "Why cast an integer counter like collected to float before dividing by total in C#?",
      "It avoids truncating the decimal fraction through integer division.",
      [
        "C# does not allow dividing two integers.",
        "Casting to float converts the result into a string.",
        "Integer division always rounds up to the nearest hundred.",
      ],
      "Avoids truncating the fraction through integer division",
    ],
    [
      "What is encapsulation in C# game programming?",
      "Protecting internal state behind a controlled interface so gameplay invariants remain valid.",
      [
        "Making every class field public so any script can overwrite it freely.",
        "Putting the entire game inside one single 5,000-line method.",
        "Deleting private methods before compiling a release build.",
      ],
      "Protecting state behind a controlled interface",
    ],
    [
      "Why use HashSet<T> for storing unique collected item IDs in C#?",
      "It records unique IDs efficiently and rejects repeated duplicate additions.",
      [
        "It stores duplicate IDs in sorted alphabetical order.",
        "It automatically renders 3D icons for each item.",
        "It can only store up to 10 integers at a time.",
      ],
      "Records unique IDs and rejects repeated additions",
    ],
    [
      "Why use an enum for game mode states (such as Playing, Paused, Complete)?",
      "It names mutually exclusive states clearly and prevents contradictory boolean flags.",
      [
        "Enums allow a game to be Paused and Playing at the exact same moment.",
        "Enums automatically draw the pause menu UI on screen.",
        "C# does not support switch statements without enums.",
      ],
      "Names mutually exclusive states and makes transitions clear",
    ],
    [
      "Why unsubscribe from long-lived C# events when a listener object is destroyed?",
      "Otherwise the publisher can retain references to destroyed listeners or invoke stale callbacks.",
      [
        "Unsubscribing deletes the publisher object from the scene.",
        "C# events stop firing for all other listeners unless everyone unsubscribes.",
        "Events can only ever be triggered once per application run.",
      ],
      "Prevents publisher retaining references or calling destroyed listeners",
    ],
    [
      "What is delta time in a C# game loop?",
      "The elapsed time between consecutive update steps, usually expressed in seconds.",
      [
        "The total number of hours a player has owned the game.",
        "The fixed screen resolution width divided by height.",
        "The memory size of the garbage collector heap.",
      ],
      "Elapsed time between update steps in seconds",
    ],
  ],
  "c-plus-plus-for-game-development": [
    [
      "Why initialize variables explicitly in C++ game code?",
      "Uninitialized variables can hold indeterminate values causing incorrect results or undefined behavior.",
      [
        "C++ automatically sets every local stack integer to 100.",
        "Uninitialized variables make frame rates faster.",
        "Only string variables can ever be initialized in C++.",
      ],
      "Uninitialized values cause incorrect results or undefined behavior",
    ],
    [
      "What does int& indicate in a C++ function parameter?",
      "It is a reference to an existing int variable, allowing the function to modify it directly.",
      [
        "It creates a read-only copy that can never affect the caller.",
        "It allocates a new heap array of integers.",
        "It converts the integer into a floating-point vector.",
      ],
      "Reference to an existing int allowing direct modification",
    ],
    [
      "Why use std::unordered_set for unique entity IDs in C++?",
      "It enforces unique keys and provides expected constant-time lookup.",
      [
        "It allows storing unlimited duplicate copies of the same ID.",
        "It sorts every element slowly on every single frame.",
        "It automatically renders meshes on the GPU.",
      ],
      "Enforces unique keys with expected constant-time lookup",
    ],
    [
      "What is RAII (Resource Acquisition Is Initialization) in C++?",
      "Managing resource acquisition and automatic release safely through object lifetime.",
      [
        "Calling raw malloc and forgetting to call free until exit.",
        "Disabling constructors and destructors on all game classes.",
        "A graphics API for ray-traced lighting reflections.",
      ],
      "Managing resource acquisition and release through object lifetime",
    ],
    [
      "Why use std::chrono::steady_clock for measuring elapsed frame time?",
      "It is monotonic and suitable for measuring intervals without jumping backward on system clock updates.",
      [
        "It formats calendar dates into local time zone strings.",
        "It pauses the CPU whenever the player opens a menu.",
        "It only counts whole minutes rather than milliseconds.",
      ],
      "Monotonic clock suitable for measuring intervals reliably",
    ],
    [
      "Why compare squared distances in C++ collision or proximity checks?",
      "It preserves the exact distance comparison without computing an expensive square root.",
      [
        "Square roots cannot be calculated on floating-point numbers in C++.",
        "Squared distances automatically detect 3D mesh textures.",
        "Comparing squared distances skips checking the Y and Z axes.",
      ],
      "Preserves distance comparison without computing a square root",
    ],
  ],
  "2d-game-development": [
    [
      "What is local space in 2D game development?",
      "Coordinates measured relative to an object's parent transform rather than the global world origin.",
      [
        "The free hard drive space left on a player's computer.",
        "The fixed screen resolution of the user's monitor.",
        "A collision layer reserved exclusively for UI buttons.",
      ],
      "Coordinates measured relative to an object's parent transform",
    ],
    [
      "Why normalize diagonal movement input vectors in a 2D game?",
      "It prevents diagonal movement from exceeding the character's maximum intended speed.",
      [
        "It stops the character from moving diagonally at all.",
        "It doubles movement speed whenever two keys are pressed.",
        "It flips horizontal sprite animations upside down.",
      ],
      "Prevents diagonal movement from exceeding maximum speed",
    ],
    [
      "What is an AABB in 2D collision detection?",
      "An axis-aligned bounding box represented by extents along the X and Y axes.",
      [
        "An animated audio background buffer for looping music.",
        "A rotating arbitrary polygon with 64 vertices.",
        "A pixel-art color palette restricted to four shades.",
      ],
      "Axis-aligned bounding box represented by axis extents",
    ],
    [
      "Why separate decorative 2D tiles from solid collision tiles?",
      "Visual art changes will not accidentally create or remove gameplay obstacles.",
      [
        "Decorative tiles cannot be rendered on screen if separated.",
        "Collision layers require high-resolution photography.",
        "Separating layers prevents players from seeing the floor.",
      ],
      "Visual changes will not accidentally alter gameplay obstacles",
    ],
    [
      "Why clamp a 2D camera to level boundaries?",
      "It prevents the camera from showing unintended empty space beyond the playable map.",
      [
        "It locks the camera permanently so it can never follow the player.",
        "It zooms the sprite sheet to 10x scale automatically.",
        "It disables parallax scrolling layers.",
      ],
      "Prevents seeing unintended space beyond the playable map",
    ],
    [
      "What is a texture atlas in 2D game development?",
      "A single combined texture containing multiple sprites so the renderer can reuse texture data efficiently.",
      [
        "A world map image shown only on the pause screen.",
        "A C# list holding audio sound effects.",
        "A physics shape used for circular jump pads.",
      ],
      "Single texture holding multiple images for efficient rendering",
    ],
  ],
  "3d-game-development": [
    [
      "Why define consistent coordinate conventions early in a 3D game project?",
      "Consistent axis directions and scale units prevent inverted movement, broken rotations, and mismatched asset sizes.",
      [
        "All 3D tools and engines automatically use identical axis handedness.",
        "Coordinate conventions only affect 2D UI menus.",
        "Units have no impact on camera clipping or physics gravity.",
      ],
      "Consistent axes and units prevent wrong movement, rotation, and scale",
    ],
    [
      "What is a UV map on a 3D mesh?",
      "2D coordinates that map a 3D mesh surface onto exact locations in a texture image.",
      [
        "An ultraviolet lighting filter applied in post-processing.",
        "A top-down minimap showing enemy spawn locations.",
        "A list of bone hierarchy names inside an armature.",
      ],
      "2D coordinates associating mesh surface with texture locations",
    ],
    [
      "What does Field of View (FOV) control on a 3D perspective camera?",
      "The angular extent of the 3D scene visible to the camera.",
      [
        "The total triangle count stored inside a static mesh.",
        "The maximum speed an AI agent can run along a NavMesh.",
        "The resolution of baked shadow maps in pixels.",
      ],
      "Angular extent of the scene visible to a camera",
    ],
    [
      "Why flatten a camera's forward direction onto the horizontal plane for 3D ground movement?",
      "It prevents camera pitch from introducing unwanted upward or downward walking motion.",
      [
        "It disables looking up and down with the mouse.",
        "It turns a 3D perspective camera into a 2D sprite.",
        "It removes gravity from the character controller.",
      ],
      "Prevents camera pitch from causing unwanted vertical movement",
    ],
    [
      "Why greybox a 3D level before producing final detailed artwork?",
      "Layout, scale, sightlines, and navigation can be iterated cheaply before expensive art production.",
      [
        "Final 3D models cannot be placed inside an engine after greyboxing.",
        "Greyboxing automatically bakes PBR textures and normal maps.",
        "Greyboxing eliminates the need for collision testing.",
      ],
      "Layout, scale, and navigation can be refined cheaply before final art",
    ],
    [
      "What is LOD (Level of Detail) in 3D game optimization?",
      "Switching mesh representations based on distance or criteria to reduce rendering cost.",
      [
        "Increasing polygon counts on distant background rocks.",
        "Deleting all lights whenever the player moves backward.",
        "Loading every level texture into RAM before the title screen.",
      ],
      "Changing mesh detail by distance to reduce rendering cost",
    ],
  ],
  blender: [
    [
      "What is the difference between Object Mode and Edit Mode in Blender?",
      "Object Mode transforms whole objects; Edit Mode modifies their underlying vertices, edges, and faces.",
      [
        "Object Mode can only edit text; Edit Mode can only render videos.",
        "Edit Mode deletes all modifiers automatically when entered.",
        "There is no difference between Object Mode and Edit Mode.",
      ],
      "Object Mode changes whole objects; Edit Mode edits underlying geometry",
    ],
    [
      "Why inspect surface normals on a Blender mesh?",
      "Incorrectly oriented normals can cause dark shading glitches or invisible backfaces in game engines.",
      [
        "Normals determine the file name when exporting to glTF.",
        "Flipped normals double the UV texture resolution.",
        "Normals only affect audio playback in the timeline.",
      ],
      "Incorrect surface orientation causes shading or visibility issues",
    ],
    [
      "Why use Modifiers (such as Mirror, Bevel, and Array) in Blender?",
      "They apply editable, repeatable geometry transformations without permanently altering the base mesh.",
      [
        "Modifiers permanently bake every vertex immediately when added.",
        "Modifiers only work in Cycles and never appear in the viewport.",
        "Modifiers disable UV unwrapping on all objects.",
      ],
      "Editable repeatable geometry changes without permanently modifying source mesh",
    ],
    [
      "What is a UV seam in Blender?",
      "A marked mesh edge used as a cut line when flattening a 3D surface into 2D UV islands.",
      [
        "A visible black outline drawn permanently on every render.",
        "A bone constraint used to lock a character's elbow.",
        "A light source placed behind a studio backdrop.",
      ],
      "Edge used as a cut when flattening a mesh into UV islands",
    ],
    [
      "What does the Roughness parameter control in a PBR material?",
      "The spread and sharpness of specular light reflections across the surface.",
      [
        "The total number of polygons subdivided on the mesh.",
        "The playback frame rate of a keyframe animation.",
        "The camera focal length in millimeters.",
      ],
      "Spread and sharpness of specular reflections",
    ],
    [
      "Why validate exported glTF/FBX assets directly inside the target game engine?",
      "Export and import pipelines can alter coordinate axes, scale units, materials, and animation behavior.",
      [
        "Every game engine renders Blender shaders identically without checking.",
        "glTF exports automatically write C# gameplay scripts for the asset.",
        "Validating in-engine is only necessary for 2D PNG icons.",
      ],
      "Export/import can change axes, units, materials, and animations",
    ],
  ],
  "game-animation": [
    [
      "What is timing in game animation?",
      "The duration and placement of pose changes over time that establish weight and responsiveness.",
      [
        "The wall-clock time of day when an animator saves a file.",
        "The CPU clock speed required to launch a game engine.",
        "The audio bitrate of a WAV sound effect.",
      ],
      "Duration and placement of changes over time",
    ],
    [
      "Why keep sprite pivots consistent across frames of a 2D animation?",
      "Consistent pivots prevent image-origin shifts from causing unwanted positional jitter.",
      [
        "Changing pivots randomly makes jump arcs smoother.",
        "Pivots only affect 3D lighting, never 2D sprites.",
        "Consistent pivots compress PNG files to zero bytes.",
      ],
      "Prevents origin shifts from causing positional jitter",
    ],
    [
      "What is interpolation in keyframe animation?",
      "Computing smooth intermediate property values between known keyframes.",
      [
        "Deleting every frame except the very first pose.",
        "Exporting a 3D rig into a static non-moving OBJ mesh.",
        "Drawing pixel outlines manually over a photograph.",
      ],
      "Computing intermediate values between keyframes",
    ],
    [
      "What is skinning in 3D character animation?",
      "Associating mesh vertices with skeleton bones so the mesh deforms smoothly with bone transforms.",
      [
        "Changing only the color of a UI button border.",
        "Applying a blurred background skybox behind the level.",
        "Flattening a 3D mesh into a single 2D billboard.",
      ],
      "Associating mesh vertices with skeleton bones for deformation",
    ],
    [
      "What is root motion in game animation?",
      "World movement extracted from an animation clip's root transform and applied directly to the character.",
      [
        "Moving camera UI panels from the root folder.",
        "Keeping a character completely frozen in place while idle.",
        "An error caused by missing bone weights on hands.",
      ],
      "Movement extracted from the animation root transform applied to character",
    ],
    [
      "What does Inverse Kinematics (IK) solve?",
      "The joint configurations along a bone chain needed to bring an end effector toward a desired target.",
      [
        "The network latency between multiplayer clients.",
        "The triangle count reduction for distant LOD meshes.",
        "The frame-rate cap on mobile GPU displays.",
      ],
      "Joint configurations bringing an end effector toward a target",
    ],
  ],
  "game-physics": [
    [
      "What is velocity in game physics?",
      "The vector rate of change of an object's position over time.",
      [
        "The total mass of a static floor collider in kilograms.",
        "The static bounce coefficient stored in a physics material.",
        "The brightness of a directional spotlight.",
      ],
      "Vector rate of change of position",
    ],
    [
      "Why use smaller fixed timesteps for numerical physics integration?",
      "They reduce integration error and improve collision detection accuracy for fast objects.",
      [
        "Larger uneven timesteps always prevent fast bullets from tunneling.",
        "Small timesteps disable gravity and friction completely.",
        "Timestep size has no effect on simulation stability.",
      ],
      "Reduces integration error and improves collision accuracy",
    ],
    [
      "What does a collider represent in a physics engine?",
      "The geometric shape used by the physics system when testing contact or overlap.",
      [
        "The high-resolution PBR material painted on a visual mesh.",
        "A script that plays looping background music.",
        "The score counter displayed in the top-left HUD.",
      ],
      "Shape used by physics system to test contact or overlap",
    ],
    [
      "What is broad-phase collision detection?",
      "A fast candidate-filtering stage that skips detailed collision tests for obviously separated objects.",
      [
        "Checking every triangle of every mesh against every other mesh every frame.",
        "Increasing collider radius by 10x after impact.",
        "Rendering glowing wireframe outlines on all floors.",
      ],
      "Fast filtering stage skipping detailed tests for separated objects",
    ],
    [
      "How does an impulse differ from a continuous force?",
      "Impulse is accumulated force over time producing an instant change in momentum, ideal for jumps or impacts.",
      [
        "Impulse only applies to immovable static walls.",
        "Force changes position instantaneously without velocity.",
        "Impulse and mass are measured in pixels per second.",
      ],
      "Accumulated force over time causing an instant momentum change",
    ],
    [
      "Why interpolate rendered object states between fixed physics updates?",
      "It smooths visual motion across variable display refresh rates without altering underlying physics rules.",
      [
        "It speeds up physics gravity on 144Hz monitors.",
        "It skips rendering every second frame to save GPU power.",
        "It removes the need for collision layers.",
      ],
      "Smooths visual motion between fixed physics updates",
    ],
  ],
  "game-testing-and-publishing": [
    [
      "What is regression testing in game QA?",
      "Rerunning tests after a change to confirm previously working gameplay and features still work.",
      [
        "Deleting old test cases whenever a new level is added.",
        "Lowering texture resolution to speed up build times.",
        "Launching a game publicly before checking if it boots.",
      ],
      "Rerunning tests after changes to confirm existing behavior still works",
    ],
    [
      "Why test boundary values (such as zero health, max inventory, or map edges) in game QA?",
      "Defects frequently appear at minimum, maximum, or state-transition values.",
      [
        "Players only ever interact with middle average values.",
        "Boundary values never trigger logic errors in game code.",
        "Testing boundaries replaces crash and performance testing.",
      ],
      "Errors often appear at minimum, maximum, or transition values",
    ],
    [
      "What makes a game bug report reproducible?",
      "Specific environment conditions and exact steps that reliably lead another tester to the same observable issue.",
      [
        "A vague one-word note saying 'broken' with no steps.",
        "Guessing which C# line failed without recording what happened.",
        "Omitting the build version and device specs completely.",
      ],
      "Specific conditions and steps leading another tester to the same issue",
    ],
    [
      "Why report frame time and slow frame spikes instead of only average FPS?",
      "Frame time reveals responsiveness hitches and micro-stutter that average FPS can obscure.",
      [
        "Average FPS always highlights every single 200ms freeze.",
        "Frame time is only relevant for text-only console games.",
        "Higher frame times in milliseconds always mean smoother gameplay.",
      ],
      "Reveals responsiveness and stutter obscured by averages",
    ],
    [
      "Why attach a build version number to every QA test report?",
      "It keeps defects and test outcomes traceable to the exact game build evaluated.",
      [
        "Version numbers automatically fix reported collision bugs.",
        "All builds across months behave identically so versions are optional.",
        "Version numbers are only needed for multiplayer chat messages.",
      ],
      "Makes defects and results traceable to the exact build evaluated",
    ],
    [
      "Why retain a previous verified build when publishing a new game release?",
      "It supports fast root-cause comparison and recovery rollback if the new release ships a serious defect.",
      [
        "Old verified builds should be deleted immediately to prevent backups.",
        "New updates are guaranteed never to introduce platform regressions.",
        "Keeping a previous build blocks uploading patch notes.",
      ],
      "Supports investigation and recovery if a new release has a serious defect",
    ],
  ],

  // === 14. DIGITAL MARKETING ===
  "digital-marketing-fundamentals": [
    [
      "What is an owned channel in digital marketing?",
      "A communication channel directly controlled by the organization, such as its own website or blog.",
      [
        "A paid social media ad placement rented only while spending budget.",
        "An unpaid news mention published by an independent journalist.",
        "A competitor's landing page found on search engines.",
      ],
      "Communication channel controlled by the organization such as its website",
    ],
    [
      "What makes a value proposition credible?",
      "It links a relevant audience benefit to accurate, verifiable supporting evidence.",
      [
        "Using exaggerated promises with zero proof or real details.",
        "Listing internal company org charts instead of customer outcomes.",
        "Copying a competitor's slogan word for word.",
      ],
      "Links a relevant benefit to accurate supporting evidence",
    ],
    [
      "Why map a customer journey across stages?",
      "It makes user goals, questions, and friction barriers clearly visible at every stage.",
      [
        "It replaces the need for analytics or ethical campaign reviews.",
        "It guarantees every visitor converts on their very first click.",
        "It focuses only on paid ads while ignoring onboarding and retention.",
      ],
      "Makes user goals and barriers visible across stages",
    ],
    [
      "What is CTR (Click-Through Rate)?",
      "Clicks divided by impressions, multiplied by 100 to express a percentage.",
      [
        "Total revenue divided by total advertising impressions.",
        "Impressions divided by total website visitors.",
        "Total ad budget divided by the number of days in a month.",
      ],
      "Clicks divided by impressions multiplied by 100",
    ],
    [
      "What is brand positioning in digital marketing?",
      "The intended association and differentiation of a brand in an audience's mind relative to alternatives.",
      [
        "The pixel coordinates of a logo inside a website header.",
        "Choosing only the cheapest possible price for every product.",
        "Uploading identical copy across every social network.",
      ],
      "Intended association and differentiation in an audience's mind",
    ],
    [
      "Why distinguish causation from attribution in marketing measurement?",
      "Recorded attribution credit may reflect correlation or model rules rather than a true causal effect.",
      [
        "Last-click attribution always proves 100% causal impact.",
        "Correlation and causation mean the exact same thing in analytics.",
        "Attribution models ignore time windows and channel interactions.",
      ],
      "Recorded credit may reflect correlation or rules rather than causation",
    ],
  ],
  "search-engine-optimization-seo": [
    [
      "What is indexing in search engines?",
      "The process of storing and organizing discovered page information for possible retrieval in search results.",
      [
        "Paying an ad network to pin a link at the top of search results.",
        "Deleting unused CSS files from a web server.",
        "Counting the number of likes on a social media post.",
      ],
      "Storing and organizing content information for search retrieval",
    ],
    [
      "What is search intent in SEO?",
      "The underlying information, answer, or task a searcher actually wants to accomplish.",
      [
        "The exact font family displayed on the search results page.",
        "Repeating the same keyword 50 times in hidden white text.",
        "The server IP address hosting a website.",
      ],
      "Underlying information or task a searcher wants to accomplish",
    ],
    [
      "What is a canonical URL?",
      "A preferred representative URL declared when duplicate or very similar pages exist.",
      [
        "A broken 404 link removed from a navigation menu.",
        "A shortened redirect link created only for print flyers.",
        "A private admin login page hidden behind a password.",
      ],
      "Preferred representative URL for duplicate or similar pages",
    ],
    [
      "What does an XML sitemap do for SEO?",
      "It lists important URLs in a structured file to help search engines discover site content.",
      [
        "It replaces HTTPS encryption and authentication on the server.",
        "It guarantees #1 organic ranking for every listed page immediately.",
        "It blocks search crawlers from indexing the homepage.",
      ],
      "Lists URLs to help search engines discover important content",
    ],
    [
      "What does CLS (Cumulative Layout Shift) measure in Core Web Vitals?",
      "Unexpected visual layout movement occurring during a page's lifecycle.",
      [
        "The total number of internal links on a blog post.",
        "How many megabytes of CSS rules a site downloads.",
        "The total impressions recorded in Search Console.",
      ],
      "Unexpected layout movement during a page's lifecycle",
    ],
    [
      "Why must JSON-LD structured data match visible page content?",
      "Structured data should accurately represent the real page rather than making unsupported claims to search systems.",
      [
        "Search engines ignore visible page content whenever JSON-LD exists.",
        "Structured data automatically writes missing paragraphs on the page.",
        "Mismatched markup boosts organic rankings faster.",
      ],
      "Accurately represents actual visible page content without unsupported claims",
    ],
  ],
  "social-media-marketing": [
    [
      "Why choose a social media format based on communication purpose?",
      "Different formats (carousels, short videos, threads, links) communicate different amounts and kinds of information.",
      [
        "Every social platform performs best with the exact same vertical video file.",
        "Format choices have no impact on viewer comprehension or retention.",
        "Text-only posts always outperform visual formats on every network.",
      ],
      "Different formats communicate different amounts and kinds of information",
    ],
    [
      "What is a content pillar in social media marketing?",
      "A recurring core topic or theme that keeps a brand's editorial communication coherent.",
      [
        "A single paid boost run once a year during a holiday sale.",
        "An automated bot that comments on random accounts.",
        "A vertical banner image placed in a website sidebar.",
      ],
      "Recurring topic or theme organizing editorial communication",
    ],
    [
      "What is a Call to Action (CTA) in a social post?",
      "A clearly stated, relevant invitation guiding the reader toward an optional next step.",
      [
        "A mandatory popup locking the viewer out of their account.",
        "A random list of 40 unrelated hashtags at the bottom of a caption.",
        "A deceptive fake countdown timer.",
      ],
      "Clearly stated invitation to a relevant next action",
    ],
    [
      "Why maintain a social editorial content calendar?",
      "It coordinates useful planned topics, review steps, publishing schedules, and team production capacity.",
      [
        "It prevents teams from ever replying to community comments.",
        "It forces posting identical unedited drafts across every channel.",
        "It replaces the need to check engagement metrics.",
      ],
      "Coordinates useful content, review, and production capacity",
    ],
    [
      "Why specify the denominator when reporting social engagement rate?",
      "Different denominators (reach, impressions, or followers) produce very different rates, so comparisons require consistent definitions.",
      [
        "All social networks automatically compute engagement rate identically.",
        "Denominators have no effect on percentage comparisons.",
        "Engagement rate is always calculated by dividing likes by ad spend.",
      ],
      "Different denominators give different rates so consistent definitions matter",
    ],
    [
      "What is the difference between an observation and a hypothesis in social analytics?",
      "An observation records what was actually measured; a hypothesis proposes a testable explanation for why it happened.",
      [
        "An observation is a guess; a hypothesis is a guaranteed fact.",
        "They mean the exact same thing in campaign reports.",
        "Observations can only be made before publishing a post.",
      ],
      "Observation records measured data; hypothesis proposes a possible explanation",
    ],
  ],
  "content-writing": [
    [
      "Why write a content brief before drafting an article?",
      "It defines the target audience, clear purpose, and scope so the finished piece stays genuinely useful.",
      [
        "It replaces the need to edit or fact-check the final draft.",
        "It increases word count automatically with filler paragraphs.",
        "It removes headings and examples from the article.",
      ],
      "Defines audience, purpose, and scope so the article stays useful",
    ],
    [
      "Why verify factual claims against primary sources before drafting?",
      "It reduces misinformation and lets readers distinguish solid evidence from speculation.",
      [
        "Unverified rumors always generate better long-term reader trust.",
        "Fact-checking is only necessary for printed legal contracts.",
        "Verifying claims eliminates the need for clear headlines.",
      ],
      "Reduces misinformation and separates evidence from speculation",
    ],
    [
      "What is an article outline?",
      "A planned sequence of headings and sections that organizes the piece's ideas logically before writing.",
      [
        "A decorative CSS border drawn around a blog post.",
        "The final spell-check pass run right before publishing.",
        "A list of affiliate links placed at the footer.",
      ],
      "Planned sequence of sections organizing ideas",
    ],
    [
      "Why use descriptive anchor text for web links instead of vague 'click here'?",
      "Descriptive link text tells readers and screen readers the destination clearly even out of surrounding context.",
      [
        "Browsers refuse to open hyperlinks labeled with real page titles.",
        "Vague 'click here' links are more accessible to screen readers.",
        "Descriptive links disable CSS hover states.",
      ],
      "Helps readers understand the link destination even out of context",
    ],
    [
      "What is the difference between a feature and a benefit in copywriting?",
      "A feature describes what the product provides; a benefit explains how that helps the reader.",
      [
        "A feature is the price; a benefit is the company logo.",
        "Features and benefits mean the exact same thing.",
        "Benefits only describe technical hardware specifications.",
      ],
      "Feature describes what is provided; benefit explains how it helps the reader",
    ],
    [
      "Why separate substantive editing from final proofreading?",
      "They tackle different quality layers: editing improves purpose, structure, and clarity, while proofreading catches surface typos.",
      [
        "Proofreading rewrites the entire outline from scratch.",
        "Editing only checks commas and spelling mistakes.",
        "Doing neither produces clearer technical tutorials.",
      ],
      "Editing improves meaning and structure; proofreading checks surface details",
    ],
  ],
  "content-marketing": [
    [
      "What distinguishes content marketing from pure advertising?",
      "It consistently provides useful, relevant resources that serve audience questions rather than relying only on promotion.",
      [
        "It only runs short-term paid banners with zero educational value.",
        "It avoids measuring organic traffic or audience engagement.",
        "It publishes unedited sales brochures on every page.",
      ],
      "Provides useful relevant resources consistently rather than promotion alone",
    ],
    [
      "Why map content resources to audience journey stages?",
      "It delivers the right depth of helpful information at the moment readers need it (discovery, evaluation, or action).",
      [
        "Beginners and experts always ask the exact same questions.",
        "Mapping journey stages reduces the total number of useful guides.",
        "Journey stages apply only to paid television commercials.",
      ],
      "Provides relevant information when readers need it",
    ],
    [
      "What is a topic cluster in content architecture?",
      "A structured group of connected supporting resources linked around a central hub page covering one subject.",
      [
        "A single unlinked PDF stored privately on a desktop.",
        "Posting unrelated news articles on random dates.",
        "A folder containing raw unedited video files.",
      ],
      "Group of connected resources covering related aspects of a subject",
    ],
    [
      "Why review content carefully when repurposing it into a shorter format?",
      "Shorter summaries can accidentally drop important context, assumptions, or supporting evidence.",
      [
        "Repurposed clips always retain 100% of the original nuance automatically.",
        "Shorter formats should intentionally omit accuracy to get clicks.",
        "Repurposing is only permitted for audio podcasts.",
      ],
      "Shorter formats can accidentally omit assumptions, evidence, or context",
    ],
    [
      "Why track both raw counts and percentage rates in content performance reports?",
      "Rates normalize for traffic volume while raw counts reveal the actual scale of observed outcomes.",
      [
        "A 100% conversion rate from 1 visit is more reliable than 10% from 5,000 visits.",
        "Raw counts and rates always show identical trends.",
        "Only pageviews matter when evaluating content marketing.",
      ],
      "Rates give traffic context while counts show actual observed outcomes",
    ],
    [
      "What is content governance?",
      "The documented standards, roles, review schedules, and processes that keep content accurate and accountable over time.",
      [
        "A government tax applied to digital blog posts.",
        "Deleting every article older than 30 days automatically.",
        "Letting anyone publish unreviewed drafts with no ownership.",
      ],
      "Standards, roles, and processes maintaining content quality and accountability",
    ],
  ],
  "email-marketing": [
    [
      "Why establish explicit subscriber permission before sending marketing emails?",
      "It respects recipient choice, builds trust, protects sender reputation, and prevents unwanted spam.",
      [
        "Buying cold email lists automatically produces the highest inbox placement.",
        "Permission is optional whenever an email includes images.",
        "Explicit opt-in lowers click-through rates.",
      ],
      "Respects recipient choice and prevents unwanted communication",
    ],
    [
      "What is a suppression list in email marketing?",
      "A maintained exclusion record ensuring unsubscribed, bounced, or opted-out recipients do not receive messages.",
      [
        "A VIP list receiving twice as many promotional emails daily.",
        "A template folder storing header logos and fonts.",
        "A report counting how many links were clicked.",
      ],
      "Record ensuring excluded or opted-out recipients receive no messages",
    ],
    [
      "Why provide plain-text alternatives and descriptive alt text in HTML emails?",
      "It keeps key information accessible when email clients block images or limit HTML rendering.",
      [
        "All email clients render modern CSS Grid and images identically by default.",
        "Plain-text alternatives force emails straight into the spam folder.",
        "Alt text is only read by graphic designers, never subscribers.",
      ],
      "Keeps information accessible when images or HTML are unavailable",
    ],
    [
      "Why define clear exit conditions in automated lifecycle email sequences?",
      "They stop optional messages automatically once a user's status or consent preferences change.",
      [
        "Exit conditions keep emailing users who already unsubscribed.",
        "Automated flows should run forever regardless of user actions.",
        "Exit conditions delete the entire subscriber database.",
      ],
      "Prevents irrelevant or unwanted messages after preferences change",
    ],
    [
      "What is DMARC alignment in email authentication?",
      "Matching the visible header From domain with an authenticated SPF or DKIM sending domain under DMARC policy.",
      [
        "Center-aligning text paragraphs inside a 600px email table.",
        "Scheduling newsletters to send at the exact same morning hour.",
        "Compressing attached PDFs below 1 MB.",
      ],
      "Visible From domain aligns with authenticated SPF or DKIM domain",
    ],
    [
      "Why should marketers interpret email open rates cautiously?",
      "Mail privacy protections and automatic image pre-fetching can inflate or distort measured opens.",
      [
        "Email servers always report 100% exact human reading time.",
        "Open rates are the only metric that measures real revenue.",
        "Privacy tools never interact with tracking pixels.",
      ],
      "Privacy tools and image loading behavior make measured opens inaccurate",
    ],
  ],
  "google-ads": [
    [
      "What is paid search in Google Ads?",
      "An advertising placement triggered by relevant search queries, clearly distinct from organic search rankings.",
      [
        "An unpaid organic listing earned purely through on-page SEO.",
        "A free directory submission inside Google Search Console.",
        "An email newsletter sent through Gmail.",
      ],
      "Paid ad placement associated with a search query distinct from organic",
    ],
    [
      "What is an Ad Group in a Google Ads account hierarchy?",
      "A tightly themed grouping of related keywords and ad records organized inside a campaign.",
      [
        "A team of human sales reps managing billing invoices.",
        "A top-level company account containing multiple websites.",
        "An automatic spam filter blocking website traffic.",
      ],
      "Grouping of related keywords and ad records within a campaign",
    ],
    [
      "What is the difference between a search query and a keyword in Google Ads?",
      "A search query is the exact text a user types; a keyword is the term configured in the ad system to match queries.",
      [
        "Keywords and search queries are always 100% word-for-word identical.",
        "A query is set by the advertiser; a keyword is typed by the user.",
        "Keywords only appear on YouTube display banners.",
      ],
      "Query is user's search text; keyword is advertiser's targeting term",
    ],
    [
      "What is Quality Score used for in Google Ads?",
      "It acts as a diagnostic indicator of ad relevance, expected CTR, and landing page experience.",
      [
        "It replaces bidding completely so every advertiser pays $0.",
        "It measures how long a company has been in business.",
        "It directly determines organic SEO rankings.",
      ],
      "Diagnostic indicator of ad relevance, CTR, and landing page quality",
    ],
    [
      "What does Average CPC (Cost Per Click) represent?",
      "Total reported advertising cost divided by the total recorded clicks in the selected scope.",
      [
        "Total impressions divided by total conversions.",
        "Total clicks multiplied by total ad spend.",
        "The monthly flat subscription fee paid to Google.",
      ],
      "Reported cost divided by recorded clicks",
    ],
    [
      "Why compare ad copy closely with its destination landing page?",
      "The visitor should immediately receive the exact information, offer, or benefit promised in the ad.",
      [
        "Sending every search ad to a generic homepage maximizes relevance.",
        "Ad headlines and landing pages should describe different products.",
        "Landing page clarity has no impact on conversion rates.",
      ],
      "Reader should receive the exact information or benefit promised by the ad",
    ],
  ],
  "meta-ads": [
    [
      "What is a sponsored placement on Meta platforms?",
      "A paid promotional display inside feeds, stories, or reels that must be clearly labeled as advertising.",
      [
        "An unpaid organic post shared by a friend.",
        "A private direct message between two personal accounts.",
        "A search engine sitemap file.",
      ],
      "Paid promotional display identified as advertising",
    ],
    [
      "What is an Ad Set in Meta Ads Manager?",
      "An intermediate grouping inside a campaign where targeting, placements, budget, and ad records are organized.",
      [
        "A single video thumbnail image uploaded to Instagram.",
        "The company's public Facebook Page bio.",
        "An analytics plugin installed on a WordPress site.",
      ],
      "Intermediate grouping of ads within a campaign structure",
    ],
    [
      "What does a Meta campaign objective describe?",
      "The intended outcome category (such as awareness, traffic, leads, or sales) guiding delivery optimization, not a guaranteed result.",
      [
        "A legally binding guarantee of exact sales revenue.",
        "The exact text font used inside video captions.",
        "The billing currency selected for an ad account.",
      ],
      "Intended outcome category guiding optimization, not a guaranteed result",
    ],
    [
      "Why is a Meta ad auction not simply a highest-bid-wins rule?",
      "Delivery auctions weigh estimated user action rates and ad creative quality signals alongside the bid.",
      [
        "Meta assigns ad placements randomly without considering bids or relevance.",
        "Low-quality misleading ads always win if they bid one cent more.",
        "Ad creative quality has zero impact on delivery cost.",
      ],
      "Incorporates estimated outcome and creative quality signals alongside bid",
    ],
    [
      "What does Average Frequency measure in Meta Ads reporting?",
      "Average ad impressions per reached distinct account within a defined reporting window.",
      [
        "The number of times a campaign budget was edited per week.",
        "Total clicks divided by total likes on a post.",
        "How many milliseconds a video takes to buffer.",
      ],
      "Average impressions per reached account",
    ],
    [
      "Why require consistent outcome definitions when comparing Meta Ads reports?",
      "Comparing mismatched event types or attribution windows produces misleading performance conclusions.",
      [
        "Clicks, landing page views, and completed purchases all measure the exact same event.",
        "Attribution windows never change reported conversion numbers.",
        "Consistent definitions are only needed for print ads.",
      ],
      "Comparing different event definitions creates misleading conclusions",
    ],
  ],
  "affiliate-marketing": [
    [
      "What is an affiliate relationship?",
      "A commercial arrangement in which a publisher may earn compensation for qualifying referrals under defined terms.",
      [
        "An unpaid independent review with zero commercial connection.",
        "Buying wholesale inventory and shipping boxes from a warehouse.",
        "A free open-source code contribution on GitHub.",
      ],
      "Commercial relationship compensating qualifying referrals under defined terms",
    ],
    [
      "What is referral attribution in affiliate marketing?",
      "The rule-based assignment of recorded conversion credit to a referring source or prior interaction.",
      [
        "Writing a biographical author box at the bottom of a blog.",
        "Designing banner ads inside Canva.",
        "Manually emailing every reader to ask what they bought.",
      ],
      "Rule-based assignment of recorded credit to a referring source",
    ],
    [
      "Why must publishers clearly disclose a material affiliate connection?",
      "Clear disclosure lets readers transparently evaluate any commercial influence behind a recommendation.",
      [
        "Hiding affiliate links is required by consumer protection standards.",
        "Disclosures are only needed if the reader asks in the comments.",
        "Disclosing material connections disables referral tracking.",
      ],
      "Allows readers to evaluate possible commercial influence transparently",
    ],
    [
      "Why distinguish hands-on tested experience from secondary research in product reviews?",
      "Readers deserve to know what claims come from direct testing versus summarized specs or unverified sources.",
      [
        "Pretending to have tested an unused product builds lasting trust.",
        "Secondary research and hands-on testing provide identical evidence.",
        "Reviews should never mention product trade-offs or limitations.",
      ],
      "Clarifies direct evidence behind claims versus what remains unverified",
    ],
    [
      "Why track reversals separately in affiliate performance reports?",
      "Refunds, cancellations, or invalid orders can reverse initially recorded commissions and change final totals.",
      [
        "Every recorded click is permanently paid regardless of refunds.",
        "Reversals always increase the publisher's final commission payout.",
        "Reversals only measure website bounce rate.",
      ],
      "Reversals adjust final approved totals after cancellations or refunds",
    ],
    [
      "Why do affiliate program terms matter closely?",
      "Program terms define eligibility, permitted channels, cookie windows, disclosure rules, and payout obligations.",
      [
        "All affiliate programs worldwide share identical commission rates and rules.",
        "Bidding on trademarked brand terms is always permitted everywhere.",
        "Program terms only apply after earning $100,000.",
      ],
      "Define eligibility, rules, cookie windows, and obligations",
    ],
  ],
  "google-analytics": [
    [
      "What is GA4's event-based measurement model?",
      "A model where every tracked user interaction (page views, clicks, scrolls, signups) is recorded as a structured event with data.",
      [
        "A legacy hit model that can only count raw server log files.",
        "A database restricted exclusively to calendar appointment dates.",
        "A tool that tracks only offline retail cash receipts.",
      ],
      "Interactions represented uniformly as structured events and associated data",
    ],
    [
      "What is an event parameter in Google Analytics 4?",
      "Additional descriptive or numeric context (such as page_location or course_slug) attached to a recorded event.",
      [
        "A secret user password logged in plain text.",
        "The billing credit card linked to Google Ads.",
        "A browser bookmark saved by the site administrator.",
      ],
      "Additional context attached to a recorded event",
    ],
    [
      "What is a Dimension in Google Analytics?",
      "A descriptive category attribute (such as country, device, or acquisition source) used to break down and group metrics.",
      [
        "A numeric sum like total revenue or event count.",
        "The physical width and height of a monitor in inches.",
        "A JavaScript syntax error thrown on page load.",
      ],
      "Descriptive attribute used to categorize or break down observations",
    ],
    [
      "Why distinguish First User Acquisition from Session Acquisition in GA4?",
      "First User shows how a person originally discovered the site, while Session Acquisition shows what drove each individual visit.",
      [
        "Both reports always show the exact same source for returning visitors.",
        "Session acquisition only counts first-time visitors.",
        "First User acquisition ignores UTM campaign tags completely.",
      ],
      "Answers first discovery versus what drove individual visits",
    ],
    [
      "What is GA4 Bounce Rate?",
      "The percentage of sessions that were NOT engaged under GA4's engagement criteria.",
      [
        "The percentage of marketing emails returned as undeliverable.",
        "The average time a page takes to finish downloading images.",
        "The share of users who clicked an outbound ad.",
      ],
      "Proportion of sessions that were not engaged",
    ],
    [
      "What is a closed funnel in GA4 Funnel Exploration?",
      "A step-by-step funnel where users are counted only if they enter at the very first defined step.",
      [
        "A funnel report that has been archived and cannot be opened.",
        "A funnel allowing users to enter mid-way at step 3 or step 4.",
        "A report visible only to paid Google Ads accounts.",
      ],
      "Funnel where entry is restricted to the first defined step",
    ],
  ],
  "brand-management": [
    [
      "What is brand identity?",
      "The intended visual, verbal, and behavioral expression of a brand across all touchpoints.",
      [
        "Only the image file of a company logo with no messaging or behavior.",
        "A temporary one-day discount coupon code.",
        "A competitor's market share percentage.",
      ],
      "Intended visual, verbal, and behavioral expression of a brand",
    ],
    [
      "What supports strong, effective brand positioning?",
      "A meaningful audience benefit backed by a demonstrable, credible reason to believe it.",
      [
        "Vague claims of being 'the best for everyone' with zero proof.",
        "Changing the brand's mission and audience every month.",
        "Hiding product limitations behind stock photos.",
      ],
      "Relevant demonstrable benefit with a credible reason to believe",
    ],
    [
      "What is the difference between brand voice and brand tone?",
      "Voice is the brand's consistent communication personality; tone adapts thoughtfully to each situation or context.",
      [
        "Voice is only for podcasts; tone is only for color palettes.",
        "Voice changes daily while tone never adapts to customer crises.",
        "Voice and tone mean the exact same thing.",
      ],
      "Voice is consistent character; tone adapts to context",
    ],
    [
      "What is brand architecture?",
      "The strategic structure and relationship organizing a company's master brand, sub-brands, and product offerings.",
      [
        "The physical interior design of an office reception lobby.",
        "A wireframe layout for a single pricing page.",
        "The hosting cloud architecture running a web API.",
      ],
      "Organization and relationship of brands and offerings",
    ],
    [
      "Why is actual customer behavior and product experience treated as a brand touchpoint?",
      "People form lasting judgments about a brand through real product quality and support interactions, not visuals alone.",
      [
        "A polished logo automatically erases frustrating customer support.",
        "Touchpoints include only paid billboard advertisements.",
        "Product usability has no relationship to brand reputation.",
      ],
      "People judge brands by actual experience as well as visuals",
    ],
    [
      "Why maintain an ongoing brand governance process?",
      "It keeps visual, verbal, and factual communication accurate and consistent as teams, products, and channels evolve.",
      [
        "Governance prevents teams from ever updating outdated product guides.",
        "Brand rules only matter on launch day and can be ignored afterward.",
        "Governance replaces customer research and accessibility checks.",
      ],
      "Keeps communication accurate and consistent as products and teams evolve",
    ],
  ],

  // === 15. SOFTWARE ENGINEERING ===
  "software-engineering-fundamentals": [
    [
      "What distinguishes software engineering from simple coding?",
      "Software engineering covers requirements, design, quality, delivery, maintenance, and tradeoffs across the full product lifecycle.",
      [
        "Software engineering only focuses on typing syntax as fast as possible.",
        "Coding requires testing while software engineering skips all tests.",
        "Software engineering applies only to hardware assembly.",
      ],
      "Includes requirements, design, quality, delivery, maintenance, and tradeoffs",
    ],
    [
      "Why are acceptance criteria useful for software requirements?",
      "They turn an intended user behavior into clear, observable conditions that can be verified objectively.",
      [
        "They hide technical requirements from QA testers.",
        "They allow developers to guess expected outcomes after launch.",
        "They replace version control commit messages.",
      ],
      "Turn intended behavior into observable checkable conditions",
    ],
    [
      "What is high cohesion in modular software design?",
      "A module's responsibilities are closely related and focused around a single cohesive purpose.",
      [
        "Stuffing unrelated UI, billing, and email logic into one giant file.",
        "Splitting every single line of code into its own repository.",
        "Forcing every module to import every other module.",
      ],
      "Module responsibilities closely related to a focused purpose",
    ],
    [
      "Why use version control in software engineering?",
      "It preserves structured change history and enables safe team collaboration, peer review, and recovery.",
      [
        "It automatically fixes runtime bugs without testing.",
        "It deletes older working code whenever a file is saved.",
        "It only works for solo projects with one file.",
      ],
      "Preserves change history and enables collaboration, review, and recovery",
    ],
    [
      "What is technical debt?",
      "The future extra effort or risk created by design or implementation compromises made today.",
      [
        "An unpaid cloud hosting invoice from a server provider.",
        "The total number of open-source libraries installed in a project.",
        "A hardware warranty expiring on a developer laptop.",
      ],
      "Future effort or risk from design or implementation compromises",
    ],
    [
      "Why minimize stored and logged sensitive data in software systems?",
      "It lowers privacy risk and prevents unnecessary exposure of personal details when errors occur.",
      [
        "Logging raw passwords makes debugging faster and safer.",
        "Storing extra unused personal data improves database speed.",
        "Privacy minimization disables error logging completely.",
      ],
      "Reduces privacy risks and limits unnecessary exposure on errors",
    ],
  ],
  "software-development-life-cycle": [
    [
      "What is the Software Development Life Cycle (SDLC)?",
      "A structured framework for the phases and activities involved in planning, building, delivering, and evolving software.",
      [
        "A single programming language used only for mobile apps.",
        "The physical lifespan of a solid-state drive.",
        "A shortcut for skipping testing before deployment.",
      ],
      "Framework of activities for creating, delivering, and evolving software",
    ],
    [
      "What is requirements traceability in the SDLC?",
      "The documented link connecting each requirement to its design, implementation, and verification evidence.",
      [
        "Measuring how fast a developer types code per minute.",
        "Deleting requirements documents once coding starts.",
        "Tracking mouse cursor movement on a production website.",
      ],
      "Documented relationship between requirements, design, code, and tests",
    ],
    [
      "How do iteration and increments differ in software delivery?",
      "Iteration revises and improves existing work; increments add new usable product capability.",
      [
        "Iteration adds brand-new features; increments delete old features.",
        "Iteration and increments mean the exact same thing.",
        "Increments are never usable until the final year of a project.",
      ],
      "Iteration revises or improves; increments add usable capability",
    ],
    [
      "Why build thin vertical slices during implementation?",
      "Vertical slices demonstrate end-to-end working behavior and expose integration problems early.",
      [
        "Building the entire database and UI separately avoids integration checks until launch day.",
        "Vertical slices skip testing the backend API.",
        "Vertical slices only contain static mock screenshots.",
      ],
      "Demonstrate end-to-end working behavior and reveal integration issues early",
    ],
    [
      "How do verification and validation differ in SDLC quality gates?",
      "Verification checks whether software matches specified requirements; validation checks whether it genuinely meets user needs.",
      [
        "Verification happens only after launch; validation happens before requirements exist.",
        "Verification checks user happiness; validation checks syntax highlighting.",
        "They are identical terms for running a linter.",
      ],
      "Verification checks specs; validation checks whether result serves intended needs",
    ],
    [
      "Why plan and test rollback steps before deploying a release?",
      "A verified recovery path reduces downtime and uncertainty if a release misbehaves in production.",
      [
        "Rollbacks are only needed when no tests were written.",
        "Production deployments never fail once staging passes.",
        "Planning rollback prevents deploying new database tables.",
      ],
      "Tested recovery path reduces uncertainty when a release misbehaves",
    ],
  ],
  "object-oriented-programming": [
    [
      "What is an instance attribute in OOP?",
      "A data value stored on a specific object instance rather than shared across all objects of the class.",
      [
        "A global constant accessible outside every class.",
        "A static method that cannot read any object state.",
        "A comment written above a class definition.",
      ],
      "Value stored on a particular object rather than shared class state",
    ],
    [
      "Why enforce class invariants through encapsulated methods or properties?",
      "Centralizing validation ensures every state transition keeps the object in a valid, consistent state.",
      [
        "Letting external code mutate raw fields directly guarantees consistency.",
        "Encapsulation prevents methods from reading their own fields.",
        "Invariants only apply to integer variables.",
      ],
      "Centralizes validation to keep object state transitions valid",
    ],
    [
      "What is method overriding in OOP?",
      "A subclass providing its own concrete implementation of a method inherited from its parent class.",
      [
        "Deleting a parent class file from the codebase.",
        "Calling the same function twice inside a loop.",
        "Naming two unrelated local variables with the same letter.",
      ],
      "Subclass supplies an implementation of an inherited method",
    ],
    [
      "What is polymorphism in Object-Oriented Programming?",
      "The ability for callers to interact with different concrete implementations uniformly through a shared interface or contract.",
      [
        "Copying and pasting the same class into five files.",
        "Restricting every class to have only one method.",
        "Storing all program data inside plain text strings.",
      ],
      "Using different implementations through a common operation or contract",
    ],
    [
      "Why use dependency injection in OOP?",
      "It makes dependencies explicit and lets callers or unit tests substitute alternative implementations cleanly.",
      [
        "It hard-codes production database credentials inside every class.",
        "It disables constructor parameters across all objects.",
        "It forces every class to inherit from a single giant superclass.",
      ],
      "Makes dependencies explicit and allows substituting implementations in tests",
    ],
    [
      "What does the Single Responsibility Principle (SRP) state?",
      "A class or module should have one cohesive responsibility and focused reason to change.",
      [
        "Every application must contain only one single class.",
        "Every function may contain only one line of code.",
        "Only one developer is allowed to edit a repository.",
      ],
      "Module should have a focused reason to change",
    ],
  ],
  "system-design": [
    [
      "Why state explicit requirements and assumptions at the start of system design?",
      "Clear assumptions make architectural decisions traceable and prevent designing for an unspecified workload.",
      [
        "Jumping straight to microservices without workload numbers is faster.",
        "Assumptions replace capacity estimation and API contracts.",
        "All web applications share identical traffic and consistency requirements.",
      ],
      "Makes design decisions traceable to the actual workload",
    ],
    [
      "Why distinguish peak load from daily average load in capacity estimation?",
      "A system must survive short traffic spikes that can be many times higher than the 24-hour average.",
      [
        "Traffic always arrives at a perfectly flat constant rate every second.",
        "Average load is always higher than peak load.",
        "Peak load only matters for offline batch scripts.",
      ],
      "Systems must handle short bursts far above daily average",
    ],
    [
      "What is the cache-aside pattern?",
      "The application checks the cache first, loads from the database on a cache miss, and populates the cache for future reads.",
      [
        "Writing data only to RAM and deleting the persistent database.",
        "Bypassing the cache completely on every read request.",
        "Sending database backups directly to the user's browser.",
      ],
      "Reads cache first, loads from storage on miss, then updates cache",
    ],
    [
      "Why might a database read replica return slightly stale data?",
      "Asynchronous replication can apply committed writes to replicas moments after the primary commits them.",
      [
        "Read replicas never receive updates from the primary database.",
        "Primary databases only commit reads, never writes.",
        "Stale reads only occur when caching is disabled.",
      ],
      "Asynchronous replication applies writes later than the primary",
    ],
    [
      "Why design APIs and queue consumers for idempotency?",
      "A safely retried request or duplicate message should not unintentionally repeat side effects like double charges.",
      [
        "Idempotency ensures every network request fails on the first try.",
        "Networks guarantee every message is delivered strictly once with zero retries.",
        "Idempotency removes the need for authentication tokens.",
      ],
      "Repeated request or message does not duplicate its effect",
    ],
    [
      "Why avoid unbounded immediate retry loops during an outage?",
      "Unbounded retries multiply request load on struggling services (retry storm) and slow recovery.",
      [
        "Hammering a crashed server every millisecond restores it faster.",
        "Retries should never use exponential backoff or jitter.",
        "Outages only affect client browsers, never backend queues.",
      ],
      "Can multiply load during an outage and delay recovery",
    ],
  ],
  "software-architecture": [
    [
      "What is an architecture driver?",
      "A significant functional requirement, quality attribute, constraint, or risk that shapes structural decisions.",
      [
        "A hardware GPU driver installed on a developer's workstation.",
        "A minor button color tweak requested after launch.",
        "An IDE autocomplete extension.",
      ],
      "Significant requirement or constraint influencing structural decisions",
    ],
    [
      "What is separation of concerns in software architecture?",
      "Organizing system responsibilities into clear boundaries so different kinds of changes impact only their relevant parts.",
      [
        "Mixing SQL queries, HTML rendering, and billing rules inside one function.",
        "Hosting frontend and backend code without any defined interfaces.",
        "Preventing team members from reading each other's pull requests.",
      ],
      "Organizing responsibilities so distinct changes affect isolated parts",
    ],
    [
      "Why is a modular monolith often an appropriate starting architecture?",
      "It delivers strong internal module separation without the operational and network overhead of distributed services.",
      [
        "Modular monoliths cannot enforce module boundaries or unit tests.",
        "Every small app should immediately split into 30 microservices on Day 1.",
        "Modular monoliths prohibit using relational ACID transactions.",
      ],
      "Strong separation of responsibilities without distributed deployment overhead",
    ],
    [
      "In Ports and Adapters (Hexagonal) architecture, what is an adapter?",
      "A concrete implementation connecting an abstract application port to an external mechanism like HTTP, SQLite, or email.",
      [
        "A core business rule hard-coded directly to one vendor SDK.",
        "A physical power cable attached to a cloud server.",
        "A tool that merges unrelated database tables together.",
      ],
      "Implementation connecting an application port to an external mechanism",
    ],
    [
      "In event-driven architecture, how does an event differ from a command?",
      "An event announces an immutable fact that already happened; a command requests that an action be performed.",
      [
        "An event orders a specific service to run; a command records past history.",
        "Events and commands are identical synonyms.",
        "Events can only be sent synchronously over blocking HTTP.",
      ],
      "Event describes something that happened; command requests an action",
    ],
    [
      "What is an architecture fitness check?",
      "An automated test or objective measurement verifying that a desired architectural rule or boundary holds over time.",
      [
        "Checking how many hours engineers spend sitting at their desks.",
        "A one-time slide deck presented before coding starts.",
        "Manually eyeballing code once a year without tests.",
      ],
      "Defined test or measurement evaluating an architectural property",
    ],
  ],
  "design-patterns": [
    [
      "What is a software design pattern?",
      "A proven reusable solution template for a recurring design problem along with its known context and tradeoffs.",
      [
        "A rigid library you must install via npm before writing any class.",
        "Copy-pasting identical UI templates across unrelated websites.",
        "A compiler rule forcing every program to use global variables.",
      ],
      "Reusable approach to a recurring design problem with known tradeoffs",
    ],
    [
      "When is the Builder pattern most useful?",
      "When constructing a complex object requires multiple optional or stepwise configurations separated from the final product.",
      [
        "When instantiating a simple pair of two integers.",
        "When replacing every basic function call in a codebase.",
        "When you want to prevent creating any objects at all.",
      ],
      "When complex stepwise construction benefits from separate assembly",
    ],
    [
      "What does the Adapter pattern accomplish?",
      "It wraps and translates an existing incompatible interface into the exact interface a client expects.",
      [
        "It forces clients to rewrite their code for every external library.",
        "It creates a single global instance shared across all threads.",
        "It deletes methods from a legacy database driver.",
      ],
      "Translates an existing interface into the interface a client expects",
    ],
    [
      "What is the Decorator pattern?",
      "Dynamically wrapping a component to add extra behavior (like logging or caching) without modifying its underlying implementation.",
      [
        "Changing CSS colors and fonts inside a stylesheet.",
        "Creating 20 rigid subclasses for every combination of features.",
        "Hard-coding retry logic directly inside every low-level function.",
      ],
      "Wrapping a component to add behavior without modifying its core code",
    ],
    [
      "Why use the Strategy pattern?",
      "It encapsulates interchangeable algorithms behind a common contract so behavior can be swapped cleanly without changing caller code.",
      [
        "It merges every possible algorithm into one giant nested if-else block.",
        "It prevents unit testing individual algorithms separately.",
        "It only works for database migrations.",
      ],
      "Separates interchangeable algorithms from code using them",
    ],
    [
      "Why avoid introducing design patterns automatically where simple code suffices?",
      "Unnecessary abstraction adds cognitive overhead and complexity without solving an actual design variation.",
      [
        "More design patterns per file always guarantees faster execution speed.",
        "Simple functions are considered invalid in object-oriented languages.",
        "Patterns cannot be added later through refactoring.",
      ],
      "Unnecessary abstraction increases complexity without solving an actual problem",
    ],
  ],
  "agile-and-scrum": [
    [
      "Why do Agile teams deliver work in small, frequent increments?",
      "Small increments enable early real-world feedback and quickly reduce uncertainty about whether a solution works.",
      [
        "Waiting 12 months before showing software eliminates user feedback.",
        "Small increments skip testing and code review.",
        "Frequent delivery prevents adapting to changing priorities.",
      ],
      "Enable early feedback and reduce uncertainty",
    ],
    [
      "In Scrum, who is accountable for effective Product Backlog management?",
      "The Product Owner remains accountable, even when specific backlog tasks are delegated to teammates.",
      [
        "External end users who have never met the team.",
        "Only the database administrator.",
        "No one — the backlog updates itself automatically.",
      ],
      "Product Owner is accountable for Product Backlog management",
    ],
    [
      "What is the main purpose of the Daily Scrum?",
      "Inspect progress toward the Sprint Goal and adapt the Sprint Backlog plan for the next 24 hours as needed.",
      [
        "Hold a 2-hour status interrogation for upper management.",
        "Redesign the entire system architecture every morning.",
        "Assign blame for bugs discovered yesterday.",
      ],
      "Inspect progress toward Sprint Goal and adapt the Sprint Backlog",
    ],
    [
      "What is the Definition of Done (DoD) in Scrum?",
      "A shared formal description of the quality measures an Increment must meet to be considered complete and usable.",
      [
        "A developer saying 'it works on my laptop' without tests.",
        "The calendar date when a project's budget runs out.",
        "A list of unstarted ideas sitting at the bottom of the backlog.",
      ],
      "Formal description of quality measures an Increment must meet",
    ],
    [
      "Why should organizations avoid comparing Story Point velocity across different Scrum teams?",
      "Each team estimates complexity relatively under its own context, so velocity is not a standardized cross-team productivity metric.",
      [
        "Every Scrum team globally uses identical absolute point definitions.",
        "Higher story point numbers automatically mean higher customer value.",
        "Velocity measures exact lines of code written per hour.",
      ],
      "Teams size work differently so velocity is not a standardized comparison metric",
    ],
    [
      "Why keep delivery risks and blockers openly visible in Agile teams?",
      "Transparency enables timely informed adaptation rather than hiding incomplete or uncertain work until too late.",
      [
        "Hiding blockers until release day keeps stakeholder demos smoother.",
        "Risks disappear automatically if excluded from the sprint board.",
        "Agile prohibits tracking technical or schedule risks.",
      ],
      "Transparency enables informed adaptation instead of hiding issues",
    ],
  ],
  "software-testing": [
    [
      "What is a test oracle in software testing?",
      "A reliable mechanism or specification used to determine expected behavior independently of the system under test.",
      [
        "A commercial relational database product.",
        "Guessing whether output looks roughly okay without requirements.",
        "A random number generator inside a test runner.",
      ],
      "Independent way to determine expected behavior",
    ],
    [
      "What distinguishes integration tests from unit tests?",
      "Integration tests verify real interactions across combined components or storage, whereas unit tests verify isolated logic.",
      [
        "Integration tests never touch databases or APIs.",
        "Unit tests always drive a full production browser.",
        "Integration tests replace the need for assertions.",
      ],
      "Tests interactions between components rather than only isolated logic",
    ],
    [
      "Why focus test cases around boundary values?",
      "Off-by-one bugs and validation errors frequently cluster right at transitions between valid and invalid inputs.",
      [
        "Inputs in the middle of a range are the only places bugs ever happen.",
        "Boundary testing disables checking normal happy-path cases.",
        "Boundary values never cause integer or length validation issues.",
      ],
      "Off-by-one and validation mistakes frequently occur at value boundaries",
    ],
    [
      "Why use a test double (such as a stub or fake) in unit tests?",
      "It isolates a specific external dependency so the test verifies target behavior deterministically and quickly.",
      [
        "Test doubles ensure production databases get wiped during every run.",
        "Test doubles replace testing real integration boundaries completely.",
        "Test doubles make tests slower and dependent on live Wi-Fi.",
      ],
      "Isolates a dependency to focus reliably on target behavior",
    ],
    [
      "Why is 100% statement coverage alone insufficient proof of bug-free software?",
      "Executed lines can still have weak assertions, missed conditional branches, or untested edge-case combinations.",
      [
        "Statement coverage already guarantees zero logic or security bugs.",
        "Coverage tools automatically verify business requirements.",
        "Low coverage is always better than high coverage.",
      ],
      "Executed code can still have weak assertions or missed branches",
    ],
    [
      "What key benefit does Continuous Integration (CI) automated testing provide?",
      "Repeatable, fast verification on integrated changes with immediate feedback whenever a defined check fails.",
      [
        "CI lets teams merge failing pull requests straight to production.",
        "CI removes the need for developers to run tests locally.",
        "CI only compiles code without executing test suites.",
      ],
      "Repeatable automated checks and immediate feedback on integrated changes",
    ],
  ],
  "api-testing-with-postman": [
    [
      "What is an HTTP status code?",
      "A standardized protocol-level numeric code communicating the outcome category of an HTTP response (such as 200, 400, 404, 500).",
      [
        "A private secret password passed inside a JSON request body.",
        "The total byte size of a downloaded image.",
        "The port number of a local database server.",
      ],
      "Protocol-level numeric indicator of the HTTP response outcome",
    ],
    [
      "What does the HTTP Content-Type header communicate?",
      "The exact media type (such as application/json) describing how to parse the request or response body.",
      [
        "The logged-in user's display name.",
        "How many seconds the server should wait before timing out.",
        "Whether the request came from a desktop or phone.",
      ],
      "Media type of the request or response body",
    ],
    [
      "Why use collection and environment variables in Postman?",
      "They centralize repeated values like base URLs and tokens so suites stay clean and switch across environments easily.",
      [
        "They hard-code localhost URLs inside every individual request.",
        "They publish private API keys publicly on the Internet.",
        "They disable post-response assertion scripts.",
      ],
      "Centralize repeated values for consistent maintainable requests",
    ],
    [
      "What does pm.test() do inside a Postman post-response script?",
      "It registers a named test case whose JavaScript assertions are evaluated automatically against the API response.",
      [
        "It starts a Python backend server on localhost.",
        "It deletes the current Postman Collection.",
        "It sends an email report to every user in the database.",
      ],
      "Registers a named test whose assertions run against the response",
    ],
    [
      "Why explicitly test negative API cases and error contracts?",
      "Clients rely on predictable 4xx/5xx error shapes and status codes to handle invalid input and failures safely.",
      [
        "APIs should always return HTTP 200 OK even when requests fail.",
        "Negative cases never happen once frontend validation exists.",
        "Error payloads never need consistent JSON keys.",
      ],
      "Ensures clients handle failures predictably with clear error contracts",
    ],
    [
      "What is the difference between response schema checks and value checks in API testing?",
      "Schema checks validate overall JSON structure and field types; value checks verify specific expected business values.",
      [
        "Schema checks verify database passwords; value checks verify CSS styles.",
        "Schema checks and value checks test the exact same property.",
        "Schema checks only work on plain HTML pages, not JSON APIs.",
      ],
      "Schema checks validate shape and types; value checks verify specific business data",
    ],
  ],
  "quality-assurance": [
    [
      "What is the primary focus of Quality Assurance (QA)?",
      "Building confidence in product quality through consistent, preventive, improvement-oriented engineering processes.",
      [
        "Only clicking buttons randomly five minutes before launch.",
        "Replacing developers and fixing every bug manually in production.",
        "Counting total lines of code written each week.",
      ],
      "Building quality confidence via consistent preventive processes",
    ],
    [
      "Why define explicit exit criteria in a QA quality plan?",
      "They establish the objective evidence needed for a release decision and make any untested limitations transparent.",
      [
        "Exit criteria guarantee shipping even when critical P0 crashes exist.",
        "Exit criteria eliminate the need for test execution logs.",
        "Exit criteria apply only after a product is shut down.",
      ],
      "Establish objective evidence for release decisions and surface limitations",
    ],
    [
      "Why use risk-based testing prioritization?",
      "It directs limited QA verification effort first toward areas where failure likelihood and user impact are highest.",
      [
        "It tests minor cosmetic icons while skipping login and payment flows.",
        "It runs tests in random alphabetical order.",
        "It assumes every feature carries identical failure impact.",
      ],
      "Directs verification effort toward failures with highest likelihood and impact",
    ],
    [
      "How do defect Severity and Priority differ in QA bug tracking?",
      "Severity measures the technical or user impact of a defect; Priority indicates the urgency and order of fixing it.",
      [
        "Severity is decided only by marketing; Priority is decided only by compilers.",
        "High severity and high priority are always strictly identical.",
        "Priority measures how many users saw the crash; Severity measures fix time.",
      ],
      "Severity is impact of defect; priority is urgency or order of fixing",
    ],
    [
      "What is static testing in Quality Assurance?",
      "Reviewing or analyzing requirements, designs, or source code for defects without executing the software.",
      [
        "Running stress load tests against a live server with 10,000 users.",
        "Testing only pages that have no CSS animations.",
        "Checking whether a monitor screen freezes.",
      ],
      "Review or analysis of artifacts without executing the software",
    ],
    [
      "What is the purpose of Root Cause Analysis (RCA) after an escaped defect?",
      "To identify underlying contributing process or technical factors and prevent similar defects from recurring.",
      [
        "To single out and blame one individual engineer publicly.",
        "To close the ticket quickly without adding regression tests.",
        "To delete historical incident logs so metrics look cleaner.",
      ],
      "Understand contributing factors to reduce likelihood of recurrence",
    ],
  ],
  "software-documentation": [
    [
      "Why identify the target audience before writing software documentation?",
      "Audience needs determine the right vocabulary, technical depth, prerequisites, and document structure.",
      [
        "End users and backend kernel engineers always need identical reference manuals.",
        "Writing without an audience makes documentation shorter and clearer.",
        "Audience identification is only relevant for marketing flyers.",
      ],
      "Determines language, detail, prerequisites, and structure needed",
    ],
    [
      "What should a good project README Quick-Start provide?",
      "A minimal, verified step-by-step route from prerequisites to running a working initial task smoothly.",
      [
        "Every line of historical changelog from the past five years first.",
        "Untested commands copied from an outdated blog post.",
        "Only a logo image with no setup instructions.",
      ],
      "Minimal verified route from prerequisites to a working initial task",
    ],
    [
      "What should an Architecture Decision Record (ADR) capture?",
      "The architectural decision made, its context, alternatives evaluated, consequences, and revisit conditions.",
      [
        "Daily standup attendance notes for the sprint.",
        "Raw user passwords and production SSH keys.",
        "Auto-generated CSS minified class names.",
      ],
      "Decision, context, alternatives, consequences, and review conditions",
    ],
    [
      "Why document API error responses alongside success payloads?",
      "API clients need predictable error status codes and bodies so they can handle failures and recovery cleanly.",
      [
        "Well-written APIs never return 400 or 500 responses.",
        "Error details should be kept secret from frontend developers.",
        "OpenAPI specifications only allow documenting HTTP 200.",
      ],
      "Clients need predictable error details for failure handling and recovery",
    ],
    [
      "Why include expected results after steps in a user guide or troubleshooting doc?",
      "Readers can immediately verify each step succeeded and recognize quickly when troubleshooting is needed.",
      [
        "Expected results make guides confusing for beginners.",
        "Readers should guess whether a command worked by waiting ten minutes.",
        "Expected results replace the need for accurate commands.",
      ],
      "Lets readers confirm success or spot when troubleshooting is needed",
    ],
    [
      "Why update documentation alongside code inside the same pull request (Docs-as-Code)?",
      "Changing docs with code minimizes drift between documented behavior and the actual running implementation.",
      [
        "Keeping docs in separate unversioned folders keeps them more accurate.",
        "Outdated documentation never misleads onboarding engineers.",
        "Git cannot store Markdown files alongside source code.",
      ],
      "Reduces drift between documented behavior and actual implementation",
    ],
  ],
  "software-maintenance": [
    [
      "What is adaptive software maintenance?",
      "Modifying working software so it continues running properly when its environment, OS, dependencies, or regulations change.",
      [
        "Fixing a broken login crash caused by a syntax typo.",
        "Deleting unit tests to speed up compilation.",
        "Designing a brand-new logo before the first release.",
      ],
      "Changing software to work with a changed environment or dependency",
    ],
    [
      "Why reproduce a reported bug reliably before implementing a fix?",
      "Reproducing confirms the actual faulty behavior and provides a concrete test case to verify the fix afterward.",
      [
        "Guessing and editing random lines saves time over reproducing bugs.",
        "Bug reports always identify the exact broken file automatically.",
        "Reproducing bugs prevents writing regression tests.",
      ],
      "Confirms actual behavior and creates a reliable check for the fix",
    ],
    [
      "Why keep automated tests in place while refactoring legacy code?",
      "Tests provide fast, objective evidence that observable behavior stayed intact while internal structure improved.",
      [
        "Refactoring means intentionally changing external user-facing behavior without notice.",
        "Tests slow down refactoring and should be removed beforehand.",
        "Legacy code never has subtle edge cases.",
      ],
      "Provides evidence observable behavior remains correct while structure changes",
    ],
    [
      "Why isolate dependency upgrades into focused, small updates?",
      "Isolating upgrades limits blast radius and makes pinpointing compatibility regressions much easier.",
      [
        "Upgrading 50 major packages alongside new features makes debugging simpler.",
        "Dependencies should never be updated after launch.",
        "Small updates skip running automated tests.",
      ],
      "Limits disruption and makes compatibility problems easy to identify",
    ],
    [
      "What do RPO and RTO represent in backup and disaster recovery?",
      "RPO (Recovery Point Objective) is maximum tolerated data-loss window; RTO (Recovery Time Objective) is maximum tolerated recovery duration.",
      [
        "RPO is server CPU speed; RTO is monthly cloud cost.",
        "RPO measures response latency; RTO measures test coverage.",
        "RPO and RTO both measure total disk storage in gigabytes.",
      ],
      "RPO is tolerated data-loss time; RTO is tolerated recovery duration",
    ],
    [
      "Why communicate API or feature deprecation well in advance?",
      "Early notice gives dependent users and maintainers time to assess compatibility and migrate safely before removal.",
      [
        "Removing live endpoints silently without warning forces faster upgrades.",
        "Deprecation notices are only needed for internal private helper functions.",
        "Early communication prevents teams from ever cleaning up old code.",
      ],
      "Gives affected users and maintainers time to evaluate and migrate safely",
    ],
  ],

  // === 16. CAREER & PROFESSIONAL DEVELOPMENT ===
  "spoken-english": [
    [
      "What is the basic word order of a standard English statement?",
      "Subject + verb + object or complement, where needed.",
      [
        "Object + subject + verb in every sentence.",
        "Verb + object + subject for ordinary statements.",
        "Adjective + object with no verb at all.",
      ],
      "Subject + verb + object or complement",
    ],
    [
      "Which tense is used to describe a completed past action (such as 'I completed the task yesterday')?",
      "The simple past tense.",
      [
        "The present continuous tense.",
        "The simple future tense.",
        "The present simple routine tense.",
      ],
      "Simple past tense",
    ],
    [
      "Why does the question 'Did she complete it?' use 'complete' instead of 'completed'?",
      "Because 'did' already marks the past tense, so the main verb stays in its base form.",
      [
        "Because 'complete' has no past tense form in English.",
        "Because questions in English can never talk about the past.",
        "Because 'did' turns the sentence into future tense.",
      ],
      "Did already marks the past so the main verb uses its base form",
    ],
    [
      "What is a collocation in Spoken English?",
      "A natural, commonly paired combination of words, such as 'meet a deadline' or 'make a decision'.",
      [
        "Translating every idiom literally word for word.",
        "Speaking twice as fast without pausing between ideas.",
        "A grammar rule that applies only to irregular plural nouns.",
      ],
      "Commonly used natural combination of words such as meet a deadline",
    ],
    [
      "What should you do during an English conversation when an important detail is unclear?",
      "Ask a polite, specific clarification question and confirm the answer.",
      [
        "Pretend you understood and guess the instructions later.",
        "End the conversation abruptly without confirming.",
        "Repeat the exact same silent nod for every question.",
      ],
      "Ask a specific clarification question and confirm the answer",
    ],
    [
      "What does the PREP speaking framework stand for when structuring a short talk?",
      "Point, Reason, Example, Point.",
      [
        "Pause, Read, Edit, Print.",
        "Plan, Repeat, Exit, Practice.",
        "Problem, Rule, Error, Proof.",
      ],
      "Point, Reason, Example, Point",
    ],
  ],
  "communication-skills": [
    [
      "What role does feedback play in effective communication?",
      "It helps the sender verify whether the receiver accurately understood the intended message.",
      [
        "It stops the listener from asking clarifying questions.",
        "It turns every conversation into a one-way lecture.",
        "It replaces the need for clear subject lines.",
      ],
      "Helps the sender check whether the message was understood",
    ],
    [
      "What is paraphrasing in active listening?",
      "Restating someone's message concisely in your own words to confirm shared understanding.",
      [
        "Interrupting a speaker before they finish explaining their point.",
        "Repeating their words robotically while checking your phone.",
        "Changing the topic completely to your own story.",
      ],
      "Restating someone's message in your own words to verify understanding",
    ],
    [
      "What should a professional email subject line communicate?",
      "The message's specific purpose or requested action clearly at a glance.",
      [
        "A vague single word like 'Hi' or 'Urgent' with no context.",
        "The entire 300-word body text pasted into the subject field.",
        "Unrelated jokes unrelated to the project.",
      ],
      "Specific purpose or requested action of the message",
    ],
    [
      "What three essentials belong in a clear meeting action item?",
      "A specific task, a single responsible owner, and a due date or next checkpoint.",
      [
        "A vague wish with no owner and no target date.",
        "Only the meeting room number and attendee count.",
        "A list of past completed tasks from last year.",
      ],
      "Specific task, responsible owner, and due date or checkpoint",
    ],
    [
      "What makes workplace feedback constructive?",
      "Specific observable facts, clear impact, and a respectful, actionable suggestion for improvement.",
      [
        "Personal insults delivered angrily in front of the whole group.",
        "Vague comments like 'this is bad' with zero explanation.",
        "Waiting six months before mentioning a fixable issue.",
      ],
      "Specific observation, impact, and actionable suggestion delivered respectfully",
    ],
    [
      "In conflict resolution and negotiation, how do positions differ from interests?",
      "Positions are stated surface demands; interests are the underlying needs or reasons behind them.",
      [
        "Positions are hidden feelings; interests are written contracts.",
        "Positions and interests always mean the exact same thing.",
        "Interests only matter after a negotiation has failed.",
      ],
      "Positions are stated demands; interests are underlying needs or reasons",
    ],
  ],
  "soft-skills": [
    [
      "What counts as useful evidence of a personal strength?",
      "A specific concrete example of observable behavior or results, not just a self-assigned label.",
      [
        "Saying 'I am a hard worker' with zero supporting examples.",
        "Listing ten buzzwords copied from someone else's profile.",
        "Claiming you have never made a mistake.",
      ],
      "Specific example of observable behavior or result, not just a label",
    ],
    [
      "Why leave realistic buffer time inside a study or work schedule?",
      "Buffer time absorbs unexpected tasks or delays and lowers stress from overly tight plans.",
      [
        "Packing every single minute back-to-back guarantees zero delays.",
        "Buffer time prevents setting SMART deadlines.",
        "Schedules only work when every task finishes early.",
      ],
      "Accommodates unexpected work and reduces schedule pressure",
    ],
    [
      "What does strong personal accountability look like on a team?",
      "Owning commitments, flagging blockers early, and following through reliably on agreed actions.",
      [
        "Hiding missed deadlines and blaming teammates when asked.",
        "Agreeing to extra tasks you know you cannot finish.",
        "Waiting silently until someone notices work is overdue.",
      ],
      "Owning commitments, reporting problems early, and following through",
    ],
    [
      "Why distinguish hypotheses from verified facts during structured problem-solving?",
      "A hypothesis still needs testing with evidence; assuming it is fact can lead straight to the wrong fix.",
      [
        "First guesses are always more reliable than measured evidence.",
        "Facts and hypotheses require identical proof.",
        "Problem-solving should skip observing actual facts.",
      ],
      "Hypothesis needs evidence; treating it as fact risks the wrong solution",
    ],
    [
      "What is a professional boundary?",
      "A clearly and respectfully communicated limit that protects sustainable, healthy participation.",
      [
        "Refusing to collaborate with anyone on your team.",
        "Ignoring urgent safety issues during work hours.",
        "Being rude whenever a teammate asks for clarification.",
      ],
      "Clearly communicated limit protecting respectful sustainable participation",
    ],
    [
      "How does leadership differ from formal authority?",
      "Leadership supports a group toward a responsible shared outcome, whereas formal authority is only a title or rank.",
      [
        "Only managers with formal titles can show initiative or leadership.",
        "Leadership means micromanaging and controlling every teammate's task.",
        "Authority and leadership are strictly identical concepts.",
      ],
      "Leadership supports shared progress; formal authority is only rank",
    ],
  ],
  "aptitude-and-reasoning": [
    [
      "What are the HCF (Highest Common Factor) and LCM (Least Common Multiple) of 18 and 24?",
      "HCF = 6 and LCM = 72.",
      [
        "HCF = 12 and LCM = 48.",
        "HCF = 3 and LCM = 36.",
        "HCF = 9 and LCM = 144.",
      ],
      "HCF = 6; LCM = 72",
    ],
    [
      "If 200 increases by 15%, what is the new value?",
      "230 (200 x 1.15 = 230).",
      [
        "215",
        "225",
        "245",
      ],
      "230",
    ],
    [
      "What is the arithmetic mean (average) of 14, 18, and 22?",
      "18 ((14 + 18 + 22) / 3 = 18).",
      [
        "16",
        "20",
        "54",
      ],
      "18",
    ],
    [
      "What is the average speed if a vehicle covers 90 km in 2 hours?",
      "45 km/h (90 / 2 = 45 km/h).",
      [
        "180 km/h",
        "30 km/h",
        "60 km/h",
      ],
      "45 km/h",
    ],
    [
      "What is the profit percentage when cost price is 800 and selling price is 920?",
      "15% ((120 / 800) x 100 = 15%).",
      [
        "12%",
        "20%",
        "120%",
      ],
      "15%",
    ],
    [
      "How many unordered pairs of books can be chosen from 6 distinct books?",
      "15 (6C2 = (6 x 5) / 2 = 15).",
      [
        "30",
        "12",
        "36",
      ],
      "15 (6C2 = 15)",
    ],
  ],
  "resume-building": [
    [
      "What is the primary purpose of a resume?",
      "To present relevant, truthful qualifications and evidence clearly for a specific opportunity.",
      [
        "To list every unrelated hobby and personal detail across five pages.",
        "To invent impressive skills you have never actually practiced.",
        "To replace the need for a portfolio or technical interview.",
      ],
      "Present relevant truthful qualifications for a specific opportunity",
    ],
    [
      "What are the three core components of a strong resume achievement bullet?",
      "A strong action verb, the relevant task/context, and a credible measurable result or evidence.",
      [
        "A passive phrase, vague filler words, and zero outcomes.",
        "Only a list of programming language logos.",
        "A copy-pasted job description paragraph.",
      ],
      "Action, relevant task, and credible result or evidence",
    ],
    [
      "Why clearly identify your own contribution when describing a group project on a resume?",
      "It gives recruiters honest, verifiable evidence of the specific skills you personally demonstrated.",
      [
        "Claiming credit for work teammates did is fine in interviews.",
        "Group projects should never be listed on an entry-level resume.",
        "Recruiters only care about the total team size, not your role.",
      ],
      "Provides honest evidence of skills you personally demonstrated",
    ],
    [
      "Does ATS-friendly resume formatting guarantee getting an interview?",
      "No — clean formatting improves text parsing and readability, while selection depends on fit and many other factors.",
      [
        "Yes — any ATS-formatted PDF automatically receives a job offer.",
        "No — ATS systems can only read scanned image files.",
        "Yes — white hidden keywords guarantee passing every recruiter review.",
      ],
      "No; improves parsing and readability but selection depends on many factors",
    ],
    [
      "What is resume tailoring?",
      "Selecting and highlighting truthful, relevant skills and project evidence tailored to a specific target role.",
      [
        "Fabricating fake job titles to match every keyword in the job posting.",
        "Changing font colors randomly for every company.",
        "Sending one completely generic unedited file to unrelated fields.",
      ],
      "Selecting and emphasizing truthful evidence relevant to the target role",
    ],
    [
      "Why maintain a complete Master Resume?",
      "It preserves an accurate full record of your projects, dates, and achievements so tailored resumes are fast and honest.",
      [
        "So you can email a 7-page document directly to recruiters.",
        "So you never need to proofread tailored versions.",
        "Because ATS parsers require two resumes uploaded at once.",
      ],
      "Preserves complete accurate evidence record for creating tailored versions",
    ],
  ],
  "portfolio-building": [
    [
      "How does a professional portfolio differ from a resume?",
      "A portfolio showcases concrete detailed evidence and walkthroughs of your work; a resume concisely summarizes qualifications.",
      [
        "A portfolio contains only your contact details while a resume contains full source code.",
        "Portfolios and resumes serve the exact same purpose with identical length.",
        "Portfolios are only used by photographers, never developers.",
      ],
      "Portfolio shows detailed evidence of work; resume summarizes qualifications",
    ],
    [
      "What makes a project case study credible to hiring managers?",
      "Clear explanation of your personal contribution, design/engineering reasoning, real evidence, and honest limitations.",
      [
        "Showing only one pretty cover image with zero context on what you built.",
        "Hiding all challenges and pretending everything worked effortlessly.",
        "Copying another developer's demo link without attribution.",
      ],
      "Clear contribution, reasoning, real evidence, and transparent limitations",
    ],
    [
      "What is the purpose of a project README linked from a technical portfolio?",
      "To clearly explain what the project does, setup steps, usage, architecture evidence, and known limitations.",
      [
        "To store private database passwords for quick sharing.",
        "To leave an empty default template generated by GitHub.",
        "To replace writing clean modular source code.",
      ],
      "Explains project purpose, setup, usage, evidence, and limitations",
    ],
    [
      "Why review a portfolio carefully for privacy and licensing before publishing?",
      "Public screenshots, repos, or documents can accidentally expose sensitive credentials, private data, or unlicensed third-party work.",
      [
        "Public GitHub repos automatically strip API keys and private emails.",
        "Anything found online is automatically free to republish as your own.",
        "Privacy checks only apply to internal company intranets.",
      ],
      "Prevents exposing sensitive data or unlicensed third-party work publicly",
    ],
    [
      "Why retest a portfolio site after making layout or content updates?",
      "Retesting verifies the change actually fixed the clarity or usability issue without breaking links or mobile views.",
      [
        "Once a portfolio deploys once, links and mobile responsiveness never break.",
        "Recruiters never open portfolio links on smartphones.",
        "Testing is only necessary for backend APIs.",
      ],
      "Verifies the update fixed the issue without creating new problems",
    ],
    [
      "What should trigger updating your portfolio?",
      "New stronger projects, corrected details, changed live demo status, or broken links and outdated screenshots.",
      [
        "Never touching the portfolio again after graduation.",
        "Adding every unfinished 10-minute practice script onto the homepage.",
        "Changing themes every week without updating project evidence.",
      ],
      "New relevant evidence, corrections, changed status, or broken content",
    ],
  ],
  "linkedin-optimization": [
    [
      "What is the primary purpose of a professional LinkedIn profile?",
      "To communicate your relevant background, skills, and concrete project evidence accurately to peers and recruiters.",
      [
        "To copy viral engagement-bait posts unrelated to your field.",
        "To list exaggerated titles you have never held.",
        "To replace building real projects and skills.",
      ],
      "Communicate relevant background, skills, and evidence accurately",
    ],
    [
      "What makes a LinkedIn headline effective?",
      "It is concise, keyword-relevant, and truthful about your current target focus and core skills.",
      [
        "Writing only 'Student' or 'Looking for anything' with zero skill terms.",
        "Stuffing 35 unrelated job titles separated by emojis.",
        "Leaving the headline blank.",
      ],
      "Concise, relevant, and truthful about current skills or focus",
    ],
    [
      "How should a LinkedIn About section differ from a generic motivational slogan?",
      "It tells a clear, concrete story connecting your real background, hands-on projects, and career direction.",
      [
        "It repeats only inspirational quotes with zero mention of your work.",
        "It copies another person's bio word for word.",
        "It lists raw URLs without explaining what any project does.",
      ],
      "Explains real background and project evidence in a clear narrative",
    ],
    [
      "Why label independent or personal learning projects accurately on LinkedIn?",
      "Clear labeling prevents readers from confusing self-directed practice work with paid employment.",
      [
        "Listing personal projects as Fortune 500 employment improves credibility.",
        "Independent projects should never be shown in the Featured or Projects section.",
        "Accurate labels hide your technical stack from recruiters.",
      ],
      "Prevents confusing independent practice work with formal paid employment",
    ],
    [
      "What is the key principle of effective professional networking?",
      "Respectful, relevant two-way exchange that honors other people's time and boundaries.",
      [
        "Sending 200 copy-pasted messages demanding immediate job referrals.",
        "Messaging strangers 'Hi' repeatedly until they reply.",
        "Connecting only to collect the highest possible follower number.",
      ],
      "Respectful relevant professional exchange honoring boundaries",
    ],
    [
      "What should you do when an unsolicited LinkedIn job message seems suspicious or asks for fees?",
      "Pause, avoid sharing sensitive personal details or payment, and verify the opportunity independently.",
      [
        "Pay the requested registration fee immediately to lock in the offer.",
        "Share your government ID and banking OTP over direct message.",
        "Click unfamiliar shortened attachment links right away.",
      ],
      "Pause, avoid payment or sensitive info, and verify independently",
    ],
  ],
  "interview-preparation": [
    [
      "What should focused interview preparation start with?",
      "Understanding the target role's actual requirements and mapping them to your truthful evidence and projects.",
      [
        "Memorizing scripted answers without reading the job description.",
        "Showing up without reviewing your own resume projects.",
        "Guessing company products during the final five minutes.",
      ],
      "Understanding role requirements and matching them to truthful evidence",
    ],
    [
      "What should a crisp 'Tell me about yourself' interview introduction emphasize?",
      "Relevant background, core skills, concrete project proof, and clear motivation for this specific role.",
      [
        "A 10-minute childhood biography unrelated to the job.",
        "Reading your entire resume line by line in monotone.",
        "Complaining about past teammates or teachers.",
      ],
      "Relevant background, skills, supporting evidence, and reason for interest",
    ],
    [
      "In the STAR behavioral interview framework, what does the Action portion describe?",
      "The specific concrete steps YOU personally took to address the task or challenge.",
      [
        "Only what the rest of the team did while you watched.",
        "The company's founding history.",
        "Hypothetical actions you wish someone had taken.",
      ],
      "Specific steps you personally took",
    ],
    [
      "What should you clarify before writing code for a technical interview problem?",
      "Inputs, expected outputs, constraints, assumptions, and tricky edge-case behavior.",
      [
        "Jump straight into typing code in total silence without asking anything.",
        "Ask the interviewer to write the algorithm for you.",
        "Ignore empty inputs and scale limits completely.",
      ],
      "Inputs, outputs, constraints, assumptions, and edge cases",
    ],
    [
      "Why discuss technical tradeoffs during a project walkthrough in an interview?",
      "Explaining tradeoffs demonstrates genuine engineering reasoning and awareness of alternatives rather than just buzzword lists.",
      [
        "Claiming your chosen stack has zero downsides shows stronger mastery.",
        "Interviewers never ask why you picked a particular database or framework.",
        "Tradeoffs only matter to senior executives.",
      ],
      "Demonstrates reasoning and understanding of alternatives beyond tool lists",
    ],
    [
      "What is the main purpose of post-interview reflection?",
      "To note missed questions and turn each interview into concrete skill and communication improvements for the next round.",
      [
        "To forget every question immediately and repeat the same mistakes.",
        "To send angry messages if you did not receive an instant offer.",
        "To stop practicing once one interview ends.",
      ],
      "Identify concrete learning and preparation improvements",
    ],
  ],
  "job-preparation": [
    [
      "Why review actual job responsibilities carefully instead of relying only on job titles?",
      "Identical titles across different companies often involve very different daily tasks and required skills.",
      [
        "Every 'Software Engineer' title worldwide has identical responsibilities.",
        "Job titles always list exact frameworks and experience levels.",
        "Responsibilities sections are only decorative legal text.",
      ],
      "Similar titles can involve very different tasks and skill requirements",
    ],
    [
      "In a skill-gap analysis, what counts as demonstrated skill?",
      "Observable proof of capability such as a working tested project, solved exercise, or verified artifact.",
      [
        "Having watched a 5-minute summary video once without practicing.",
        "Adding a skill name to a resume after reading its title.",
        "Intending to learn a tool next year.",
      ],
      "Observable work such as a tested project or verified artifact",
    ],
    [
      "How do Required and Preferred qualifications differ on a job posting?",
      "Required qualifications state core baseline criteria; Preferred qualifications list helpful bonus experience.",
      [
        "Preferred qualifications are mandatory while Required ones are optional.",
        "You can never apply unless you meet 100% of every preferred bullet.",
        "Required and Preferred mean the exact same thing.",
      ],
      "Required are essential baseline criteria; preferred are desirable bonuses",
    ],
    [
      "Why track your job applications and tailored document versions in an organized tracker?",
      "It keeps submitted resumes, company notes, interview stages, and follow-up dates consistent and easy to review.",
      [
        "Guessing which resume you sent during a recruiter phone screen is fine.",
        "Tracking applications slows down applying to roles.",
        "Recruiters automatically email you copies of your own notes.",
      ],
      "Keeps documents consistent and helps review what was sent per role",
    ],
    [
      "What is the safest response to an unsolicited job offer asking for an upfront registration or equipment fee?",
      "Pause, refuse payment or sensitive personal disclosures, and independently verify the employer through official channels.",
      [
        "Transfer the deposit quickly before the fake deadline expires.",
        "Send bank login details to speed up onboarding.",
        "Assume any message with a company logo is 100% legitimate.",
      ],
      "Pause, avoid payment or sensitive disclosures, and verify independently",
    ],
    [
      "Why review written job offer terms carefully before accepting?",
      "Written terms clarify compensation structure, start conditions, location, and obligations while revealing questions to verify.",
      [
        "Verbal promises automatically override written contract terms.",
        "All job offers include identical probation and notice terms.",
        "Asking polite clarifying questions about an offer is unprofessional.",
      ],
      "Clarifies obligations and conditions and reveals questions to verify",
    ],
  ],
  freelancing: [
    [
      "What is the main purpose of a clear freelance service definition?",
      "To specify clearly what concrete deliverable you provide, who it helps, and its exact scope.",
      [
        "To promise doing unlimited unrelated work for free.",
        "To keep pricing and deliverables completely vague until the end.",
        "To replace gathering client requirements.",
      ],
      "Clarifies what the project delivers and its exact scope",
    ],
    [
      "Why confirm project requirements in writing before starting freelance work?",
      "It reduces ambiguity, avoids costly rework, and aligns client and freelancer expectations early.",
      [
        "Guessing client preferences saves time over discovery calls.",
        "Written requirements prevent sharing progress previews.",
        "Clients never change their mind once verbal chats end.",
      ],
      "Reduces ambiguity, rework, and mismatched expectations",
    ],
    [
      "Why list explicit exclusions inside a freelance project scope?",
      "Listing exclusions makes clear which extra requests fall outside the agreed quote and require a change order.",
      [
        "Exclusions allow freelancers to skip core agreed deliverables.",
        "Clients always know what is excluded without written boundaries.",
        "Exclusions make proposals longer for no reason.",
      ],
      "Clarifies what is not included to prevent surprises and disputes",
    ],
    [
      "What is scope creep in freelancing?",
      "Uncontrolled addition of extra tasks, pages, or features beyond the originally agreed project scope.",
      [
        "Delivering a finished project two days ahead of schedule.",
        "Backing up source code to a private Git repository.",
        "Sending a structured weekly progress update email.",
      ],
      "Uncontrolled addition of work beyond the agreed scope",
    ],
    [
      "Why document feedback and revision rounds clearly during a client project?",
      "Documenting revisions keeps decisions, approved changes, and project versions transparent for both sides.",
      [
        "Unlimited undocumented edits speed up final launch.",
        "Written change logs cause more confusion than scattered voice notes.",
        "Revision tracking is only needed for corporate teams of 100 people.",
      ],
      "Keeps feedback, decisions, and project versions clear",
    ],
    [
      "Why review asset licenses, permissions, and confidentiality before final client handoff?",
      "It protects client private information and ensures every font, image, and code library delivered is legally permitted.",
      [
        "Any image downloaded from search engines is automatically licensed for commercial client sites.",
        "Confidential client files can be posted publicly without asking.",
        "Handoff only requires sending a screenshot, never credentials or docs.",
      ],
      "Protects private information and respects rights in delivered materials",
    ],
  ],
  entrepreneurship: [
    [
      "What should come BEFORE building or choosing a startup business solution?",
      "Understanding a genuine user problem deeply and gathering evidence about existing alternatives.",
      [
        "Spending 12 months coding in secret without talking to a single user.",
        "Printing expensive merchandise and business cards first.",
        "Copying a random trend without verifying customer demand.",
      ],
      "Understanding the user problem and evidence about alternatives",
    ],
    [
      "Why avoid leading questions during customer discovery interviews?",
      "Leading questions bias people into polite agreement and produce unreliable false validation.",
      [
        "Asking 'Wouldn't you love my amazing app?' gives objective market proof.",
        "Friends and family always reject ideas harshly during interviews.",
        "Customer interviews are only meant to pitch investors.",
      ],
      "Can bias responses and produce unreliable evidence",
    ],
    [
      "What is a value proposition in entrepreneurship?",
      "A clear, concise statement defining the target user, the core problem solved, and the concrete benefit delivered.",
      [
        "A legal trademark certificate issued by a government office.",
        "The office lease agreement signed by co-founders.",
        "A detailed 50-page technical database schema.",
      ],
      "Concise statement of intended user, problem, and proposed benefit",
    ],
    [
      "What is the primary purpose of a Minimum Viable Product (MVP)?",
      "To test critical value and feasibility assumptions quickly using a small, genuinely useful initial version.",
      [
        "To ship a broken, unusable app that crashes on launch.",
        "To build every possible future feature before onboarding User #1.",
        "To avoid collecting user retention or feedback metrics.",
      ],
      "Test key value or feasibility assumptions with a small useful product",
    ],
    [
      "If a product sells for 100 currency units and has 40 units of variable cost per unit, what is the contribution per unit?",
      "60 currency units (100 - 40 = 60).",
      [
        "140 currency units.",
        "40 currency units.",
        "2.5 currency units.",
      ],
      "60 currency units (100 minus 40)",
    ],
    [
      "What is a risk mitigation in startup planning?",
      "A concrete planned action intended to reduce the likelihood or negative impact of an uncertain business or technical risk.",
      [
        "Ignoring potential failure modes so the pitch deck looks optimistic.",
        "Assuming synthetic financial projections are guaranteed future revenue.",
        "Treating unverified guesses as measured market traction.",
      ],
      "Action intended to reduce likelihood or impact of an uncertain problem",
    ],
  ],
  "professional-etiquette": [
    [
      "What is a practical definition of professional etiquette?",
      "Respectful, considerate conduct that supports smooth cooperation, reliability, and healthy workplace boundaries.",
      [
        "Using stiff archaic vocabulary while ignoring teammates' deadlines.",
        "Never asking questions even when requirements are unclear.",
        "Working nonstop through weekends to appear busy.",
      ],
      "Respectful conduct supporting cooperation, reliability, and boundaries",
    ],
    [
      "Why communicate an expected delay as early as possible in a team setting?",
      "Early notice gives teammates time to adjust dependent plans smoothly and preserves professional trust.",
      [
        "Waiting silently until after the deadline avoids awkward conversations.",
        "Teammates prefer unexpected last-minute surprises.",
        "Communicating delays early means you cannot deliver quality work.",
      ],
      "Gives others time to adjust plans and preserves trust",
    ],
    [
      "What makes a professional email or chat request effective?",
      "Clear context, a specific ask, courteous tone, and realistic timing — sent together in one concise message.",
      [
        "Sending a bare 'Hi' and waiting hours before explaining what you need.",
        "Writing ALL-CAPS demands with no context.",
        "Copying 20 unrelated managers on a simple clarification question.",
      ],
      "Clear context, specific action, courteous wording, and realistic timing",
    ],
    [
      "Why share brief written meeting outcomes and action items afterward?",
      "Written summaries confirm shared decisions accurately and keep teammates who could not attend aligned.",
      [
        "Verbal agreements are always remembered identically by everyone weeks later.",
        "Written notes replace having a clear agenda before meetings.",
        "Meeting outcomes should be kept private by the host only.",
      ],
      "Confirms decisions and keeps absent teammates aligned",
    ],
    [
      "What is constructive disagreement in a professional team?",
      "Discussing differing viewpoints respectfully using shared goals and objective evidence rather than personal attacks.",
      [
        "Agreeing silently with flawed plans to avoid speaking up.",
        "Interrupting colleagues loudly to win an argument.",
        "Criticizing a teammate's personality instead of the proposal.",
      ],
      "Discussing different ideas respectfully using shared goals and evidence",
    ],
    [
      "What does accountable professional behavior after making a mistake include?",
      "Acknowledging the facts honestly, communicating impact promptly, correcting the issue, and preventing recurrence.",
      [
        "Hiding the error and hoping nobody discovers it.",
        "Shifting blame onto junior teammates or tools.",
        "Making vague excuses without fixing the underlying issue.",
      ],
      "Acknowledge facts, communicate impact, correct issue, and prevent recurrence",
    ],
  ],
};
