/* The Mikey-Soft catalog: what each program is, how to run it, and a title-screen preview
   built from text that is actually inside each program. */
(function(){
  const T=window.TextScreen;
  const P=[
    {id:'mineman',n:1,title:'Mine Man',exe:'MM.EXE',date:'June – Nov 1995',
     blurb:'Steer Mine Man through a field of bombs and trinkets with the arrow keys. Keeps a high-score table on disk.',
     keys:'Arrow keys move · Home moves diagonally · type your name and a difficulty, then Enter',
     preview(){const s=T.blank(40,14);T.box(s,0,0,40,14,12,0);
       T.center(s,2,'Mine Man',10);T.center(s,4,'Thank you for playing',7);T.center(s,5,'Mine Man today!',7);
       T.center(s,8,'Programming and graphics',3);T.center(s,9,'by Michael Green',3);
       T.center(s,11,'A Mikey-Soft Production',14);T.center(s,12,'(c)1995',8);return s}},
    {id:'major',n:2,title:"Mike's Program of Things to Do",exe:'MAJOR2.EXE',date:'Oct 1994 – Nov 1995',
     blurb:'The big one: every program rolled into a single menu. Songs, games (including two-player Munchums), a maze and business tools.',
     keys:'Number keys pick from the menu · Enter confirms · F10 exits',
     preview(){const s=T.blank(40,14,15,1);T.box(s,4,2,32,10,14,1);
       T.center(s,4,'What would you like to do?',15,1);
       T.put(s,8,6,'1- Listen to a song',11,1);T.put(s,8,7,'2- Play a game',11,1);
       T.put(s,8,8,'3- Do business',11,1);T.put(s,8,9,'F10- Exit',12,1);
       T.center(s,13,'Selection? _',14,1);return s}},
    {id:'dominos',n:3,title:"Domino's Pay Tracker",exe:'DOMINOS2.EXE',date:'March 1995',
     blurb:"Written to log hours, tips and commission from delivering pizzas, then work out the real hourly wage. Mike's real 1995 shifts are still in it: log in as Mikey with the password Muffin to see them.",
     login:['Mikey','Muffin'],
     keys:'Follow the prompts, or create your own user · Esc backs out of a field',
     preview(){const a=window.DOMIN_ANS;return a.map(r=>r.map(c=>[c[0],c[1],c[2]]))}},
    {id:'maze',n:4,title:'Maze',exe:'MAZE1.EXE',date:'April 1995',
     blurb:'Find your way through the maze. Opens with a proper "Green Productions Presents…" title card.',
     keys:'Arrow keys move · Esc exits',
     preview(){const s=T.blank(40,14);T.center(s,2,'Green',10);T.center(s,3,'Productions',10);T.center(s,4,'Presents...',2);
       T.center(s,7,'Created by...',7);T.center(s,9,'M I C H A E L   G R E E N',14);
       T.box(s,8,11,24,3,9,0,false);T.center(s,12,'Level 1',15);return s}},
    {id:'ascii',n:5,title:'ASCII Converter',exe:'CHAR.EXE',date:'November 1995',
     blurb:'Press any key to see its ASCII number, or type a number to see its character. A handy tool for a 1995 programmer.',
     keys:'1 or 2 picks a mode · F1 help · Esc quits',
     preview(){const s=T.blank(40,14,15,1);T.put(s,1,0,' Esc = Quit',14,1);T.put(s,28,0,'F1 = Help ',14,1);
       T.center(s,3,'What would you like to do??',15,1);T.box(s,2,5,36,6,11,1,false);
       T.put(s,4,7,'1) Change any button into',15,1);T.put(s,7,8,'an Ascii character',15,1);
       T.put(s,4,9,"2) See a number's character",15,1);T.center(s,12,'27  =  Esc',10,1);return s}},
  ];
  window.MS_PROGRAMS=P;
})();
