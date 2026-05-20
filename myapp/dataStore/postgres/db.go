package postgres

import (
    "database/sql"
    "os"
    _ "github.com/lib/pq"
)

var Db *sql.DB

func init() {
    // Get database URL from environment variable
    databaseURL := os.Getenv("DATABASE_URL")
    if databaseURL == "" {
        // Local development fallback
        databaseURL = "host=dpg-d8603m3rjlhs73acf470-a port=5432 user=enroll_user password=NEk5OsCc4uA0Ld9gALMO4ZSQMsUKYvoW dbname=enroll_db sslmode=disable"
    }
    
    var err error
    Db, err = sql.Open("postgres", databaseURL)
    if err != nil {
        panic(err)
    }
    
    err = Db.Ping()
    if err != nil {
        panic(err)
    }
    
    println("Database successfully connected")
}