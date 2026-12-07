/** Links already shared during design review now lead to the final site. */
const nextConfig = {
  async redirects() {
    return ["/minimal", "/modern", "/luxury"].map((source) => ({ source, destination: "/", permanent: false }));
  },
};

export default nextConfig;
