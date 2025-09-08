export const defaultLimitParams = {
    windowMs: 15 * 60 * 1000,
    max: 20,
    prefix: 'rl:'
}

export const loginLimitParams = {
    windowMs: 10 * 60 * 1000,
    max: 5,
    prefix: 'rl:',
    message: "you hit the limit of login attempts try after 10 minutes"
}

export const signupLimitParams = {
    windowMs: 10 * 60 * 1000,
    max: 5,
    prefix: 'rl:',
    message: "you hit the limit of signup attempts try after 10 minutes"
}