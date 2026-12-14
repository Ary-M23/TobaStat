
const { google } = require('googleapis')

const auth = new google.auth.GoogleAuth({
  keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
})

const sheets = google.sheets({
  version: 'v4',
  auth,
})

const SPREADSHEET_ID = '1FhQH-q2rRJc2NpHFDvXZyTPyYjwBYIeK'

const SHEET_NAME = 'Kecelakaan'

module.exports = {
  sheets,
  SPREADSHEET_ID,
  SHEET_NAME,
}
