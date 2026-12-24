importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyBzf1HC2V3fMCie76T63wKTwRaYgF-HRV4",
    authDomain: "dedmokrota.firebaseapp.com",
    databaseURL: "https://dedmokrota-default-rtdb.firebaseio.com",
    projectId: "dedmokrota",
    storageBucket: "dedmokrota.firebasestorage.app",
    messagingSenderId: "328168126717",
    appId: "1:328168126717:web:2658c909874644e70a6694",
    measurementId: "G-31F0RLQ0XJ"
});

const messaging = firebase.messaging();
