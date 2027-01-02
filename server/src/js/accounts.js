import { v2 as cloudinary } from 'cloudinary'
import { get, all, run } from '../db.js'

export const usernameRule = /^[A-Za-z0-9_]{3,20}$/
export const usernameHelp = 'Usernames are 3 to 20 letters, numbers or underscores.'

export const usernameTaken = async (name, exceptId = 0) =>
    Boolean(await get(`SELECT id FROM users WHERE lower(name) = lower(?) AND id != ?`, name, exceptId))

export async function deleteAccount(id){
    const user = await get(`SELECT profile_pic_url FROM users WHERE id = ?`, id)
    // the Cloudinary ID is the file name without its extension
    const picture = user?.profile_pic_url?.match(/\/upload\/(?:v\d+\/)?(.+)\.\w+$/)?.[1]
    if(picture) await cloudinary.uploader.destroy(picture, { invalidate: true })

    await run(`DELETE FROM feedback WHERE user_id = ?`, id)
    await run(`DELETE FROM games WHERE player = ?`, `u:${id}`)
    await run(`DELETE FROM streaks WHERE user_id = ?`, id)
    await run(`DELETE FROM users WHERE id = ?`, id)
}
