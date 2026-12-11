# Kramer Stage Door Theatre App - INF 255 Final Project

## About the project

This application solves a persistent problem that I experience as an actor, and that is the problem not knowing where exactly to find information about local auditions near me. The app runs on Vue and gets the audition information from a database called shows.db. The original show data is seeded in seed.js. In the application, the user can fill out a form to add a new audition card and input whatever info they want into the card about the audition. You can also sort through the shows the user can audition for on the application.

## How to run the project 

In Terminal 1 run:
```sh
npm install
```

Terminal 1, the Vue app:

```sh
npm run dev
```

In Terminal 2 run:
```sh
node seed.js
```

Terminal 2, the API:

```sh
node --watch server.js
```

Run `node seed.js` again at any time to reset the database to the original 6 shows.

## AI Disclosure Statement

Which AI tools did you use?
***The main AI tool that I used in the creation of this project was ChatGPT.***

What did you use them for?
***I had ChatGPT help me convert the original animal adoption app from lecture 21 to a basic application that roughly fit what I was aiming for. After that, I only used it to explain errors that I came across while developing.***

How did you check, test, or change what the AI gave you? Describe at least one time that you adjusted what AI gave you, either by re-prompting or by editing the output directly.
***I often typed out any code it generated into VS Code to help me learn what it was doing, and only changed the text of a feature on my website. An example of this would be with my audition cards and how they originally just showing the starting date and time but as I gave it some thought I felt that it would more informative to include the End dates and times as well. That took some debugging when editing but I was eventually able to complete that addition.***

## Debugging Tips
These are some general tips on how to debug if something in the code goes wrong

    1.) If you are trying to run `npm run dev` and the localhost URL is not appearing in the terminal, and you have node. Run this code posted below in your terminal.

`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

Once you run this code in the terminal then `npm run dev` should run, and you should be able to access the localhost.
