module.exports = {
    root: true,
    env: {
        browser: true,
        es2022: true,
    },
    extends: [
        "eslint:recommended",
        "plugin:vue/vue3-recommended",
        "@vue/eslint-config-typescript",
        "@vue/eslint-config-prettier",
    ],
    parserOptions: {
        ecmaVersion: "latest",
    },
    rules: {
        "vue/multi-word-component-names": "off",
        "vue/html-indent": ["error", 2],
        "no-console": "warn",
        "no-debugger": "warn",
        "@typescript-eslint/no-unused-vars": ["warn"],
    },
};
