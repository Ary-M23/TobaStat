
// const express = require('express')
// const router = express.Router()

// const { searchDashboard } = require('../controllers/dashboardController')

// router.get('/search', searchDashboard)

// module.exports = router


const express = require('express')
const router = express.Router()

const {
  searchDashboard,
  getDashboardSheets
} = require('../controllers/dashboardController')

router.get('/search', searchDashboard)
router.get('/sheets', getDashboardSheets)

module.exports = router
