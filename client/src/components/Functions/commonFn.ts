export const pickLastPath= (path : string) => {
    const actualPathArr = path?.split("/")
    return actualPathArr?.[1] || ""
}