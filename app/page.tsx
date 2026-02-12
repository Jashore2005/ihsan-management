export default function Home() {
  return (
    <main style={styles.main}>
      
      {/* Header */}
      <header style={styles.header}>
        <img 
          src="/logo.png" 
          alt="Ihsan Management Logo"
          style={styles.logo}
        />
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h2 style={styles.title}>
          Ihsan Management
        </h2>

        <p style={styles.description}>
          Connecting Brands & Creators through strategic partnerships,
          authentic collaborations, and performance-driven campaigns.
        </p>

        <p style={styles.contact}>
          Contact for Partnerships & Collaborations
        </p>

        <a 
          href="mailto:contact@ihsanmanagement.com"
          style={styles.email}
        >
          contact@ihsanmanagement.com
        </a>

        {/* Social Links */}
        <div style={styles.socials}>
          <a href="https://instagram.com/IhsanMgmt" target="_blank" rel="noopener noreferrer" style={styles.link}>
            Instagram
          </a>
          <a href="https://x.com/IhsanManagement" target="_blank" rel="noopener noreferrer" style={styles.link}>
            X
          </a>
          <a href="https://www.linkedin.com/company/ihsanmanagement/ " target="_blank" rel="noopener noreferrer" style={styles.link}>
            LinkedIn
          </a>
          <a href="https://www.facebook.com/share/1KxbY8oF8V/" target="_blank" rel="noopener noreferrer" style={styles.link}>
            Facebook
          </a>
        </div>
      </section>

    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica, Arial, sans-serif",
    color: "#0a0a0a",
    margin: 0
  },

  header: {
    width: "100%",
    padding: "10px 10px",
    display: "flex",
    alignItems: "center",
    backgroundColor: "#ffffff"
  },

  logo: {
    height: "70px"
  },

  hero: {
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center" as const,
    padding: "120px 20px",
    animation: "fadeIn 1.2s ease-in-out"
  },

  title: {
    fontSize: "28px",
    fontWeight: 600,
    letterSpacing: "1px",
    marginBottom: "20px",
    color: "#0a005c"
  },

  description: {
    maxWidth: "600px",
    fontSize: "18px",
    lineHeight: "1.6",
    marginBottom: "30px"
  },

  contact: {
    fontSize: "16px",
    marginBottom: "10px",
    fontWeight: 500
  },

  email: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#0a005c",
    textDecoration: "none",
    marginBottom: "40px"
  },

  socials: {
    display: "flex",
    gap: "30px",
    marginTop: "10px"
  },

  link: {
    textDecoration: "none",
    color: "#0a005c",
    fontWeight: 500,
    fontSize: "16px",
    transition: "opacity 0.2s ease"
  }
};