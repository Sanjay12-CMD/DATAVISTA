/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} fullName
 * @property {string} username
 * @property {'user' | 'admin'} role
 * @property {string} [avatar]
 * @property {string} [bio]
 * @property {Date} createdAt
 */

/**
 * @typedef {Object} ExcelFile
 * @property {string} id
 * @property {string} name
 * @property {string} originalName
 * @property {number} size
 * @property {Date} uploadedAt
 * @property {string} userId
 * @property {any[][]} data
 * @property {string[]} headers
 * @property {number} rowCount
 * @property {number} columnCount
 */

/**
 * @typedef {'line' | 'bar' | 'pie' | 'scatter' | 'doughnut' | 'radar' | 'polarArea'} ChartType
 */

/**
 * @typedef {Object} ChartConfig
 * @property {string} [backgroundColor]
 * @property {string} [borderColor]
 * @property {number} [borderWidth]
 * @property {boolean} [fill]
 * @property {number} [tension]
 * @property {number} [pointRadius]
 * @property {string[]} [colors]
 */

/**
 * @typedef {Object} Chart
 * @property {string} id
 * @property {string} fileId
 * @property {string} userId
 * @property {string} title
 * @property {ChartType} type
 * @property {string} xAxis
 * @property {string} yAxis
 * @property {any} data
 * @property {ChartConfig} config
 * @property {Date} createdAt
 * @property {boolean} is3D
 */

/**
 * @typedef {Object} AIInsight
 * @property {string} id
 * @property {string} fileId
 * @property {string} userId
 * @property {string} summary
 * @property {string[]} insights
 * @property {string[]} recommendations
 * @property {Date} createdAt
 */

/**
 * @typedef {Object} AuthState
 * @property {User | null} user
 * @property {string | null} token
 * @property {boolean} isAuthenticated
 * @property {boolean} loading
 */

/**
 * @typedef {Object} DataState
 * @property {ExcelFile[]} files
 * @property {Chart[]} charts
 * @property {AIInsight[]} insights
 * @property {ExcelFile | null} currentFile
 * @property {boolean} loading
 * @property {string | null} error
 */

/**
 * @typedef {Object} AdminState
 * @property {User[]} users
 * @property {number} totalUploads
 * @property {number} totalCharts
 * @property {number} storageUsed
 * @property {boolean} loading
 */

/**
 * @typedef {Object} Blog
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string} excerpt
 * @property {User} author
 * @property {string} category
 * @property {string[]} tags
 * @property {string} [coverImage]
 * @property {string[]} likes
 * @property {Comment[]} comments
 * @property {Date} createdAt
 * @property {Date} updatedAt
 * @property {boolean} published
 */

/**
 * @typedef {Object} Comment
 * @property {string} id
 * @property {string} content
 * @property {User} author
 * @property {string} blogId
 * @property {Date} createdAt
 * @property {string[]} likes
 */

/**
 * @typedef {Object} BlogState
 * @property {Blog[]} blogs
 * @property {Blog | null} currentBlog
 * @property {boolean} loading
 * @property {string} searchQuery
 * @property {string} selectedCategory
 * @property {string[]} categories
 */
