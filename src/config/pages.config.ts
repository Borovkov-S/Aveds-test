export const PAGES = {
    HOME: "/",
    CONTACTS: "/contacts",
    PROFILE: (username: string) => `/profile/${username}`,
    NOT_FOUND: "/404",
};
