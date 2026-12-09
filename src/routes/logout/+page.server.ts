import { redirect } from "@sveltejs/kit"
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = ( e ) => {
    console.log(e)

    throw redirect(303, '/')
}