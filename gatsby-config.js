/**
 * PATH_PREFIX is set by the GitHub Actions workflow (/<repo-name>).
 * Leave it empty locally, and for a user/org site named <user>.github.io.
 */
module.exports = {
  pathPrefix: process.env.PATH_PREFIX || "",
  siteMetadata: {
    title: "Gift Exchange Wish List",
  },
  plugins: [
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        name: "Gift Exchange Wish List",
        short_name: "Wish List",
        description: "Private 6-digit gift exchange wish list lookup",
        start_url: ".",
        background_color: "#eff8f7",
        theme_color: "#059898",
        display: "standalone",
        icon: "static/icon.svg",
        crossOrigin: "anonymous",
      },
    },
    "gatsby-plugin-offline",
  ],
};
