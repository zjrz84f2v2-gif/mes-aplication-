/* Réglages de l'appli. Tout peut rester vide : l'appli marche alors entièrement sur l'appareil.
   Guide pas à pas : docs/CONFIGURATION.md. Ne mets JAMAIS de mot de passe ni de clé secrète ici : ce fichier est public. */
window.LEVELUP_CONFIG = {
  /* Adresse du serveur de conversation (voir server/README.md). Vide = conversations guidées sans serveur. */
  aiUrl: '',
  /* Compte facultatif et synchronisation. Les deux valeurs sont dans Firebase > Paramètres du projet > Général.
     La « clé API Web » de Firebase est publique par nature : ce sont les règles de sécurité qui protègent les données. */
  firebase: { apiKey: '', projectId: '' },
  /* Adresse de ta politique de confidentialité. À remplir avant d'ouvrir les comptes au public. */
  privacyUrl: '',
};
