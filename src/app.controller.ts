import express from 'express'
import type { Express, Request, Response } from 'express'

type user = {
    id: number,
    name: string,
    email: string,
    password: string
}


export const bootstrap = (): void => {

    const app: Express = express()
    app.use(express.json())
    let users: user[] = [{
        id: 123,
        name: "ahmed",
        email: "sss@zaa.dd",
        password: "ghjk"
    }]

    app.get('/', (req: Request, res: Response) => {
        res.json(users)
    })

    app.post('/add-user', (req: Request, res: Response) => {
        users.push(req.body)
        console.log(users);
        res.json(users)
    })

    app.put('/update-user/:id', (req: Request, res: Response) => {

        let { id } = req.params
        let userId = Number(id)
        let { name } = req.body
        let userData = users.find(x => x.id == userId)
        if (userData) {
            userData.name = name
            return res.json({ message: 'User updated successfully', users })
        }
        res.json({ message: 'user not found' })
    })

    app.listen(3000, () => {
        console.log("server running in poprt 3000");

    })

}
