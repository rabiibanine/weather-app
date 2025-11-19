const { mergeWithCustomize, customizeArray } = require("webpack-merge");
const common = require("./webpack.common.js");
const path = require("path");

module.exports = mergeWithCustomize({
    customizeArray: customizeArray({
        plugins: 'replace',
        output: 'replace',
        entry: 'replace',
    }),
})(common, {
    mode: "production",
    plugins: [],
    entry: {
        app: "./src/components/Component.js",
    },
    output: {
        path: path.resolve(__dirname, "dist/component"),
        filename: "[name].dropdownmenu.js",
        library: {
            type: "module",
        },
    },
    experiments: {
        outputModule: true,
    },
    optimization: {
        usedExports: false,
    }
});
