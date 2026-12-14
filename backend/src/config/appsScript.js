
// const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL

// async function getSpreadsheetData() {
//   const response = await fetch(APPS_SCRIPT_URL)

//   if (!response.ok) {
//     throw new Error(`Gagal mengambil data: ${response.status}`)
//   }

//   const result = await response.json()

//   if (!result.success) {
//     throw new Error(result.message || 'Gagal membaca Google Sheets')
//   }

//   return result.data
// }

// module.exports = { getSpreadsheetData }



const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL

async function getSpreadsheetData() {
  const response = await fetch(APPS_SCRIPT_URL)

  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${response.status}`)
  }

  const result = await response.json()

  if (!result.success) {
    throw new Error(result.message || 'Gagal membaca Google Sheets')
  }

  return result.sheets
}

module.exports = { getSpreadsheetData }
