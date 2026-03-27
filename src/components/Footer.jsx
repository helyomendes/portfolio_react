import styles from "../styles/Footer.module.css";

/**
 * Componente Footer — rodapé com links sociais e créditos.
 */
function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.container}>
        <h2 className={styles.title}>Contato</h2>
        <p className={styles.subtitle}>Vamos conversar? Entre em contato!</p>

        <div className={styles.links}>
          <a
            href="https://github.com/helyomendes"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/helyomendes"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            LinkedIn
          </a>
        </div>

        <div className={styles.copy}>
          <p>&copy; {new Date().getFullYear()} Hélio Mendes. Todos os direitos reservados.</p>
          <p className={styles.tech}>Feito com React + Vite ⚡</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
