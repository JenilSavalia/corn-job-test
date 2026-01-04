import cron from 'node-cron'

cron.schedule(
    "55 23 * * *",
    async () => {
        console.log("Cron Executed")
        const today = new Date().toISOString().slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000)
            .toISOString()
            .slice(0, 10);
        console.log(today)
        console.log(yesterday)
    },
    { timezone: "Asia/Kolkata" }
)