
// const { getSpreadsheetData } = require('../config/appsScript')

// // Mengambil daftar seluruh nama sheet
// async function getDashboardSheets(req, res) {
//   try {
//     const sheets = await getSpreadsheetData()

//     return res.json({
//       success: true,
//       total: sheets.length,
//       data: sheets.map(sheet => sheet.name)
//     })

//   } catch (error) {
//     console.error('Get sheets error:', error.message)

//     return res.status(500).json({
//       success: false,
//       message: 'Gagal mengambil daftar data'
//     })
//   }
// }

// // Mencari data berdasarkan nama sheet
// async function searchDashboard(req, res) {
//   try {
//     const keyword = (req.query.q || '').trim().toLowerCase()

//     if (!keyword) {
//       return res.status(400).json({
//         success: false,
//         message: 'Masukkan nama sheet yang ingin dicari'
//       })
//     }

//     const sheets = await getSpreadsheetData()

//     const results = sheets.filter(sheet =>
//       sheet.name.toLowerCase().includes(keyword)
//     )

//     return res.json({
//       success: true,
//       keyword,
//       total: results.length,
//       data: results.map(sheet => ({
//         nama_sheet: sheet.name,
//         tabel: sheet.values
//       }))
//     })

//   } catch (error) {
//     console.error('Search error:', error.message)

//     return res.status(500).json({
//       success: false,
//       message: 'Terjadi kesalahan saat mencari data'
//     })
//   }
// }

// module.exports = {
//   searchDashboard,
//   getDashboardSheets
// }



const { getSpreadsheetData } = require('../config/appsScript')

// Mengambil daftar seluruh nama sheet
async function getDashboardSheets(req, res) {
  try {
    const sheets = await getSpreadsheetData()

    return res.json({
      success: true,
      total: sheets.length,
      data: sheets.map(sheet => sheet.name)
    })

  } catch (error) {
    console.error('Get sheets error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil daftar data'
    })
  }
}

// Mencari data berdasarkan nama sheet
async function searchDashboard(req, res) {
  try {
    const keyword = (req.query.q || '').trim().toLowerCase()

    if (!keyword) {
      return res.status(400).json({
        success: false,
        message: 'Masukkan nama sheet yang ingin dicari'
      })
    }

    const sheets = await getSpreadsheetData()

    const results = sheets.filter(sheet =>
      sheet.name.toLowerCase().includes(keyword)
    )

    return res.json({
      success: true,
      keyword,
      total: results.length,
      data: results.map(sheet => ({
        nama_sheet: sheet.name,
        tabel: sheet.values,
        merges: sheet.merges || []
      }))
    })

  } catch (error) {
    console.error('Search error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mencari data'
    })
  }
}

module.exports = {
  searchDashboard,
  getDashboardSheets
}
