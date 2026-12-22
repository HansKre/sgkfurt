import { textBlock } from './blocks.ts'
import type { Block } from './types.ts'

/**
 * Entwurf einer Datenschutzerklärung für die neue Website. Muss vom Verein geprüft
 * und im CMS angepasst werden – keine Rechtsberatung.
 */
export function privacyDraft(): Block[] {
  const sections: [string, string[]][] = [
    [
      'Hinweis',
      ['Entwurf – bitte vor Veröffentlichung vom Vorstand prüfen lassen und bei Bedarf anpassen.'],
    ],
    [
      'Verantwortlicher',
      [
        'Segler-Gemeinschaft Kirchentellinsfurt e. V., vertreten durch den Vorstand. Kontakt: vorstand@sgkfurt.de. Die vollständige Anschrift steht im Impressum.',
      ],
    ],
    [
      'Hosting',
      [
        'Diese Website wird bei Netlify, Inc. (USA) betrieben. Beim Aufruf werden technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser) in Server-Logs verarbeitet, um die Seite auszuliefern und vor Missbrauch zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Netlify ist unter dem EU-US Data Privacy Framework zertifiziert.',
      ],
    ],
    [
      'Inhalte und Bilder',
      [
        'Texte und Fotos werden über das Content-Management-System Sanity (Sanity AS, Norwegen/USA) gepflegt und über dessen Bild-CDN ausgeliefert. Dabei wird Ihre IP-Adresse an Sanity übermittelt.',
      ],
    ],
    [
      'Kontaktformular und Mitgliedsantrag',
      [
        'Ihre Angaben aus dem Formular (Name, E-Mail, optional Telefon, Anschrift, Geburtsdatum und Nachricht) verwenden wir ausschließlich zur Bearbeitung Ihrer Anfrage bzw. Ihres Mitgliedsantrags (Art. 6 Abs. 1 lit. b DSGVO). Der Versand erfolgt per E-Mail über den Dienst Resend (Resend, Inc., USA). Die Daten werden gelöscht, sobald sie nicht mehr benötigt werden; bei Mitgliedschaft gelten die Aufbewahrungsfristen der Vereinsverwaltung.',
      ],
    ],
    [
      'Reichweitenmessung',
      [
        'Wir nutzen Umami Cloud zur anonymen Reichweitenmessung. Umami setzt keine Cookies und speichert keine personenbezogenen Daten; IP-Adressen werden nicht gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse an der Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO).',
      ],
    ],
    [
      'Kalender-Abo',
      [
        'Beim Abonnieren des Terminkalenders ruft Ihre Kalender-App regelmäßig die Datei termine.ics ab. Dabei fallen nur die oben genannten Server-Logdaten an.',
      ],
    ],
    [
      'Ihre Rechte',
      [
        'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde, z. B. dem Landesbeauftragten für den Datenschutz Baden-Württemberg.',
      ],
    ],
  ]
  return sections.flatMap(([heading, paragraphs]) => [
    textBlock(heading, 'h2'),
    ...paragraphs.map((paragraph) => textBlock(paragraph)),
  ])
}
