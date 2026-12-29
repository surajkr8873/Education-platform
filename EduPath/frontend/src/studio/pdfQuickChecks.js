// Direct Easy Quick-Check Questions from All 102 EduPath Study Notes PDFs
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
};
