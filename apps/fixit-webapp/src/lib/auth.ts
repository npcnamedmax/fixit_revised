import { cache } from 'react'
import { cookies } from 'next/headers'
import { Roles } from './permissions'



import { betterAuth } from "better-auth";
export const auth = betterAuth({
  //...
});

export const getCurrentUser = async () => {
    return Roles.Coordinator;
}

/* export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get('AUTH_TOKEN')
  const decodedToken = await decryptAndValidate(token)
  // Don't include secret tokens or private information as public fields.
  // Use classes to avoid accidentally passing the whole object to the client.
  return new User(decodedToken.id)
}) */