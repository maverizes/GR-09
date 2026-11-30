export const config = () => ({
    port: Number(process.env.PORT) || 3000,
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USER || 'macbook',
        password: process.env.DB_PASSWORD || 'qwerty123',
        name: process.env.DB_NAME || 'market',
    },
})
