// functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.setUserRole = functions.auth.user().onCreate((user) => {
  // Default role: 'user'
  return admin.auth().setCustomUserClaims(user.uid, { role: 'user' });
});
